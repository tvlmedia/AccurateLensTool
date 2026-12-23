"""Import public Thorlabs lens pages, product metadata and open ZMX files.

No login, no ZMF reader. Resumes a public-data cache; --refresh updates it.
Run the companion normalize-thorlabs.cjs after downloading.
"""
import concurrent.futures as cf
import datetime
import hashlib
import html
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import subprocess
import sys
import time

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / 'output/thorlabs-stock-source'
OUT = ROOT / 'data/stock-optics'
BASE = 'https://www.thorlabs.com'
STORE = 'Thorlabs-Website'
REFRESH = '--refresh' in sys.argv
CACHE.mkdir(parents=True, exist_ok=True)
OUT.mkdir(parents=True, exist_ok=True)

def date(path):
    return datetime.datetime.fromtimestamp(path.stat().st_mtime, datetime.timezone.utc).date().isoformat()

def fetch(url, name, payload=None):
    dest = CACHE / name
    if not REFRESH and dest.exists() and dest.stat().st_size > 20:
        return dest
    args = ['curl', '-sSL', '--fail', '--max-time', '45', '-o', str(dest)+'.partial', url]
    if payload is not None:
        args += ['-H','Content-Type: application/json','--data-binary','@-']
    for attempt in range(3):
        r = subprocess.run(args,input=json.dumps(payload).encode() if payload is not None else None,capture_output=True)
        temp = Path(str(dest)+'.partial')
        if r.returncode == 0 and temp.exists() and temp.stat().st_size > 20:
            if payload is not None:
                obj=json.loads(temp.read_text())
                if obj.get('errors'):
                    raise ValueError(str(obj['errors']))
            temp.replace(dest)
            return dest
        time.sleep(attempt+1)
    raise RuntimeError(url+': '+r.stderr.decode(errors='replace'))

def query(query,variables,name):
    p=fetch(BASE+'/graphql',name,{'query':query,'variables':variables})
    return json.loads(p.read_text())['data'],p

def page(url):
    slug=url.strip('/')
    key=hashlib.sha256(slug.encode()).hexdigest()[:16]
    data,_=query('query($slug:String!){slugInfo(storeId:"'+STORE+'",cultureName:"en-US",slug:$slug){entityInfo{id objectType}}}',{'slug':slug},'slug-'+key+'.json')
    entity=data.get('slugInfo',{}).get('entityInfo')
    if not entity:
        raise ValueError('No published page for '+url)
    data,p=query('query($id:String!){page(storeId:"'+STORE+'",cultureName:"en-US",id:$id){id name content}}',{'id':entity['id']},'page-'+key+'.json')
    if not data.get('page'):
        raise ValueError('Page content unavailable: '+url)
    return json.loads(data['page']['content']),p

def objects(value):
    if isinstance(value,dict):
        yield value
        for v in value.values():
            yield from objects(v)
    elif isinstance(value,list):
        for v in value:
            yield from objects(v)

