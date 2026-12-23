"""Check real supplier table conventions: merged cells and superscript notes."""
import runpy
from pathlib import Path

module = runpy.run_path(str(Path(__file__).resolve().parents[1] / 'import-thorlabs-optics.py'))
tables = module['tables']
sample = '''<table><tr><th>Item #</th><th>f<sup>a</sup> (mm)</th><th>Drawing</th></tr>
<tr><td>A-1</td><td>100.1</td><td rowspan="2">Shared drawing</td></tr>
<tr><td>A-2</td><td>200</td></tr></table>'''
assert tables(sample) == [[['Item #','f (mm)','Drawing'],['A-1','100.1','Shared drawing'],['A-2','200','Shared drawing']]]
general = '<table><tr><th colspan="2">Clear Aperture</th><td>&gt;90% of Diameter</td></tr><tr><th colspan="">Design Wavelengths</th><td>486.1 nm, 587.6 nm, 656.3 nm</td></tr></table>'
parts, specs, aperture, waves = module['family_info']({'tabs':[{'content':general}]},None)
assert aperture == '>90% of Diameter'
assert waves == '486.1 nm, 587.6 nm, 656.3 nm'
print('Thorlabs merged table cells, empty span attributes and aperture statements: passed')
