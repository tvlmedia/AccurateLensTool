"""Display-only previews from retained linear maps; never a measurement input.
Uses Pillow/NumPy, not a tracing or measurement implementation.
"""
import json,gzip,pathlib
import numpy as np
from PIL import Image,ImageDraw,ImageFont
root=pathlib.Path(__file__).resolve().parents[2]/'docs/optical-dna/phase3b1'
def unpack(path):
    p=json.loads(gzip.decompress(path.read_bytes()));nodes=[]
    def ref(x): return nodes[x[0]] if isinstance(x,list) else x
    for n in p['nodes']:
        nodes.append([ref(v) for v in n[1:]] if n[0]==0 else {n[i]:ref(n[i+1]) for i in range(1,len(n),2)})
    return ref(p['root'])['response']
try:
    font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',17)
    title=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',23)
except OSError:
    font=ImageFont.load_default(size=17);title=ImageFont.load_default(size=23)
canvas=Image.new('RGB',(1800,850),'white');draw=ImageDraw.Draw(canvas)
draw.text((20,12),'Helios reference · nominal F2 · focus 800 mm · source 10000 mm · 587.5618 nm',font=title,fill='black')
draw.text((20,44),'262144 attempts · 128 × 128 cells · linear display gain per field (same optical/sensor pair gain) · unconverged maps',font=font,fill='black')
for col,field in enumerate([0,.5,.75,.9,1]):
    r=unpack(root/f'helios-background-field-{field}.response.json.gz');peak=max(r['optical']['values'])
    for row,mode in enumerate(['optical','sensor']):
        m=r[mode];x0,y0,x1,y1=m['boundsMm'];a=np.asarray(m['values']).reshape(m['height'],m['width']);a=np.flipud(a)
        preview=Image.fromarray(np.uint8(np.clip(a/peak,0,1)*255),'L').convert('RGB')
        scale=min(300/(x1-x0),285/(y1-y0));w=max(1,round(scale*(x1-x0)));h=max(1,round(scale*(y1-y0)))
        px=col*360+20;py=row*370+110
        draw.text((px,py-26),f'{field*100:g}% diagonal · {mode}',font=font,fill='black')
        canvas.paste(preview.resize((w,h),Image.Resampling.NEAREST),(px,py))
        draw.text((px,py+290),f'x [{x0:.2f}, {x1:.2f}] mm',font=font,fill='black')
        draw.text((px,py+313),f'y [{y0:.2f}, {y1:.2f}] mm; +Y up',font=font,fill='black')
canvas.save(root/'helios-response-maps.png')
