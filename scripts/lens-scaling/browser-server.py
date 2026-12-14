"""Local-only explicit browser validation/screenshot collector. No production telemetry."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
import json,base64
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'docs/optical-dna/phase5'
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
 def do_POST(self):
  if self.path!='/__phase5_evidence' or self.headers.get('Origin') not in ['http://localhost:8001','http://127.0.0.1:8001']:
   self.send_error(403);return
  n=int(self.headers.get('Content-Length','0'))
  if n>30000000:self.send_error(413);return
  data=json.loads(self.rfile.read(n));kind=data.get('kind')
  if kind=='worker':(OUT/'browser-evidence.json').write_text(json.dumps(data['evidence'],indent=2))
  elif kind=='screenshots':
   (OUT/'screenshots').mkdir(exist_ok=True)
   for item in data['items']:
    name=item['name']
    if '/' in name or not name.endswith('.jpg'):self.send_error(400);return
    (OUT/'screenshots'/name).write_bytes(base64.b64decode(item['base64']))
   (OUT/'browser-observations.json').write_text(json.dumps(data.get('observations',[]),indent=2))
  else:self.send_error(400);return
  self.send_response(200);self.end_headers();self.wfile.write(b'Saved actual local browser evidence')
ThreadingHTTPServer(('127.0.0.1',8001),Handler).serve_forever()
