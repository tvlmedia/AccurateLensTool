import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt,json
p=json.load(open('docs/optical-dna/phase3a/mtf-psf-study.json'));fig,axes=plt.subplots(2,3,figsize=(14,7),layout='constrained')
for j,field in enumerate([0,.5,1]):
 rows=[r for r in p['rows'] if r['case']=='pupil-grid-only' and r['field']==field]
 for k,f in enumerate(p['frequenciesLpMm']):
  axes[0,j].plot([r['pupilGrid'] for r in rows],[r['sagittal'][k] for r in rows],marker='.',label=f'{f} lp/mm')
  axes[1,j].plot([r['pupilGrid'] for r in rows],[r['tangential'][k] for r in rows],marker='.')
 for i in [0,1]:axes[i,j].set_ylim(0,1);axes[i,j].grid(alpha=.25);axes[i,j].set_xlabel('Requested pupil grid');axes[i,j].set_ylabel(['Sagittal MTF','Tangential MTF'][i])
 axes[0,j].set_title(['Center','Half diagonal','Corner'][j])
axes[0,2].legend(fontsize=8);fig.suptitle('Helios reference · F2 · focus 1500 mm · 587.5618 nm\nExisting complex-pupil autocorrelation; pupil density varied alone')
fig.savefig('docs/optical-dna/phase3a/mtf-convergence.png',dpi=150)
