# Independent descriptor convergence

Phase 3B.2 examines 4096, 16384, 65536, 262144 and 1048576 attempted rays, seeds 7/42/123, center/corner of the original Helios on Mini LF, nominal F2, focus800/source10000 mm, 587.5618 nm, zero-diameter source. Detailed profiles use 512 bins over rho [0,4]. Table minima require the last adjacent refinement, all available cross-seed comparisons and the metric ESS minimum. Undefined center r/t and center orientation are excluded. These are **minimum demonstrated conditions in this experiment**, not universal budgets or permission to trust a low-budget production result. Recipe `valid` means its declared nested refinements passed; independent-seed ensemble certification is reported separately by the study, not silently inferred for every profile.

| ID suffix (`bokeh.character.`) | Minimum demonstrated attempts |
|---|---:|
| `moments` | 1048576 |
| `directional` | 262144 |
| `anisotropy` | 65536 |
| `orientation` | 65536 |
| `higher_moments` | 65536 |
| `normalization` | 262144 |
| `acceptance` | 262144 |
| `radial_profiles` | 1048576 |
| `directional_profiles` | 1048576 |
| `quantiles` | 1048576 |
| `energy_curve` | 65536 |
| `intensity` | Not qualified |
| `asymmetry` | 262144 |
| `contours` | Not qualified |
| `peaks` | Not qualified |

Raw comparisons, required/achieved ESS and seed counts: [descriptor-convergence.json](phase3b2/descriptor-convergence.json). Full samples: [sampling-study.json.gz](phase3b2/sampling-study.json.gz).

Tolerances were set before the studies and were not loosened: moments/directional/normalization abs.001 across comparable components; anisotropy abs.005; orientation .2° plus axial-vector comparison; skew/kurt abs.03+rel.02; radial/projected distributions TV≤.03; energy CDF abs.01. Acceptance compares fractions abs.002 and optical/sensor relative contribution rel.01 with a 1e−12 absolute floor. Other descriptors abs.001+rel.01. Full component units and criteria are in registry/quality code and raw records; a multi-component tolerance is a declared engineering criterion, not a physical uncertainty bound.

ESS minima: basic1024, orientation/profiles/energy/asymmetry4096, higher moments/quantiles/intensity8192, experimental contours/peaks16384. Quantiles additionally require full normalized directional bin width ≤.04; support overflow prevents profile qualification. Kurtosis>100 in monitored global projections flags outlier sensitivity. Orientation is null for covariance eigengap≤.05. Near-degenerate distributions return undefined components instead of invented zeroes. A raw measurement without refinement remains unconverged.

Intensity does not pass all tested seeds/refinements even at 1M; no blanket bright-rim reliability claim is made. Contours and peak/gradient candidates are always descriptor-unqualified. Synthetic rotations at 0/15/30/45/60/90°, 32/64/128 grids and nearest/bilinear kernels retain area/perimeter variations. HDR thresholds .5/.8/.95 have ties and uncertain grid boundaries. Low-resolution map convergence from 3B.1 does not qualify these descriptors or the unconverged 128² support. Radial-bin sensitivity is recorded at 64/128/256/512 independently of 2D rasters. Conservative TV from256→512 at262144 attempts is .01300/.01298(center circular/ellipse) and .01099/.02156(corner), all≤.03. Earlier64→128 fails both fields and corner128→256 ellipseTV=.03351 fails. See [bin-convergence.json](phase3b2/bin-convergence.json). The512-bin ray-budget table is conditional on this bin study;128-bin production results do not imply a continuous-density qualification.

Higher budgets cannot repair an inappropriate coordinate convention, a missing center direction, crop, outlier domination or unqualified boundary method. No optimizer should treat null, insufficient, unconverged, invalid, unsupported or cancelled values as zero or as reliable inputs.
