"""Import Edmund's public Excel specification exports, without reading ZMF payloads.

Run: python3 scripts/import-stock-optics.py
Downloads are cached; repeat runs resume. Four simultaneous requests, no login.
Only the supplier's Optical Lenses category subtree is included.
"""
import concurrent.futures as cf
import datetime
import hashlib
import html
import json
import re
import subprocess
import sys
import time
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / 'output/stock-optics-source'
OUT = ROOT / 'data/stock-optics'
BASE = 'https://www.edmundoptics.eu'
REFRESH = '--refresh' in sys.argv
NS = {'x': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
CACHE.mkdir(parents=True, exist_ok=True)
OUT.mkdir(parents=True, exist_ok=True)

def get(url, name):
    dest = CACHE / name
    if not REFRESH and dest.exists() and dest.stat().st_size > 100:
        return dest
    temp = dest.with_suffix(dest.suffix + '.partial')
    for attempt in range(3):
        r = subprocess.run(['curl', '-sSL', '--fail', '--max-time', '45', '-o', str(temp), url], capture_output=True)
        if r.returncode == 0 and temp.exists() and temp.stat().st_size > 100:
            temp.replace(dest)
            return dest
        time.sleep(1 + attempt)
    raise RuntimeError(f'{url}: {r.stderr.decode(errors="replace").strip()}')

def links(text):
    # Scope discovery to category result cards, excluding the site's global menu.
    start = text.find('id="ProductCategoryArea"')
    end = text.find('id="FacetSearchResults"', start)
    if start < 0 or end < 0:
        raise ValueError('Category result container absent')
    return sorted(set(re.findall(r'href="(/[cf]/[^"?#]+)', text[start:end])))

def category(url):
    ident = url.strip('/').split('/')[-1]
    p = get(BASE + url, 'category-' + ident + '.html')
    return url, links(p.read_text()), hashlib.sha256(p.read_bytes()).hexdigest()

def xlsx_rows(path):
    with zipfile.ZipFile(path) as z:
        strings = []
        if 'xl/sharedStrings.xml' in z.namelist():
            strings = [''.join(n.itertext()) for n in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('x:si', NS)]
        rows = []
        for row in ET.fromstring(z.read('xl/worksheets/sheet1.xml')).findall('.//x:row', NS):
            cells = {}
            for c in row:
                col = re.sub(r'\d', '', c.get('r', ''))
                value = c.find('x:v', NS)
                value = value.text if value is not None else ''.join(c.itertext())
                if c.get('t') == 's':
                    value = strings[int(value)]
                cells[col] = html.unescape(value or '').strip()
            rows.append(cells)
        if not rows:
            raise ValueError('Empty Excel export')
        headers = rows[0]
        return [{headers[k]: v for k, v in row.items() if k in headers} for row in rows[1:]]

def plain(text):
    return html.unescape(re.sub('<[^>]+>', '', text)).strip()

def file_date(path):
    return datetime.datetime.fromtimestamp(path.stat().st_mtime, datetime.timezone.utc).date().isoformat()

def family(url):
    ident = url.strip('/').split('/')[-1]
    endpoint = BASE + '/Catalog/productfamily/exportproductgridtoexcel?productFamilyID=' + ident + '&filterSelections='
    p = get(endpoint, 'family-' + ident + '.xlsx')
    rows = xlsx_rows(p)
    # The grid supplies the exact SKU -> product URL mapping and dated prices.
    grid_url = BASE + '/Catalog/ProductFamily/_ProductGrid/?productFamilyID=' + ident + '&isPreviewMode=False'
    grid_path = get(grid_url, 'grid-' + ident + '.html')
    grid = grid_path.read_text()
    products = {}
    for tr in re.findall(r'<tr\b[^>]*>(.*?)</tr>', grid, re.S | re.I):
        a = re.search(r'href="(/p/[^"?#]+)"[^>]*>\s*#([^<]+)</a>', tr)
        if not a:
            continue
        price = re.search(r'class="[^\"]*pricet[^\"]*"[^>]*data-order="([^"]+)"', tr)
        stock = re.search(r'<span class="(?:instock|contactus|outofstock)"[^>]*>(.*?)</span>', tr, re.S)
        currency = 'EUR' if '€' in html.unescape(tr) else 'USD' if '$' in html.unescape(tr) else None
        products[a[2].strip()] = {'productUrl': BASE + a[1],
            'price': {'amount': float(price[1]), 'currency': currency, 'checkedOn': file_date(grid_path), 'quantity': 1,
                'source': grid_url, 'status': 'listed-not-a-quote'} if price and currency and float(price[1]) > 0 else None,
            'availability': {'text': plain(stock[1]) if stock else 'Not verified', 'checkedOn': file_date(grid_path), 'source': grid_url}}
    records = []
    for specs in rows:
        sku = specs.get('Stock Number', '').lstrip('#')
        if not sku:
            raise ValueError('Export row without stock number')
        records.append({'id': 'edmund:' + sku, 'supplier': 'Edmund Optics', 'sku': sku,
            'name': specs.get('Title', sku), 'familyId': ident, 'familyUrl': BASE + url,
            'sourceUrl': endpoint, 'sourceSha256': hashlib.sha256(p.read_bytes()).hexdigest(), 'sourceRetrievedOn': file_date(p),
            'specs': specs, **products.get(sku, {'productUrl': None, 'price': None,
                'availability': {'text': 'Not verified', 'checkedOn': file_date(grid_path)}})})
    return records, {'id': ident, 'url': BASE + url, 'exportUrl': endpoint, 'rows': len(rows),
        'gridProducts': len(products), 'retrievedOn': file_date(p), 'gridRetrievedOn': file_date(grid_path), 'sha256': hashlib.sha256(p.read_bytes()).hexdigest()}

TODAY = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
if __name__ == '__main__':
    visited, pending, families, discovery, failures = set(), {'/c/optical-lenses/603/'}, set(), [], []
    with cf.ThreadPoolExecutor(max_workers=4) as pool:
        while pending:
            wave = sorted(pending - visited)
            if not wave:
                break
            pending = set()
            futures = {pool.submit(category, u): u for u in wave}
            for future in cf.as_completed(futures):
                u = futures[future]
                visited.add(u)
                try:
                    _, children, digest = future.result()
                    discovery.append({'url': BASE + u, 'sha256': digest, 'links': children})
                    families.update(x for x in children if x.startswith('/f/'))
                    pending.update(x for x in children if x.startswith('/c/') and x not in visited)
                    print('CATEGORY', u, 'families', len(families), flush=True)
                except Exception as e:
                    failures.append({'url': BASE + u, 'error': str(e)})
        # A family can be linked through multiple slugs. Import each numeric ID once.
        families = set({u.strip('/').split('/')[-1]: u for u in sorted(families, reverse=True)}.values())
        records, manifests, collected = {}, [], {}
        futures = {pool.submit(family, u): u for u in sorted(families)}
        for future in cf.as_completed(futures):
            u = futures[future]
            try:
                rows, manifest = future.result()
                manifests.append(manifest)
                collected[manifest['id']] = rows
                print('FAMILY', manifest['id'], manifest['rows'], flush=True)
            except Exception as e:
                failures.append({'url': BASE + u, 'error': str(e)})
                print('FAILED', u, str(e), flush=True)
    critical = ['Type', 'Substrate', 'Radius R1 (mm)', 'Radius R2 (mm)', 'Radius R3 (mm)', 'CT (mm)', 'CT 1 (mm)', 'CT 2 (mm)', 'CA (mm)', 'Dia. (mm)', 'EFL (mm)']
    for ident in sorted(collected, key=int):
        for record in collected[ident]:
            current = records.get(record['id'])
            if current is None:
                records[record['id']] = record
            else:
                current.setdefault('additionalFamilyUrls', []).append(record['familyUrl'])
                current.setdefault('additionalSources', []).append({'url':record['sourceUrl'],'sha256':record['sourceSha256'],'retrievedOn':record['sourceRetrievedOn']})
                for key in critical:
                    a, b = current['specs'].get(key), record['specs'].get(key)
                    if a and b and re.sub(r'\s+', '', a) != re.sub(r'\s+', '', b):
                        current.setdefault('specificationConflicts', []).append({'field': key, 'values': [a,b], 'otherSource': record['sourceUrl']})
                for key, value in record['specs'].items():
                    if not current['specs'].get(key):
                        current['specs'][key] = value
    dates = [f['retrievedOn'] for f in manifests] + [f['gridRetrievedOn'] for f in manifests]
    manifest = {'schemaVersion': 'stock-optics/1', 'supplier': 'Edmund Optics', 'generatedOn': TODAY,
        'retrievedOn': min(dates) if dates else None, 'latestRetrievedOn': max(dates) if dates else None,
        'scope': 'All families reachable through the public Optical Lenses category result cards; not the entire marketplace or ZMF archive',
        'source': BASE + '/c/optical-lenses/603/', 'categoryCount': len(visited),
        'discoveredFamilyCount': len(families), 'importedFamilyCount': len(manifests), 'recordCount': len(records),
        'completeForDiscoveredFamilies': not failures and len(manifests) == len(families),
        'failures': failures, 'categories': sorted(discovery, key=lambda x: x['url']),
        'families': sorted(manifests, key=lambda x: int(x['id'])),
        'rights': 'Supplier specifications retain supplier rights; no new redistribution license asserted.',
        'opticalData': 'Public Excel specifications; rounded nominal geometry. No ZMF payloads decoded.',
        'commercialData': 'Dated public EU grid listing. Stock and prices must be checked before purchase.'}
    (OUT / 'edmund.json').write_text(json.dumps({'manifest': manifest, 'records': sorted(records.values(), key=lambda x: x['sku'])}, ensure_ascii=False, separators=(',', ':')))
    (OUT / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k: manifest[k] for k in ['categoryCount','discoveredFamilyCount','importedFamilyCount','recordCount','completeForDiscoveredFamilies','failures']}, indent=2))