class Tables(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tables=[];self.depth=0;self.rows=[];self.row={};self.cell=None;self.sup=0;self.pending={};self.column=0
    def handle_starttag(self,tag,attrs):
        if tag=='table':
            self.depth+=1
            if self.depth==1:self.rows=[];self.pending={}
        if self.depth==1:
            if tag=='tr':
                self.row={c:v[0] for c,v in self.pending.items()};self.column=0
                self.pending={c:(v[0],v[1]-1) for c,v in self.pending.items() if v[1]>1}
            if tag in ['td','th']:
                attrs=dict(attrs);self.cell=[];self.colspan=max(1,int(attrs.get('colspan') or '1'));self.rowspan=max(1,int(attrs.get('rowspan') or '1'))
                while self.column in self.row:self.column+=1
            if tag=='sup':self.sup+=1
            if tag=='br' and self.cell is not None:self.cell.append(' ')
    def handle_endtag(self,tag):
        if self.depth==1:
            if tag=='sup':self.sup=max(0,self.sup-1)
            if tag in ['td','th'] and self.cell is not None:
                value=re.sub(r'\s+',' ',''.join(self.cell)).strip()
                for c in range(self.column,self.column+self.colspan):
                    self.row[c]=value
                    if self.rowspan>1:self.pending[c]=(value,self.rowspan-1)
                self.column+=self.colspan;self.cell=None
            if tag=='tr' and self.row:self.rows.append([self.row.get(c,'') for c in range(max(self.row)+1)])
            if tag=='table':self.tables.append(self.rows)
        if tag=='table':self.depth=max(0,self.depth-1)
    def handle_data(self,text):
        if self.cell is not None and not self.sup:self.cell.append(text)

def tables(content):
    p=Tables();p.feed(content);return p.tables

def family_info(content,path):
    blocks=list(objects(content.get('subgroups',[])))
    parts={};raw_specs={};aperture=None;design_waves=None
    for block in blocks:
        if block.get('itemId'):
            parts[block['itemId']]={'name':block.get('description') or block['itemId']}
        text=block.get('content')
        if not isinstance(text,str):continue
        for table in tables(text):
            for idx,headers in enumerate(table):
                if not any(re.fullmatch(r'Item\s*#|Item|Part Number',h,re.I) for h in headers):continue
                for row in table[idx+1:]:
                    if len(row)!=len(headers):continue
                    for cell in row:
                        if cell in parts or re.fullmatch(r'[A-Z][A-Z0-9]+[-\w/]*',cell):
                            raw_specs[cell]=dict(zip(headers,row))
                            break
    for block in objects(content.get('tabs',[])):
        for key in ['content','mainBody','body','html']:
            text=block.get(key)
            if not isinstance(text,str):continue
            for table in tables(text):
                for row in table:
                    if len(row)<2:continue
                    values=list(dict.fromkeys(v for v in row[1:] if v and v!=row[0]))
                    if re.fullmatch(r'Clear Aperture',row[0],re.I):aperture=' / '.join(values)
                    if re.fullmatch(r'Design Wavelengths?',row[0],re.I):design_waves=' / '.join(values)
    return parts,raw_specs,aperture,design_waves

def family_product_batch(codes):
    key=hashlib.sha256('\n'.join(codes).encode()).hexdigest()[:20]
    q='''query($codes:[String!]!){familyProducts(storeId:"Thorlabs-Website",currencyCode:"EUR",cultureName:"en-US",productIds:$codes){id code fallbackName semanticUrl itemStatusTL discontinuedDateTL defaultAvailabilityTL price{actual{amount currency{code}}} assets{name url group optiUrl} }}'''
    data,p=query(q,{'codes':codes},'products-'+key+'.json')
    return data['familyProducts'],p

def download_zmx(product):
    assets=[a for a in product.get('assets',[]) if '.zmx' in (a.get('url') or '').lower()]
    if not assets:return None
    url=assets[0].get('optiUrl') or assets[0]['url']
    # Follow only supplier-published model URLs, not arbitrary URLs in imported data.
    if not re.match(r'^https://(?:media\.thorlabs\.com|thin01mstroc282prod\.dxcloud\.episerver\.net)/',url):
        raise ValueError('Unexpected public model host')
    name='model-'+hashlib.sha256(url.encode()).hexdigest()[:24]+'.zmx'
    p=fetch(url,name)
    return {'url':url,'path':str(p.relative_to(ROOT)),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'retrievedOn':date(p)}

if __name__=='__main__':
    pending={'/optical-lenses'};visited=set();families={};categories=[];excluded=[];failures=[];parts={}
    with cf.ThreadPoolExecutor(max_workers=4) as pool:
        while pending:
            wave=sorted(pending-visited);pending=set()
            futures={pool.submit(page,url):url for url in wave}
            for future in cf.as_completed(futures):
                url=futures[future];visited.add(url)
                try:
                    content,p=future.result()
                    # Related navigation cards can point outside the lens tree.
                    crumbs=[x[1].rstrip('/') for x in content.get('breadcrumb',[]) if len(x)>1]
                    if url!='/optical-lenses' and '/optical-lenses' not in crumbs:
                        excluded.append({'url':BASE+url,'reason':'Outside the Optical Lenses breadcrumb tree'});continue
                    if 'FamilyPage' in content.get('contentType',[]):
                        sku_info,specs,aperture,waves=family_info(content,p)
                        ident=str(content['contentLink']['id'])
                        fam={'id':ident,'url':BASE+url,'name':content['name'],'sourcePath':str(p.relative_to(ROOT)),
                            'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'retrievedOn':date(p),'parts':len(sku_info),
                            'clearApertureStatement':aperture,'designWavelengthStatement':waves}
                        families[ident]=fam
                        for sku,info in sku_info.items():
                            candidate={'id':'thorlabs:'+sku,'sku':sku,'supplier':'Thorlabs','name':info['name'],
                                'familyId':ident,'familyUrl':BASE+url,'familyName':content['name'],
                                'sourceUrl':BASE+url,'sourcePath':str(p.relative_to(ROOT)),'sourceSha256':fam['sha256'],
                                'sourceRetrievedOn':date(p),'specs':specs.get(sku,{}),
                                'clearApertureStatement':aperture,'designWavelengthStatement':waves}
                            # Deterministic preferred source for parts mentioned in more than one family.
                            if sku not in parts or candidate['familyUrl']<parts[sku]['familyUrl']:parts[sku]=candidate
                        print('FAMILY',ident,len(sku_info),'parts',len(parts),flush=True)
                    elif 'VisualNavigationLayerPage' in content.get('contentType',[]):
                        targets=[]
                        for row in ['rowOne','rowTwo','rowThree']:
                            for block in content.get(row,[]):
                                target=block.get('contentLink',{}).get('expanded',{}).get('target',{}).get('url')
                                if target and target.startswith('/') and target not in visited:pending.add(target);targets.append(target)
                        categories.append({'url':BASE+url,'targets':targets,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'retrievedOn':date(p)})
                except Exception as e:
                    failures.append({'url':BASE+url,'error':str(e)});print('FAILED',url,str(e),flush=True)
        products={};codes=sorted(parts)
        futures={pool.submit(family_product_batch,codes[i:i+100]):codes[i:i+100] for i in range(0,len(codes),100)}
        for future in cf.as_completed(futures):
            try:
                rows,p=future.result()
                for row in rows:
                    row['metadataRetrievedOn']=date(p);row['metadataSha256']=hashlib.sha256(p.read_bytes()).hexdigest();products[row['code']]=row
                print('METADATA',len(products),'/',len(parts),flush=True)
            except Exception as e:failures.append({'phase':'product metadata','codes':futures[future],'error':str(e)})
        futures={pool.submit(download_zmx,row):sku for sku,row in products.items()}
        models={};processed=0
        for future in cf.as_completed(futures):
            sku=futures[future];processed+=1
            try:
                model=future.result()
                if model:models[sku]=model
            except Exception as e:failures.append({'phase':'open ZMX download','sku':sku,'error':str(e)})
            if processed%100==0:print('MODELS',processed,'/',len(products),'downloaded',len(models),flush=True)
    records=[]
    for sku in sorted(parts):
        record=parts[sku];record['product']=products.get(sku);record['nativeSource']=models.get(sku);records.append(record)
    manifest={'schemaVersion':'stock-optics/1','supplier':'Thorlabs','source':BASE+'/optical-lenses',
        'scope':'Public Optical Lenses breadcrumb tree, including mounted variants and related products actually listed in these families; excludes other marketplace branches',
        'categoryCount':len(categories),'discoveredFamilyCount':len(families),'importedFamilyCount':len(families),
        'recordCount':len(records),'metadataCount':len(products),'openZmxCount':len(models),
        'completeForDiscoveredFamilies':not failures,'failures':failures,'categories':categories,
        'families':sorted(families.values(),key=lambda x:int(x['id'])),'excludedNavigation':excluded,
        'rights':'Supplier data retains supplier rights. No new redistribution license asserted.',
        'opticalData':'Open supplier ZMX models and public family tables; no ZMF or black-box decoding.'}
    (CACHE/'inventory.json').write_text(json.dumps({'manifest':manifest,'records':records},ensure_ascii=False))
    print(json.dumps({k:manifest[k] for k in ['categoryCount','discoveredFamilyCount','recordCount','metadataCount','openZmxCount','failures']},indent=2))
