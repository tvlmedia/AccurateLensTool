# Provisional engineering analysis

Prescription f36b7ad34cd0ee4a9c79e83eee3884a90b1d07e327035cb776aff36f0c45b93b

Target {"targetId":"dd0b34ce0522eda5d390be63df659fa09a74ede16e9b748544dbbe72473cacdf","revision":6,"configurationHash":"41d2ab30d8869331302e00348d51b866a836f0702d6ddc499e0a93228e1c72c8"}

Profile Experimental Spherical Lens Manufacturing (a67c32bd62809e49b38a85dca133a7836c7cfaaa800ae930e74a61336bfd4fa2)

Compliance unverified; production qualification UNVERIFIED.

Geometry sampled_valid; dimensions mm.

| Element | Glass | Center | Min local (declared domain) | Physical edge | Optical diameter | Mechanical diameter |

|---|---|---:|---:|---:|---:|---:|

| element:1-2 | 1.613093:60.3048 | 4.81 | 2.6365409902125774 | unknown | 29.5 | unknown |

| element:3-4 | 1.613093:60.3048 | 9.07 | 5.7149626191502545 | unknown | 23.2 | unknown |

| element:4-5 | 1.578423:40.6527 | 1.31 | 1.3099999999999987 | unknown | 19.5 | unknown |

| element:7-8 | 1.578423:40.6527 | 1.32 | 1.3200000000000003 | unknown | 18.7 | unknown |

| element:8-9 | 1.613093:60.3048 | 6.25 | 2.9773572484309643 | unknown | 20.4 | unknown |

| element:10-11 | 1.671026:46.8919 | 4.94 | 3.074637986080343 | unknown | 24.7 | unknown |

## Constraints

mathematical_geometry: satisfied; mandatory; "sampled_valid"

minCenter:element:1-2: satisfied; mandatory; 4.81

minCenter:element:3-4: satisfied; mandatory; 9.07

minCenter:element:4-5: satisfied; mandatory; 1.31

minCenter:element:7-8: satisfied; mandatory; 1.32

minCenter:element:8-9: satisfied; mandatory; 6.25

minCenter:element:10-11: satisfied; mandatory; 4.94

minEdge:element:1-2: unknown; mandatory; null

minEdge:element:3-4: unknown; mandatory; null

minEdge:element:4-5: unknown; mandatory; null

minEdge:element:7-8: unknown; mandatory; null

minEdge:element:8-9: unknown; mandatory; null

minEdge:element:10-11: unknown; mandatory; null

minLocal:element:1-2: unknown; mandatory; null

minLocal:element:3-4: unknown; mandatory; null

minLocal:element:4-5: unknown; mandatory; null

minLocal:element:7-8: unknown; mandatory; null

minLocal:element:8-9: unknown; mandatory; null

minLocal:element:10-11: unknown; mandatory; null

minAirgap:gap:2-3: unknown; mandatory; null

minAirgap:gap:5-6: unknown; mandatory; null

minAirgap:gap:6-7: unknown; mandatory; null

minAirgap:gap:9-10: unknown; mandatory; null

maxSag:surface:1:surface:1: satisfied; mandatory; 2.973527242755577

maxSag:surface:2:surface:2: satisfied; mandatory; 0.8000682329681544

maxSag:surface:3:surface:3: satisfied; mandatory; 3.71128357186764

maxSag:surface:4:surface:4: satisfied; mandatory; 0.5427837156853015

maxSag:surface:5:surface:5: satisfied; mandatory; 3.315192233318362

maxSag:surface:7:surface:7: satisfied; mandatory; 2.8794796313967788

maxSag:surface:8:surface:8: satisfied; mandatory; 0.7919128850534439

maxSag:surface:9:surface:9: satisfied; mandatory; 2.692723038292457

maxSag:surface:10:surface:10: satisfied; mandatory; 0.3985625773416968

maxSag:surface:11:surface:11: satisfied; mandatory; 1.466799436577955

camera_envelope: unknown; advisory; "insufficient_data"

housing_envelope: unknown; advisory; "insufficient_data"

mount_envelope: unknown; advisory; "insufficient_data"

iris_envelope: unknown; advisory; "insufficient_data"

## Glass models, provenance and availability

[
  {
    "identity": "41fbdc1945ea4e37fa6b9cc8a122f2321f91b186261a429433b120906c989a20",
    "originalModel": {
      "kind": "fict",
      "name": "1.613093:60.3048",
      "nd": 1.613093174743246,
      "vd": 60.3047544908614,
      "zname": ""
    },
    "designation": "1.613093:60.3048",
    "kind": "fict",
    "precision": "approximate nd/Vd",
    "catalogRecord": null,
    "opticalModelExists": true,
    "commercialAvailability": "unknown",
    "supplierConfirmed": false,
    "dispersion": "approximate",
    "transmission": null,
    "thermal": null
  },
  {
    "identity": "7a7699bcae11552f322ab7704013230ca69d44607b33afc8ea04d69229cd3ef8",
    "originalModel": {
      "kind": "fict",
      "name": "1.578423:40.6527",
      "nd": 1.578422876316758,
      "vd": 40.65265428760212,
      "zname": ""
    },
    "designation": "1.578423:40.6527",
    "kind": "fict",
    "precision": "approximate nd/Vd",
    "catalogRecord": null,
    "opticalModelExists": true,
    "commercialAvailability": "unknown",
    "supplierConfirmed": false,
    "dispersion": "approximate",
    "transmission": null,
    "thermal": null
  },
  {
    "identity": "a2d3971e5823c02dcc40b0d4c6392cdb253552ea8d56b0198b18b418ac11144d",
    "originalModel": {
      "kind": "fict",
      "name": "1.671026:46.8919",
      "nd": 1.6710261098691008,
      "vd": 46.891887199791746,
      "zname": ""
    },
    "designation": "1.671026:46.8919",
    "kind": "fict",
    "precision": "approximate nd/Vd",
    "catalogRecord": null,
    "opticalModelExists": true,
    "commercialAvailability": "unknown",
    "supplierConfirmed": false,
    "dispersion": "approximate",
    "transmission": null,
    "thermal": null
  }
]

## Surface descriptors and mathematical domains

[
  {
    "id": "surface:1",
    "index": 1,
    "vertexMm": 0,
    "radiusMm": 38.07,
    "curvaturePerMm": 0.026267402153926978,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 14.75,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": 2.973527242755577,
      "minimum": 0,
      "maximum": 2.973527242755577,
      "minimumAtMm": 0,
      "maximumAtMm": 14.75,
      "radiusMm": 14.75,
      "radialSpacingMm": 0.014404296875,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.23046875,
          "value": 0.0006976140188059067
        },
        {
          "r": 0.4609375,
          "value": 0.002790532781448048
        },
        {
          "r": 0.69140625,
          "value": 0.006278986448777074
        },
        {
          "r": 0.921875,
          "value": 0.011163358762856164
        },
        {
          "r": 1.15234375,
          "value": 0.017444187258118714
        },
        {
          "r": 1.3828125,
          "value": 0.025122163557368706
        },
        {
          "r": 1.61328125,
          "value": 0.03419813375300435
        },
        {
          "r": 1.84375,
          "value": 0.0446730988739559
        },
        {
          "r": 2.07421875,
          "value": 0.056548215438939994
        },
        {
          "r": 2.3046875,
          "value": 0.06982479609674551
        },
        {
          "r": 2.53515625,
          "value": 0.08450431035438051
        },
        {
          "r": 2.765625,
          "value": 0.1005883853940265
        },
        {
          "r": 2.99609375,
          "value": 0.11807880697986407
        },
        {
          "r": 3.2265625,
          "value": 0.13697752045595632
        },
        {
          "r": 3.45703125,
          "value": 0.157286631836499
        },
        {
          "r": 3.6875,
          "value": 0.17900840898987508
        },
        {
          "r": 3.91796875,
          "value": 0.20214528291807976
        },
        {
          "r": 4.1484375,
          "value": 0.22669984913321872
        },
        {
          "r": 4.37890625,
          "value": 0.2526748691329183
        },
        {
          "r": 4.609375,
          "value": 0.2800732719766312
        },
        {
          "r": 4.83984375,
          "value": 0.30889815596496745
        },
        {
          "r": 5.0703125,
          "value": 0.33915279042433494
        },
        {
          "r": 5.30078125,
          "value": 0.3708406175993304
        },
        {
          "r": 5.53125,
          "value": 0.4039652546554882
        },
        {
          "r": 5.76171875,
          "value": 0.43853049579516573
        },
        {
          "r": 5.9921875,
          "value": 0.47454031448952017
        },
        {
          "r": 6.22265625,
          "value": 0.5119988658297213
        },
        {
          "r": 6.453125,
          "value": 0.5509104890007359
        },
        {
          "r": 6.68359375,
          "value": 0.5912797098812226
        },
        {
          "r": 6.9140625,
          "value": 0.6331112437732915
        },
        {
          "r": 7.14453125,
          "value": 0.6764099982661007
        },
        {
          "r": 7.375,
          "value": 0.7211810762374978
        },
        {
          "r": 7.60546875,
          "value": 0.7674297789981578
        },
        {
          "r": 7.8359375,
          "value": 0.8151616095829273
        },
        {
          "r": 8.06640625,
          "value": 0.8643822761943525
        },
        {
          "r": 8.296875,
          "value": 0.9150976958036533
        },
        {
          "r": 8.52734375,
          "value": 0.967313997914707
        },
        {
          "r": 8.7578125,
          "value": 1.0210375284969182
        },
        {
          "r": 8.98828125,
          "value": 1.076274854093182
        },
        {
          "r": 9.21875,
          "value": 1.1330327661095057
        },
        {
          "r": 9.44921875,
          "value": 1.1913182852932171
        },
        {
          "r": 9.6796875,
          "value": 1.251138666407081
        },
        {
          "r": 9.91015625,
          "value": 1.312501403107067
        },
        {
          "r": 10.140625,
          "value": 1.3754142330319392
        },
        {
          "r": 10.37109375,
          "value": 1.439885143113311
        },
        {
          "r": 10.6015625,
          "value": 1.5059223751153028
        },
        {
          "r": 10.83203125,
          "value": 1.573534431413452
        },
        {
          "r": 11.0625,
          "value": 1.642730081023091
        },
        {
          "r": 11.29296875,
          "value": 1.7135183658879964
        },
        {
          "r": 11.5234375,
          "value": 1.7859086074407293
        },
        {
          "r": 11.75390625,
          "value": 1.8599104134467663
        },
        {
          "r": 11.984375,
          "value": 1.9355336851452172
        },
        {
          "r": 12.21484375,
          "value": 2.012788624699692
        },
        {
          "r": 12.4453125,
          "value": 2.0916857429736746
        },
        {
          "r": 12.67578125,
          "value": 2.172235867645622
        },
        {
          "r": 12.90625,
          "value": 2.254450151679927
        },
        {
          "r": 13.13671875,
          "value": 2.3383400821708475
        },
        {
          "r": 13.3671875,
          "value": 2.4239174895775717
        },
        {
          "r": 13.59765625,
          "value": 2.5111945573696763
        },
        {
          "r": 13.828125,
          "value": 2.600183832103457
        },
        {
          "r": 14.05859375,
          "value": 2.6908982339508665
        },
        {
          "r": 14.2890625,
          "value": 2.7833510677041797
        },
        {
          "r": 14.51953125,
          "value": 2.877556034280975
        },
        {
          "r": 14.75,
          "value": 2.973527242755577
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 38.07,
    "maxAbsSagMm": 2.973527242755577,
    "maxAbsSlope": 0.4202676812010456,
    "diameterRadiusRatio": 0.7748883635408458,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  },
  {
    "id": "surface:2",
    "index": 2,
    "vertexMm": 4.81,
    "radiusMm": 136.365,
    "curvaturePerMm": 0.007333260000733325,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 14.75,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": 0.8000682329681544,
      "minimum": 0,
      "maximum": 0.8000682329681544,
      "minimumAtMm": 0,
      "maximumAtMm": 14.75,
      "radiusMm": 14.75,
      "radialSpacingMm": 0.014404296875,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.23046875,
          "value": 0.00019475628884455152
        },
        {
          "r": 0.4609375,
          "value": 0.0007790268242915812
        },
        {
          "r": 0.69140625,
          "value": 0.0017528166131527214
        },
        {
          "r": 0.921875,
          "value": 0.0031161340003523926
        },
        {
          "r": 1.15234375,
          "value": 0.004868990669285374
        },
        {
          "r": 1.3828125,
          "value": 0.007011401642317455
        },
        {
          "r": 1.61328125,
          "value": 0.009543385281429225
        },
        {
          "r": 1.84375,
          "value": 0.012464963289003027
        },
        {
          "r": 2.07421875,
          "value": 0.015776160708753238
        },
        {
          "r": 2.3046875,
          "value": 0.019477005926799844
        },
        {
          "r": 2.53515625,
          "value": 0.02356753067288556
        },
        {
          "r": 2.765625,
          "value": 0.028047770021736484
        },
        {
          "r": 2.99609375,
          "value": 0.032917762394566515
        },
        {
          "r": 3.2265625,
          "value": 0.038177549560725665
        },
        {
          "r": 3.45703125,
          "value": 0.04382717663949236
        },
        {
          "r": 3.6875,
          "value": 0.04986669210201002
        },
        {
          "r": 3.91796875,
          "value": 0.0562961477733681
        },
        {
          "r": 4.1484375,
          "value": 0.06311559883482759
        },
        {
          "r": 4.37890625,
          "value": 0.07032510382619156
        },
        {
          "r": 4.609375,
          "value": 0.07792472464832073
        },
        {
          "r": 4.83984375,
          "value": 0.08591452656579432
        },
        {
          "r": 5.0703125,
          "value": 0.09429457820971655
        },
        {
          "r": 5.30078125,
          "value": 0.1030649515806691
        },
        {
          "r": 5.53125,
          "value": 0.11222572205180965
        },
        {
          "r": 5.76171875,
          "value": 0.12177696837211698
        },
        {
          "r": 5.9921875,
          "value": 0.13171877266978285
        },
        {
          "r": 6.22265625,
          "value": 0.1420512204557512
        },
        {
          "r": 6.453125,
          "value": 0.1527744006274046
        },
        {
          "r": 6.68359375,
          "value": 0.16388840547239886
        },
        {
          "r": 6.9140625,
          "value": 0.17539333067264581
        },
        {
          "r": 7.14453125,
          "value": 0.1872892753084447
        },
        {
          "r": 7.375,
          "value": 0.19957634186276285
        },
        {
          "r": 7.60546875,
          "value": 0.21225463622566582
        },
        {
          "r": 7.8359375,
          "value": 0.2253242676988974
        },
        {
          "r": 8.06640625,
          "value": 0.23878534900061013
        },
        {
          "r": 8.296875,
          "value": 0.2526379962702469
        },
        {
          "r": 8.52734375,
          "value": 0.26688232907357384
        },
        {
          "r": 8.7578125,
          "value": 0.281518470407865
        },
        {
          "r": 8.98828125,
          "value": 0.29654654670723996
        },
        {
          "r": 9.21875,
          "value": 0.3119666878481536
        },
        {
          "r": 9.44921875,
          "value": 0.32777902715504076
        },
        {
          "r": 9.6796875,
          "value": 0.34398370140611334
        },
        {
          "r": 9.91015625,
          "value": 0.3605808508393138
        },
        {
          "r": 10.140625,
          "value": 0.3775706191584228
        },
        {
          "r": 10.37109375,
          "value": 0.39495315353932353
        },
        {
          "r": 10.6015625,
          "value": 0.41272860463642197
        },
        {
          "r": 10.83203125,
          "value": 0.4308971265892252
        },
        {
          "r": 11.0625,
          "value": 0.44945887702907716
        },
        {
          "r": 11.29296875,
          "value": 0.46841401708605307
        },
        {
          "r": 11.5234375,
          "value": 0.487762711396013
        },
        {
          "r": 11.75390625,
          "value": 0.5075051281078165
        },
        {
          "r": 11.984375,
          "value": 0.5276414388906964
        },
        {
          "r": 12.21484375,
          "value": 0.5481718189417959
        },
        {
          "r": 12.4453125,
          "value": 0.5690964469938667
        },
        {
          "r": 12.67578125,
          "value": 0.590415505323131
        },
        {
          "r": 12.90625,
          "value": 0.6121291797573071
        },
        {
          "r": 13.13671875,
          "value": 0.6342376596837999
        },
        {
          "r": 13.3671875,
          "value": 0.6567411380580576
        },
        {
          "r": 13.59765625,
          "value": 0.6796398114120937
        },
        {
          "r": 13.828125,
          "value": 0.7029338798631778
        },
        {
          "r": 14.05859375,
          "value": 0.7266235471226935
        },
        {
          "r": 14.2890625,
          "value": 0.7507090205051664
        },
        {
          "r": 14.51953125,
          "value": 0.775190510937462
        },
        {
          "r": 14.75,
          "value": 0.8000682329681544
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 136.365,
    "maxAbsSagMm": 0.8000682329681544,
    "maxAbsSlope": 0.10880339911398161,
    "diameterRadiusRatio": 0.2163311700216331,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  },
  {
    "id": "surface:3",
    "index": 3,
    "vertexMm": 7.069999999999999,
    "radiusMm": 25.329999999999995,
    "curvaturePerMm": 0.03947887879984209,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 13.2,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": 3.71128357186764,
      "minimum": 0,
      "maximum": 3.71128357186764,
      "minimumAtMm": 0,
      "maximumAtMm": 13.2,
      "radiusMm": 13.2,
      "radialSpacingMm": 0.012890625,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.20625,
          "value": 0.0008397111649198675
        },
        {
          "r": 0.4125,
          "value": 0.003359011704690727
        },
        {
          "r": 0.6187499999999999,
          "value": 0.007558402920543017
        },
        {
          "r": 0.825,
          "value": 0.013438720868902335
        },
        {
          "r": 1.03125,
          "value": 0.021001137194304267
        },
        {
          "r": 1.2374999999999998,
          "value": 0.030247160298186027
        },
        {
          "r": 1.4437499999999999,
          "value": 0.04117863684627946
        },
        {
          "r": 1.65,
          "value": 0.053797753618127844
        },
        {
          "r": 1.85625,
          "value": 0.06810703970306187
        },
        {
          "r": 2.0625,
          "value": 0.08410936904780142
        },
        {
          "r": 2.26875,
          "value": 0.10180796336170267
        },
        {
          "r": 2.4749999999999996,
          "value": 0.12120639538654955
        },
        {
          "r": 2.68125,
          "value": 0.1423085925386961
        },
        {
          "r": 2.8874999999999997,
          "value": 0.1651188409323101
        },
        {
          "r": 3.09375,
          "value": 0.18964178979344776
        },
        {
          "r": 3.3,
          "value": 0.21588245627571329
        },
        {
          "r": 3.5062499999999996,
          "value": 0.24384623068932873
        },
        {
          "r": 3.7125,
          "value": 0.2735388821565626
        },
        {
          "r": 3.9187499999999997,
          "value": 0.30496656470765077
        },
        {
          "r": 4.125,
          "value": 0.3381358238325887
        },
        {
          "r": 4.33125,
          "value": 0.3730536035054962
        },
        {
          "r": 4.5375,
          "value": 0.40972725369964974
        },
        {
          "r": 4.7437499999999995,
          "value": 0.448164538412766
        },
        {
          "r": 4.949999999999999,
          "value": 0.48837364422369384
        },
        {
          "r": 5.15625,
          "value": 0.5303631894033578
        },
        {
          "r": 5.3625,
          "value": 0.5741422336045887
        },
        {
          "r": 5.56875,
          "value": 0.6197202881574001
        },
        {
          "r": 5.7749999999999995,
          "value": 0.667107326998319
        },
        {
          "r": 5.981249999999999,
          "value": 0.7163137982645923
        },
        {
          "r": 6.1875,
          "value": 0.7673506365864515
        },
        {
          "r": 6.39375,
          "value": 0.820229276113169
        },
        {
          "r": 6.6,
          "value": 0.8749616643113806
        },
        {
          "r": 6.8062499999999995,
          "value": 0.9315602765771106
        },
        {
          "r": 7.012499999999999,
          "value": 0.9900381317061222
        },
        {
          "r": 7.21875,
          "value": 1.0504088082706797
        },
        {
          "r": 7.425,
          "value": 1.1126864619545382
        },
        {
          "r": 7.63125,
          "value": 1.1768858439020333
        },
        {
          "r": 7.8374999999999995,
          "value": 1.2430223201415325
        },
        {
          "r": 8.04375,
          "value": 1.3111118921482963
        },
        {
          "r": 8.25,
          "value": 1.381171218616974
        },
        {
          "r": 8.456249999999999,
          "value": 1.4532176385196325
        },
        {
          "r": 8.6625,
          "value": 1.5272691955313666
        },
        {
          "r": 8.86875,
          "value": 1.6033446639122777
        },
        {
          "r": 9.075,
          "value": 1.6814635759419563
        },
        {
          "r": 9.28125,
          "value": 1.7616462510106576
        },
        {
          "r": 9.487499999999999,
          "value": 1.8439138264801558
        },
        {
          "r": 9.69375,
          "value": 1.9282882904369583
        },
        {
          "r": 9.899999999999999,
          "value": 2.014792516471143
        },
        {
          "r": 10.10625,
          "value": 2.1034503006257945
        },
        {
          "r": 10.3125,
          "value": 2.194286400674822
        },
        {
          "r": 10.518749999999999,
          "value": 2.287326577901166
        },
        {
          "r": 10.725,
          "value": 2.3825976415629997
        },
        {
          "r": 10.931249999999999,
          "value": 2.480127496252851
        },
        {
          "r": 11.1375,
          "value": 2.5799451923737116
        },
        {
          "r": 11.34375,
          "value": 2.682080979977432
        },
        {
          "r": 11.549999999999999,
          "value": 2.786566366234269
        },
        {
          "r": 11.75625,
          "value": 2.893434176828666
        },
        {
          "r": 11.962499999999999,
          "value": 3.00271862160554
        },
        {
          "r": 12.16875,
          "value": 3.114455364823936
        },
        {
          "r": 12.375,
          "value": 3.2286816004112553
        },
        {
          "r": 12.581249999999999,
          "value": 3.3454361326520736
        },
        {
          "r": 12.7875,
          "value": 3.464759462791177
        },
        {
          "r": 12.993749999999999,
          "value": 3.5866938820817773
        },
        {
          "r": 13.2,
          "value": 3.71128357186764
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 25.329999999999995,
    "maxAbsSagMm": 3.71128357186764,
    "maxAbsSlope": 0.6105778499265587,
    "diameterRadiusRatio": 1.0422424003158313,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  },
  {
    "id": "surface:4",
    "index": 4,
    "vertexMm": 16.14,
    "radiusMm": -124.22499999999998,
    "curvaturePerMm": -0.008049909438518818,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 11.6,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": -0.5427837156853015,
      "minimum": -0.5427837156853015,
      "maximum": 0,
      "minimumAtMm": 11.6,
      "maximumAtMm": 0,
      "radiusMm": 11.6,
      "radialSpacingMm": 0.011328125,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.18125,
          "value": -0.00013222612189071165
        },
        {
          "r": 0.3625,
          "value": -0.000528905332021937
        },
        {
          "r": 0.54375,
          "value": -0.0011900401637979128
        },
        {
          "r": 0.725,
          "value": -0.0021156348396489224
        },
        {
          "r": 0.90625,
          "value": -0.0033056952711661334
        },
        {
          "r": 1.0875,
          "value": -0.004760229059290388
        },
        {
          "r": 1.26875,
          "value": -0.0064792454945549575
        },
        {
          "r": 1.45,
          "value": -0.008462755557382268
        },
        {
          "r": 1.6312499999999999,
          "value": -0.01071077191843465
        },
        {
          "r": 1.8125,
          "value": -0.013223308939019107
        },
        {
          "r": 1.99375,
          "value": -0.016000382671546128
        },
        {
          "r": 2.175,
          "value": -0.019042010860042643
        },
        {
          "r": 2.3562499999999997,
          "value": -0.022348212940719033
        },
        {
          "r": 2.5375,
          "value": -0.025919010042590417
        },
        {
          "r": 2.71875,
          "value": -0.02975442498815205
        },
        {
          "r": 2.9,
          "value": -0.03385448229410909
        },
        {
          "r": 3.08125,
          "value": -0.038219208172160624
        },
        {
          "r": 3.2624999999999997,
          "value": -0.04284863052983813
        },
        {
          "r": 3.44375,
          "value": -0.04774277897139832
        },
        {
          "r": 3.625,
          "value": -0.05290168479877058
        },
        {
          "r": 3.80625,
          "value": -0.058325381012558915
        },
        {
          "r": 3.9875,
          "value": -0.0640139023130986
        },
        {
          "r": 4.16875,
          "value": -0.06996728510156767
        },
        {
          "r": 4.35,
          "value": -0.07618556748115285
        },
        {
          "r": 4.53125,
          "value": -0.08266878925827101
        },
        {
          "r": 4.7124999999999995,
          "value": -0.08941699194384499
        },
        {
          "r": 4.89375,
          "value": -0.096430218754635
        },
        {
          "r": 5.075,
          "value": -0.10370851461462498
        },
        {
          "r": 5.25625,
          "value": -0.11125192615646419
        },
        {
          "r": 5.4375,
          "value": -0.11906050172296449
        },
        {
          "r": 5.6187499999999995,
          "value": -0.12713429136865287
        },
        {
          "r": 5.8,
          "value": -0.13547334686137985
        },
        {
          "r": 5.98125,
          "value": -0.1440777216839833
        },
        {
          "r": 6.1625,
          "value": -0.15294747103600848
        },
        {
          "r": 6.34375,
          "value": -0.1620826518354841
        },
        {
          "r": 6.5249999999999995,
          "value": -0.17148332272075406
        },
        {
          "r": 6.70625,
          "value": -0.1811495440523662
        },
        {
          "r": 6.8875,
          "value": -0.19108137791501675
        },
        {
          "r": 7.06875,
          "value": -0.2012788881195518
        },
        {
          "r": 7.25,
          "value": -0.2117421402050256
        },
        {
          "r": 7.4312499999999995,
          "value": -0.22247120144081511
        },
        {
          "r": 7.6125,
          "value": -0.23346614082879247
        },
        {
          "r": 7.79375,
          "value": -0.24472702910555377
        },
        {
          "r": 7.975,
          "value": -0.25625393874470587
        },
        {
          "r": 8.15625,
          "value": -0.26804694395921064
        },
        {
          "r": 8.3375,
          "value": -0.28010612070378643
        },
        {
          "r": 8.518749999999999,
          "value": -0.2924315466773681
        },
        {
          "r": 8.7,
          "value": -0.3050233013256252
        },
        {
          "r": 8.88125,
          "value": -0.3178814658435373
        },
        {
          "r": 9.0625,
          "value": -0.3310061231780292
        },
        {
          "r": 9.24375,
          "value": -0.34439735803066424
        },
        {
          "r": 9.424999999999999,
          "value": -0.3580552568603959
        },
        {
          "r": 9.60625,
          "value": -0.3719799078863802
        },
        {
          "r": 9.7875,
          "value": -0.38617140109084513
        },
        {
          "r": 9.96875,
          "value": -0.40062982822202137
        },
        {
          "r": 10.15,
          "value": -0.41535528279713224
        },
        {
          "r": 10.331249999999999,
          "value": -0.430347860105443
        },
        {
          "r": 10.5125,
          "value": -0.4456076572113722
        },
        {
          "r": 10.69375,
          "value": -0.4611347729576604
        },
        {
          "r": 10.875,
          "value": -0.476929307968603
        },
        {
          "r": 11.05625,
          "value": -0.49299136465334187
        },
        {
          "r": 11.237499999999999,
          "value": -0.5093210472092183
        },
        {
          "r": 11.41875,
          "value": -0.525918461625189
        },
        {
          "r": 11.6,
          "value": -0.5427837156853015
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 124.22499999999998,
    "maxAbsSagMm": 0.5427837156853015,
    "maxAbsSlope": 0.09378827319256533,
    "diameterRadiusRatio": 0.18675789897363657,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  },
  {
    "id": "surface:5",
    "index": 5,
    "vertexMm": 17.45,
    "radiusMm": 15.994999999999997,
    "curvaturePerMm": 0.06251953735542358,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 9.75,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": 3.315192233318362,
      "minimum": 0,
      "maximum": 3.315192233318362,
      "minimumAtMm": 0,
      "maximumAtMm": 9.75,
      "radiusMm": 9.75,
      "radialSpacingMm": 0.009521484375,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.15234375,
          "value": 0.0007255124892914856
        },
        {
          "r": 0.3046875,
          "value": 0.002902247442840559
        },
        {
          "r": 0.45703125,
          "value": 0.0065307975865482645
        },
        {
          "r": 0.609375,
          "value": 0.011612151694028296
        },
        {
          "r": 0.76171875,
          "value": 0.018147695935271074
        },
        {
          "r": 0.9140625,
          "value": 0.02613921577078342
        },
        {
          "r": 1.06640625,
          "value": 0.03558889839725517
        },
        {
          "r": 1.21875,
          "value": 0.046499335752592456
        },
        {
          "r": 1.37109375,
          "value": 0.058873528089991425
        },
        {
          "r": 1.5234375,
          "value": 0.07271488813261612
        },
        {
          "r": 1.67578125,
          "value": 0.08802724582240201
        },
        {
          "r": 1.828125,
          "value": 0.10481485367854503
        },
        {
          "r": 1.98046875,
          "value": 0.12308239278336486
        },
        {
          "r": 2.1328125,
          "value": 0.1428349794154695
        },
        {
          "r": 2.28515625,
          "value": 0.16407817235250396
        },
        {
          "r": 2.4375,
          "value": 0.18681798086826182
        },
        {
          "r": 2.58984375,
          "value": 0.21106087345158514
        },
        {
          "r": 2.7421875,
          "value": 0.23681378727730135
        },
        {
          "r": 2.89453125,
          "value": 0.26408413846245765
        },
        {
          "r": 3.046875,
          "value": 0.29287983314434707
        },
        {
          "r": 3.19921875,
          "value": 0.3232092794202859
        },
        {
          "r": 3.3515625,
          "value": 0.3550814001928466
        },
        {
          "r": 3.50390625,
          "value": 0.388505646968281
        },
        {
          "r": 3.65625,
          "value": 0.42349201466023717
        },
        {
          "r": 3.80859375,
          "value": 0.4600510574556141
        },
        {
          "r": 3.9609375,
          "value": 0.4981939058045336
        },
        {
          "r": 4.11328125,
          "value": 0.537932284602023
        },
        {
          "r": 4.265625,
          "value": 0.579278532635101
        },
        {
          "r": 4.41796875,
          "value": 0.6222456233756393
        },
        {
          "r": 4.5703125,
          "value": 0.6668471872066807
        },
        {
          "r": 4.72265625,
          "value": 0.7130975351778946
        },
        {
          "r": 4.875,
          "value": 0.7610116843946609
        },
        {
          "r": 5.02734375,
          "value": 0.8106053851549309
        },
        {
          "r": 5.1796875,
          "value": 0.8618951499586924
        },
        {
          "r": 5.33203125,
          "value": 0.9148982845266115
        },
        {
          "r": 5.484375,
          "value": 0.9696329209774381
        },
        {
          "r": 5.63671875,
          "value": 1.02611805332815
        },
        {
          "r": 5.7890625,
          "value": 1.0843735754967778
        },
        {
          "r": 5.94140625,
          "value": 1.1444203220055773
        },
        {
          "r": 6.09375,
          "value": 1.2062801116019513
        },
        {
          "r": 6.24609375,
          "value": 1.2699757940365024
        },
        {
          "r": 6.3984375,
          "value": 1.3355313002621496
        },
        {
          "r": 6.55078125,
          "value": 1.4029716963456917
        },
        {
          "r": 6.703125,
          "value": 1.4723232414139646
        },
        {
          "r": 6.85546875,
          "value": 1.543613449991263
        },
        {
          "r": 7.0078125,
          "value": 1.61687115912353
        },
        {
          "r": 7.16015625,
          "value": 1.6921266007285818
        },
        {
          "r": 7.3125,
          "value": 1.7694114796610263
        },
        {
          "r": 7.46484375,
          "value": 1.848759058036445
        },
        {
          "r": 7.6171875,
          "value": 1.9302042464227822
        },
        {
          "r": 7.76953125,
          "value": 2.0137837025788983
        },
        {
          "r": 7.921875,
          "value": 2.09953593850227
        },
        {
          "r": 8.07421875,
          "value": 2.18750143664145
        },
        {
          "r": 8.2265625,
          "value": 2.2777227762360313
        },
        {
          "r": 8.37890625,
          "value": 2.370244770869793
        },
        {
          "r": 8.53125,
          "value": 2.465114618464058
        },
        {
          "r": 8.68359375,
          "value": 2.5623820651013482
        },
        {
          "r": 8.8359375,
          "value": 2.6620995842579798
        },
        {
          "r": 8.98828125,
          "value": 2.7643225732429553
        },
        {
          "r": 9.140625,
          "value": 2.869109568894955
        },
        {
          "r": 9.29296875,
          "value": 2.976522484886206
        },
        {
          "r": 9.4453125,
          "value": 3.086626873329709
        },
        {
          "r": 9.59765625,
          "value": 3.199492213794877
        },
        {
          "r": 9.75,
          "value": 3.315192233318362
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 15.994999999999997,
    "maxAbsSagMm": 3.315192233318362,
    "maxAbsSlope": 0.7689329842833368,
    "diameterRadiusRatio": 1.2191309784307598,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  },
  {
    "id": "surface:6",
    "index": 6,
    "vertexMm": 22.15,
    "radiusMm": null,
    "curvaturePerMm": 0,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 9.575,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": 0,
      "minimum": 0,
      "maximum": 0,
      "minimumAtMm": 9.575,
      "maximumAtMm": 9.575,
      "radiusMm": 9.575,
      "radialSpacingMm": 0.0093505859375,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.149609375,
          "value": 0
        },
        {
          "r": 0.29921875,
          "value": 0
        },
        {
          "r": 0.44882812499999997,
          "value": 0
        },
        {
          "r": 0.5984375,
          "value": 0
        },
        {
          "r": 0.748046875,
          "value": 0
        },
        {
          "r": 0.8976562499999999,
          "value": 0
        },
        {
          "r": 1.0472656249999999,
          "value": 0
        },
        {
          "r": 1.196875,
          "value": 0
        },
        {
          "r": 1.346484375,
          "value": 0
        },
        {
          "r": 1.49609375,
          "value": 0
        },
        {
          "r": 1.6457031249999998,
          "value": 0
        },
        {
          "r": 1.7953124999999999,
          "value": 0
        },
        {
          "r": 1.944921875,
          "value": 0
        },
        {
          "r": 2.0945312499999997,
          "value": 0
        },
        {
          "r": 2.244140625,
          "value": 0
        },
        {
          "r": 2.39375,
          "value": 0
        },
        {
          "r": 2.5433593749999996,
          "value": 0
        },
        {
          "r": 2.69296875,
          "value": 0
        },
        {
          "r": 2.8425781249999997,
          "value": 0
        },
        {
          "r": 2.9921875,
          "value": 0
        },
        {
          "r": 3.141796875,
          "value": 0
        },
        {
          "r": 3.2914062499999996,
          "value": 0
        },
        {
          "r": 3.441015625,
          "value": 0
        },
        {
          "r": 3.5906249999999997,
          "value": 0
        },
        {
          "r": 3.7402343749999996,
          "value": 0
        },
        {
          "r": 3.88984375,
          "value": 0
        },
        {
          "r": 4.039453125,
          "value": 0
        },
        {
          "r": 4.1890624999999995,
          "value": 0
        },
        {
          "r": 4.338671874999999,
          "value": 0
        },
        {
          "r": 4.48828125,
          "value": 0
        },
        {
          "r": 4.637890625,
          "value": 0
        },
        {
          "r": 4.7875,
          "value": 0
        },
        {
          "r": 4.9371093749999995,
          "value": 0
        },
        {
          "r": 5.086718749999999,
          "value": 0
        },
        {
          "r": 5.236328125,
          "value": 0
        },
        {
          "r": 5.3859375,
          "value": 0
        },
        {
          "r": 5.535546875,
          "value": 0
        },
        {
          "r": 5.6851562499999995,
          "value": 0
        },
        {
          "r": 5.834765624999999,
          "value": 0
        },
        {
          "r": 5.984375,
          "value": 0
        },
        {
          "r": 6.133984375,
          "value": 0
        },
        {
          "r": 6.28359375,
          "value": 0
        },
        {
          "r": 6.4332031249999995,
          "value": 0
        },
        {
          "r": 6.582812499999999,
          "value": 0
        },
        {
          "r": 6.732421874999999,
          "value": 0
        },
        {
          "r": 6.88203125,
          "value": 0
        },
        {
          "r": 7.031640625,
          "value": 0
        },
        {
          "r": 7.1812499999999995,
          "value": 0
        },
        {
          "r": 7.330859374999999,
          "value": 0
        },
        {
          "r": 7.480468749999999,
          "value": 0
        },
        {
          "r": 7.630078125,
          "value": 0
        },
        {
          "r": 7.7796875,
          "value": 0
        },
        {
          "r": 7.9292968749999995,
          "value": 0
        },
        {
          "r": 8.07890625,
          "value": 0
        },
        {
          "r": 8.228515625,
          "value": 0
        },
        {
          "r": 8.378124999999999,
          "value": 0
        },
        {
          "r": 8.527734375,
          "value": 0
        },
        {
          "r": 8.677343749999999,
          "value": 0
        },
        {
          "r": 8.826953125,
          "value": 0
        },
        {
          "r": 8.9765625,
          "value": 0
        },
        {
          "r": 9.126171874999999,
          "value": 0
        },
        {
          "r": 9.27578125,
          "value": 0
        },
        {
          "r": 9.425390624999999,
          "value": 0
        },
        {
          "r": 9.575,
          "value": 0
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": null,
    "maxAbsSagMm": 0,
    "maxAbsSlope": 0,
    "diameterRadiusRatio": null,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": true
  },
  {
    "id": "surface:7",
    "index": 7,
    "vertexMm": 26.779999999999998,
    "radiusMm": -16.62,
    "curvaturePerMm": -0.06016847172081829,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 9.35,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": -2.8794796313967788,
      "minimum": -2.8794796313967788,
      "maximum": 0,
      "minimumAtMm": 9.35,
      "maximumAtMm": 0,
      "radiusMm": 9.35,
      "radialSpacingMm": 0.009130859375,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.14609375,
          "value": -0.0006421117959272253
        },
        {
          "r": 0.2921875,
          "value": -0.0025685960542099788
        },
        {
          "r": 0.43828124999999996,
          "value": -0.005779899558979373
        },
        {
          "r": 0.584375,
          "value": -0.01027676752634749
        },
        {
          "r": 0.73046875,
          "value": -0.01606024446988553
        },
        {
          "r": 0.8765624999999999,
          "value": -0.02313167541557706
        },
        {
          "r": 1.02265625,
          "value": -0.03149270746954949
        },
        {
          "r": 1.16875,
          "value": -0.04114529174285815
        },
        {
          "r": 1.3148437499999999,
          "value": -0.05209168563859001
        },
        {
          "r": 1.4609375,
          "value": -0.06433445550757237
        },
        {
          "r": 1.60703125,
          "value": -0.07787647968002151
        },
        {
          "r": 1.7531249999999998,
          "value": -0.09272095188155297
        },
        {
          "r": 1.89921875,
          "value": -0.10887138504310367
        },
        {
          "r": 2.0453125,
          "value": -0.12633161551549352
        },
        {
          "r": 2.19140625,
          "value": -0.14510580770058668
        },
        {
          "r": 2.3375,
          "value": -0.16519845911230688
        },
        {
          "r": 2.48359375,
          "value": -0.1866144058821239
        },
        {
          "r": 2.6296874999999997,
          "value": -0.2093588287250717
        },
        {
          "r": 2.77578125,
          "value": -0.2334372593838815
        },
        {
          "r": 2.921875,
          "value": -0.25885558757044036
        },
        {
          "r": 3.06796875,
          "value": -0.28562006842551
        },
        {
          "r": 3.2140625,
          "value": -0.3137373305194868
        },
        {
          "r": 3.3601562499999997,
          "value": -0.3432143844189574
        },
        {
          "r": 3.5062499999999996,
          "value": -0.3740586318459218
        },
        {
          "r": 3.65234375,
          "value": -0.4062778754588267
        },
        {
          "r": 3.7984375,
          "value": -0.43988032928700027
        },
        {
          "r": 3.94453125,
          "value": -0.47487462985271706
        },
        {
          "r": 4.090625,
          "value": -0.5112698480179699
        },
        {
          "r": 4.23671875,
          "value": -0.5490755015961064
        },
        {
          "r": 4.3828125,
          "value": -0.5883015687718305
        },
        {
          "r": 4.5289062499999995,
          "value": -0.628958502376684
        },
        {
          "r": 4.675,
          "value": -0.6710572450710702
        },
        {
          "r": 4.82109375,
          "value": -0.7146092454881532
        },
        {
          "r": 4.9671875,
          "value": -0.7596264753996492
        },
        {
          "r": 5.11328125,
          "value": -0.8061214479686093
        },
        {
          "r": 5.2593749999999995,
          "value": -0.8541072371598631
        },
        {
          "r": 5.40546875,
          "value": -0.9035974983848978
        },
        {
          "r": 5.5515625,
          "value": -0.9546064904646028
        },
        {
          "r": 5.69765625,
          "value": -1.0071490990006589
        },
        {
          "r": 5.84375,
          "value": -1.061240861254391
        },
        {
          "r": 5.9898437499999995,
          "value": -1.116897992640765
        },
        {
          "r": 6.1359375,
          "value": -1.174137414954976
        },
        {
          "r": 6.28203125,
          "value": -1.2329767864598504
        },
        {
          "r": 6.428125,
          "value": -1.2934345339741882
        },
        {
          "r": 6.57421875,
          "value": -1.3555298871153592
        },
        {
          "r": 6.7203124999999995,
          "value": -1.419282914864057
        },
        {
          "r": 6.86640625,
          "value": -1.4847145646353619
        },
        {
          "r": 7.012499999999999,
          "value": -1.551846704058257
        },
        {
          "r": 7.15859375,
          "value": -1.620702165685857
        },
        {
          "r": 7.3046875,
          "value": -1.6913047948809756
        },
        {
          "r": 7.4507812499999995,
          "value": -1.7636795011467106
        },
        {
          "r": 7.596875,
          "value": -1.8378523131997153
        },
        {
          "r": 7.742968749999999,
          "value": -1.9138504381152355
        },
        {
          "r": 7.8890625,
          "value": -1.9917023249082821
        },
        {
          "r": 8.03515625,
          "value": -2.071437732954987
        },
        {
          "r": 8.18125,
          "value": -2.153087805702974
        },
        {
          "r": 8.327343749999999,
          "value": -2.2366851501701475
        },
        {
          "r": 8.4734375,
          "value": -2.322263922788554
        },
        {
          "r": 8.61953125,
          "value": -2.409859922214931
        },
        {
          "r": 8.765625,
          "value": -2.499510689803451
        },
        {
          "r": 8.91171875,
          "value": -2.5912556185202935
        },
        {
          "r": 9.057812499999999,
          "value": -2.685136071175873
        },
        {
          "r": 9.20390625,
          "value": -2.7811955089606477
        },
        {
          "r": 9.35,
          "value": -2.8794796313967788
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 16.62,
    "maxAbsSagMm": 2.8794796313967788,
    "maxAbsSlope": 0.6804641565591762,
    "diameterRadiusRatio": 1.125150421179302,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  },
  {
    "id": "surface:8",
    "index": 8,
    "vertexMm": 28.099999999999998,
    "radiusMm": 66.085,
    "curvaturePerMm": 0.015132026935007946,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 10.2,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": 0.7919128850534439,
      "minimum": 0,
      "maximum": 0.7919128850534439,
      "minimumAtMm": 0,
      "maximumAtMm": 10.2,
      "radiusMm": 10.2,
      "radialSpacingMm": 0.0099609375,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.159375,
          "value": 0.00019217997698527318
        },
        {
          "r": 0.31875,
          "value": 0.0007687232612200375
        },
        {
          "r": 0.47812499999999997,
          "value": 0.0017296399128336843
        },
        {
          "r": 0.6375,
          "value": 0.0030749466996837856
        },
        {
          "r": 0.796875,
          "value": 0.004804667098819176
        },
        {
          "r": 0.9562499999999999,
          "value": 0.006918831298528694
        },
        {
          "r": 1.1156249999999999,
          "value": 0.009417476200975983
        },
        {
          "r": 1.275,
          "value": 0.012300645425420913
        },
        {
          "r": 1.434375,
          "value": 0.01556838931202823
        },
        {
          "r": 1.59375,
          "value": 0.01922076492626429
        },
        {
          "r": 1.7531249999999998,
          "value": 0.023257836063882684
        },
        {
          "r": 1.9124999999999999,
          "value": 0.02767967325649986
        },
        {
          "r": 2.071875,
          "value": 0.032486353777761774
        },
        {
          "r": 2.2312499999999997,
          "value": 0.03767796165010294
        },
        {
          "r": 2.390625,
          "value": 0.04325458765209922
        },
        {
          "r": 2.55,
          "value": 0.04921632932641573
        },
        {
          "r": 2.7093749999999996,
          "value": 0.05556329098835178
        },
        {
          "r": 2.86875,
          "value": 0.06229558373498437
        },
        {
          "r": 3.0281249999999997,
          "value": 0.06941332545491193
        },
        {
          "r": 3.1875,
          "value": 0.076916640838601
        },
        {
          "r": 3.346875,
          "value": 0.08480566138933708
        },
        {
          "r": 3.5062499999999996,
          "value": 0.0930805254347826
        },
        {
          "r": 3.665625,
          "value": 0.10174137813914393
        },
        {
          "r": 3.8249999999999997,
          "value": 0.11078837151595035
        },
        {
          "r": 3.9843749999999996,
          "value": 0.12022166444144715
        },
        {
          "r": 4.14375,
          "value": 0.13004142266860616
        },
        {
          "r": 4.303125,
          "value": 0.14024781884175586
        },
        {
          "r": 4.4624999999999995,
          "value": 0.15084103251183503
        },
        {
          "r": 4.621874999999999,
          "value": 0.1618212501522724
        },
        {
          "r": 4.78125,
          "value": 0.17318866517549575
        },
        {
          "r": 4.940625,
          "value": 0.1849434779500739
        },
        {
          "r": 5.1,
          "value": 0.19708589581849573
        },
        {
          "r": 5.2593749999999995,
          "value": 0.20961613311558847
        },
        {
          "r": 5.418749999999999,
          "value": 0.2225344111875811
        },
        {
          "r": 5.578125,
          "value": 0.23584095841181513
        },
        {
          "r": 5.7375,
          "value": 0.2495360102171073
        },
        {
          "r": 5.896875,
          "value": 0.26361980910476984
        },
        {
          "r": 6.0562499999999995,
          "value": 0.27809260467029057
        },
        {
          "r": 6.215624999999999,
          "value": 0.2929546536256786
        },
        {
          "r": 6.375,
          "value": 0.30820621982248064
        },
        {
          "r": 6.534375,
          "value": 0.3238475742754718
        },
        {
          "r": 6.69375,
          "value": 0.33987899518702686
        },
        {
          "r": 6.8531249999999995,
          "value": 0.3563007679721764
        },
        {
          "r": 7.012499999999999,
          "value": 0.3731131852843538
        },
        {
          "r": 7.171874999999999,
          "value": 0.39031654704183744
        },
        {
          "r": 7.33125,
          "value": 0.4079111604548964
        },
        {
          "r": 7.490625,
          "value": 0.42589734005364127
        },
        {
          "r": 7.6499999999999995,
          "value": 0.4442754077165903
        },
        {
          "r": 7.809374999999999,
          "value": 0.46304569269995444
        },
        {
          "r": 7.968749999999999,
          "value": 0.4822085316676482
        },
        {
          "r": 8.128124999999999,
          "value": 0.5017642687220333
        },
        {
          "r": 8.2875,
          "value": 0.5217132554354015
        },
        {
          "r": 8.446874999999999,
          "value": 0.5420558508822018
        },
        {
          "r": 8.60625,
          "value": 0.5627924216720244
        },
        {
          "r": 8.765625,
          "value": 0.5839233419833397
        },
        {
          "r": 8.924999999999999,
          "value": 0.6054489935980089
        },
        {
          "r": 9.084375,
          "value": 0.6273697659365689
        },
        {
          "r": 9.243749999999999,
          "value": 0.6496860560942979
        },
        {
          "r": 9.403125,
          "value": 0.6723982688780754
        },
        {
          "r": 9.5625,
          "value": 0.6955068168440383
        },
        {
          "r": 9.721874999999999,
          "value": 0.7190121203360454
        },
        {
          "r": 9.88125,
          "value": 0.74291460752496
        },
        {
          "r": 10.040624999999999,
          "value": 0.767214714448753
        },
        {
          "r": 10.2,
          "value": 0.7919128850534439
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 66.085,
    "maxAbsSagMm": 0.7919128850534439,
    "maxAbsSlope": 0.1562178816511698,
    "diameterRadiusRatio": 0.30869334947416205,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  },
  {
    "id": "surface:9",
    "index": 9,
    "vertexMm": 34.349999999999994,
    "radiusMm": -22.21,
    "curvaturePerMm": -0.04502476361999099,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 10.6,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": -2.692723038292457,
      "minimum": -2.692723038292457,
      "maximum": 0,
      "minimumAtMm": 10.6,
      "maximumAtMm": 0,
      "radiusMm": 10.6,
      "radialSpacingMm": 0.0103515625,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.165625,
          "value": -0.0006175601532089787
        },
        {
          "r": 0.33125,
          "value": -0.002470343653709307
        },
        {
          "r": 0.49687499999999996,
          "value": -0.0055586597101029405
        },
        {
          "r": 0.6625,
          "value": -0.009883023956833213
        },
        {
          "r": 0.828125,
          "value": -0.01544415888493163
        },
        {
          "r": 0.9937499999999999,
          "value": -0.02224299444623897
        },
        {
          "r": 1.159375,
          "value": -0.03028066883228118
        },
        {
          "r": 1.325,
          "value": -0.03955852942932487
        },
        {
          "r": 1.4906249999999999,
          "value": -0.05007813395148722
        },
        {
          "r": 1.65625,
          "value": -0.06184125175413142
        },
        {
          "r": 1.821875,
          "value": -0.07484986533014273
        },
        {
          "r": 1.9874999999999998,
          "value": -0.08910617199205485
        },
        {
          "r": 2.1531249999999997,
          "value": -0.10461258574337944
        },
        {
          "r": 2.31875,
          "value": -0.12137173934288874
        },
        {
          "r": 2.484375,
          "value": -0.1393864865660112
        },
        {
          "r": 2.65,
          "value": -0.15865990466792515
        },
        {
          "r": 2.815625,
          "value": -0.17919529705337792
        },
        {
          "r": 2.9812499999999997,
          "value": -0.20099619615871842
        },
        {
          "r": 3.146875,
          "value": -0.22406636655211312
        },
        {
          "r": 3.3125,
          "value": -0.24840980825841927
        },
        {
          "r": 3.478125,
          "value": -0.2740307603157183
        },
        {
          "r": 3.64375,
          "value": -0.3009337045710686
        },
        {
          "r": 3.8093749999999997,
          "value": -0.32912336972362066
        },
        {
          "r": 3.9749999999999996,
          "value": -0.3586047356238598
        },
        {
          "r": 4.140625,
          "value": -0.3893830378383893
        },
        {
          "r": 4.3062499999999995,
          "value": -0.42146377249036027
        },
        {
          "r": 4.471875,
          "value": -0.4548527013863911
        },
        {
          "r": 4.6375,
          "value": -0.4895558574415887
        },
        {
          "r": 4.803125,
          "value": -0.5255795504151182
        },
        {
          "r": 4.96875,
          "value": -0.5629303729696475
        },
        {
          "r": 5.1343749999999995,
          "value": -0.6016152070689234
        },
        {
          "r": 5.3,
          "value": -0.6416412307287507
        },
        {
          "r": 5.465625,
          "value": -0.6830159251377017
        },
        {
          "r": 5.63125,
          "value": -0.7257470821650396
        },
        {
          "r": 5.796875,
          "value": -0.7698428122745564
        },
        {
          "r": 5.9624999999999995,
          "value": -0.8153115528643415
        },
        {
          "r": 6.128125,
          "value": -0.8621620770539152
        },
        {
          "r": 6.29375,
          "value": -0.9104035029416577
        },
        {
          "r": 6.459375,
          "value": -0.9600453033571149
        },
        {
          "r": 6.625,
          "value": -1.0110973161344976
        },
        {
          "r": 6.7906249999999995,
          "value": -1.063569754935586
        },
        {
          "r": 6.95625,
          "value": -1.1174732206522964
        },
        {
          "r": 7.121875,
          "value": -1.1728187134213488
        },
        {
          "r": 7.2875,
          "value": -1.2296176452858705
        },
        {
          "r": 7.453125,
          "value": -1.2878818535413339
        },
        {
          "r": 7.6187499999999995,
          "value": -1.3476236148060063
        },
        {
          "r": 7.784375,
          "value": -1.4088556598591189
        },
        {
          "r": 7.949999999999999,
          "value": -1.4715911892932338
        },
        {
          "r": 8.115625,
          "value": -1.5358438900308435
        },
        {
          "r": 8.28125,
          "value": -1.601627952759102
        },
        {
          "r": 8.446875,
          "value": -1.6689580903408165
        },
        {
          "r": 8.612499999999999,
          "value": -1.7378495572643853
        },
        {
          "r": 8.778125,
          "value": -1.8083181702004034
        },
        {
          "r": 8.94375,
          "value": -1.8803803297380888
        },
        {
          "r": 9.109375,
          "value": -1.954053043380692
        },
        {
          "r": 9.275,
          "value": -2.029353949885549
        },
        {
          "r": 9.440624999999999,
          "value": -2.1063013450416284
        },
        {
          "r": 9.60625,
          "value": -2.18491420898527
        },
        {
          "r": 9.771875,
          "value": -2.265212235163418
        },
        {
          "r": 9.9375,
          "value": -2.347215861063183
        },
        {
          "r": 10.103125,
          "value": -2.4309463008369634
        },
        {
          "r": 10.268749999999999,
          "value": -2.516425579963905
        },
        {
          "r": 10.434375,
          "value": -2.603676572101157
        },
        {
          "r": 10.6,
          "value": -2.692723038292457
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 22.21,
    "maxAbsSagMm": 2.692723038292457,
    "maxAbsSlope": 0.5431050339486826,
    "diameterRadiusRatio": 0.954524988743809,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  },
  {
    "id": "surface:10",
    "index": 10,
    "vertexMm": 34.849999999999994,
    "radiusMm": 191.54000000000002,
    "curvaturePerMm": 0.005220841599665866,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 12.35,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": 0.3985625773416968,
      "minimum": 0,
      "maximum": 0.3985625773416968,
      "minimumAtMm": 0,
      "maximumAtMm": 12.35,
      "radiusMm": 12.35,
      "radialSpacingMm": 0.012060546875,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.19296875,
          "value": 0.0000972041033862384
        },
        {
          "r": 0.3859375,
          "value": 0.0003888167095245995
        },
        {
          "r": 0.57890625,
          "value": 0.0008748387063585272
        },
        {
          "r": 0.771875,
          "value": 0.0015552715738087817
        },
        {
          "r": 0.96484375,
          "value": 0.002430117383795973
        },
        {
          "r": 1.1578125,
          "value": 0.0034993788002721043
        },
        {
          "r": 1.35078125,
          "value": 0.004763059079261134
        },
        {
          "r": 1.54375,
          "value": 0.00622116206890855
        },
        {
          "r": 1.7367187499999999,
          "value": 0.007873692209539972
        },
        {
          "r": 1.9296875,
          "value": 0.009720654533728761
        },
        {
          "r": 2.12265625,
          "value": 0.011762054666372656
        },
        {
          "r": 2.315625,
          "value": 0.013997898824779439
        },
        {
          "r": 2.5085937499999997,
          "value": 0.01642819381876164
        },
        {
          "r": 2.7015625,
          "value": 0.019052947050740236
        },
        {
          "r": 2.89453125,
          "value": 0.021872166515857414
        },
        {
          "r": 3.0875,
          "value": 0.02488586080209841
        },
        {
          "r": 3.28046875,
          "value": 0.0280940390904223
        },
        {
          "r": 3.4734374999999997,
          "value": 0.03149671115490191
        },
        {
          "r": 3.66640625,
          "value": 0.03509388736287277
        },
        {
          "r": 3.859375,
          "value": 0.03888557867509109
        },
        {
          "r": 4.0523437499999995,
          "value": 0.04287179664590088
        },
        {
          "r": 4.2453125,
          "value": 0.047052553423410026
        },
        {
          "r": 4.43828125,
          "value": 0.05142786174967554
        },
        {
          "r": 4.63125,
          "value": 0.05599773496089785
        },
        {
          "r": 4.82421875,
          "value": 0.06076218698762421
        },
        {
          "r": 5.0171874999999995,
          "value": 0.0657212323549611
        },
        {
          "r": 5.21015625,
          "value": 0.07087488618279598
        },
        {
          "r": 5.403125,
          "value": 0.07622316418602781
        },
        {
          "r": 5.59609375,
          "value": 0.08176608267480694
        },
        {
          "r": 5.7890625,
          "value": 0.08750365855478417
        },
        {
          "r": 5.9820312499999995,
          "value": 0.09343590932736867
        },
        {
          "r": 6.175,
          "value": 0.09956285308999534
        },
        {
          "r": 6.36796875,
          "value": 0.10588450853640115
        },
        {
          "r": 6.5609375,
          "value": 0.1124008949569107
        },
        {
          "r": 6.75390625,
          "value": 0.11911203223873107
        },
        {
          "r": 6.9468749999999995,
          "value": 0.1260179408662555
        },
        {
          "r": 7.13984375,
          "value": 0.13311864192137687
        },
        {
          "r": 7.3328125,
          "value": 0.14041415708380967
        },
        {
          "r": 7.52578125,
          "value": 0.1479045086314218
        },
        {
          "r": 7.71875,
          "value": 0.15558971944057534
        },
        {
          "r": 7.9117187499999995,
          "value": 0.16346981298647642
        },
        {
          "r": 8.104687499999999,
          "value": 0.17154481334353477
        },
        {
          "r": 8.29765625,
          "value": 0.17981474518573212
        },
        {
          "r": 8.490625,
          "value": 0.18827963378700002
        },
        {
          "r": 8.68359375,
          "value": 0.196939505021607
        },
        {
          "r": 8.8765625,
          "value": 0.20579438536455527
        },
        {
          "r": 9.069531249999999,
          "value": 0.21484430189198597
        },
        {
          "r": 9.2625,
          "value": 0.22408928228159514
        },
        {
          "r": 9.45546875,
          "value": 0.2335293548130572
        },
        {
          "r": 9.6484375,
          "value": 0.24316454836845955
        },
        {
          "r": 9.84140625,
          "value": 0.2529948924327454
        },
        {
          "r": 10.034374999999999,
          "value": 0.2630204170941667
        },
        {
          "r": 10.22734375,
          "value": 0.2732411530447459
        },
        {
          "r": 10.4203125,
          "value": 0.2836571315807478
        },
        {
          "r": 10.61328125,
          "value": 0.2942683846031599
        },
        {
          "r": 10.80625,
          "value": 0.3050749446181837
        },
        {
          "r": 10.999218749999999,
          "value": 0.31607684473773334
        },
        {
          "r": 11.1921875,
          "value": 0.32727411867994666
        },
        {
          "r": 11.38515625,
          "value": 0.33866680076970257
        },
        {
          "r": 11.578125,
          "value": 0.35025492593915014
        },
        {
          "r": 11.77109375,
          "value": 0.36203852972824696
        },
        {
          "r": 11.964062499999999,
          "value": 0.37401764828530615
        },
        {
          "r": 12.15703125,
          "value": 0.38619231836755413
        },
        {
          "r": 12.35,
          "value": 0.3985625773416968
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 191.54000000000002,
    "maxAbsSagMm": 0.3985625773416968,
    "maxAbsSlope": 0.06461151573732199,
    "diameterRadiusRatio": 0.12895478751174688,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  },
  {
    "id": "surface:11",
    "index": 11,
    "vertexMm": 39.78999999999999,
    "radiusMm": -52.72500000000001,
    "curvaturePerMm": -0.018966334755808438,
    "conic": 0,
    "asphericCoefficients": {
      "a2": null,
      "even": null,
      "nativeLengthUnitMm": 1
    },
    "surfaceType": "spherical/plane",
    "clearRadiusMm": 12.35,
    "mechanicalRadiusMm": null,
    "mechanicalProvenance": {
      "status": "unknown",
      "source": "No mechanical diameter specified"
    },
    "sag": {
      "status": "sampled_valid",
      "center": 0,
      "edge": -1.466799436577955,
      "minimum": -1.466799436577955,
      "maximum": 0,
      "minimumAtMm": 12.35,
      "maximumAtMm": 0,
      "radiusMm": 12.35,
      "radialSpacingMm": 0.012060546875,
      "samples": 1025,
      "progression": [
        {
          "r": 0,
          "value": 0
        },
        {
          "r": 0.19296875,
          "value": -0.00035312530274103296
        },
        {
          "r": 0.3859375,
          "value": -0.0014125154016691314
        },
        {
          "r": 0.57890625,
          "value": -0.0031782128717507876
        },
        {
          "r": 0.771875,
          "value": -0.005650288680769804
        },
        {
          "r": 0.96484375,
          "value": -0.00882884220359145
        },
        {
          "r": 1.1578125,
          "value": -0.012714001242141629
        },
        {
          "r": 1.35078125,
          "value": -0.017305922051110492
        },
        {
          "r": 1.54375,
          "value": -0.022604789369392447
        },
        {
          "r": 1.7367187499999999,
          "value": -0.02861081645727751
        },
        {
          "r": 1.9296875,
          "value": -0.03532424513941127
        },
        {
          "r": 2.12265625,
          "value": -0.042745345853543865
        },
        {
          "r": 2.315625,
          "value": -0.05087441770509085
        },
        {
          "r": 2.5085937499999997,
          "value": -0.059711788527531694
        },
        {
          "r": 2.7015625,
          "value": -0.06925781494867439
        },
        {
          "r": 2.89453125,
          "value": -0.07951288246281751
        },
        {
          "r": 3.0875,
          "value": -0.09047740550884409
        },
        {
          "r": 3.28046875,
          "value": -0.10215182755428394
        },
        {
          "r": 3.4734374999999997,
          "value": -0.11453662118538464
        },
        {
          "r": 3.66640625,
          "value": -0.12763228820323427
        },
        {
          "r": 3.859375,
          "value": -0.14143935972598098
        },
        {
          "r": 4.0523437499999995,
          "value": -0.15595839629719915
        },
        {
          "r": 4.2453125,
          "value": -0.1711899880004537
        },
        {
          "r": 4.43828125,
          "value": -0.18713475458011686
        },
        {
          "r": 4.63125,
          "value": -0.20379334556849688
        },
        {
          "r": 4.82421875,
          "value": -0.22116644041933922
        },
        {
          "r": 5.0171874999999995,
          "value": -0.23925474864776433
        },
        {
          "r": 5.21015625,
          "value": -0.2580590099767114
        },
        {
          "r": 5.403125,
          "value": -0.27757999448995774
        },
        {
          "r": 5.59609375,
          "value": -0.29781850279178945
        },
        {
          "r": 5.7890625,
          "value": -0.31877536617340196
        },
        {
          "r": 5.9820312499999995,
          "value": -0.34045144678611006
        },
        {
          "r": 6.175,
          "value": -0.36284763782145657
        },
        {
          "r": 6.36796875,
          "value": -0.38596486369830446
        },
        {
          "r": 6.5609375,
          "value": -0.40980408025700843
        },
        {
          "r": 6.75390625,
          "value": -0.43436627496076197
        },
        {
          "r": 6.9468749999999995,
          "value": -0.45965246710421986
        },
        {
          "r": 7.13984375,
          "value": -0.4856637080295023
        },
        {
          "r": 7.3328125,
          "value": -0.5124010813496879
        },
        {
          "r": 7.52578125,
          "value": -0.5398657031799098
        },
        {
          "r": 7.71875,
          "value": -0.5680587223761749
        },
        {
          "r": 7.9117187499999995,
          "value": -0.5969813207820218
        },
        {
          "r": 8.104687499999999,
          "value": -0.6266347134831516
        },
        {
          "r": 8.29765625,
          "value": -0.6570201490701586
        },
        {
          "r": 8.490625,
          "value": -0.6881389099094967
        },
        {
          "r": 8.68359375,
          "value": -0.7199923124228262
        },
        {
          "r": 8.8765625,
          "value": -0.7525817073748843
        },
        {
          "r": 9.069531249999999,
          "value": -0.7859084801700303
        },
        {
          "r": 9.2625,
          "value": -0.8199740511576277
        },
        {
          "r": 9.45546875,
          "value": -0.8547798759464156
        },
        {
          "r": 9.6484375,
          "value": -0.8903274457280501
        },
        {
          "r": 9.84140625,
          "value": -0.9266182876099792
        },
        {
          "r": 10.034374999999999,
          "value": -0.9636539649578372
        },
        {
          "r": 10.22734375,
          "value": -1.001436077747543
        },
        {
          "r": 10.4203125,
          "value": -1.0399662629272943
        },
        {
          "r": 10.61328125,
          "value": -1.0792461947896586
        },
        {
          "r": 10.80625,
          "value": -1.119277585353967
        },
        {
          "r": 10.999218749999999,
          "value": -1.1600621847592212
        },
        {
          "r": 11.1921875,
          "value": -1.2016017816677413
        },
        {
          "r": 11.38515625,
          "value": -1.2438982036797706
        },
        {
          "r": 11.578125,
          "value": -1.2869533177592851
        },
        {
          "r": 11.77109375,
          "value": -1.3307690306712443
        },
        {
          "r": 11.964062499999999,
          "value": -1.375347289430537
        },
        {
          "r": 12.15703125,
          "value": -1.4206900817628823
        },
        {
          "r": 12.35,
          "value": -1.466799436577955
        }
      ],
      "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
    },
    "mathematicalDomainRadiusMm": 52.72500000000001,
    "maxAbsSagMm": 1.466799436577955,
    "maxAbsSlope": 0.2409357825604581,
    "diameterRadiusRatio": 0.4684684684684684,
    "asphericDeparture": null,
    "asphericSlopeDeparture": null,
    "stop": false
  }
]

## Airgap and cemented interface analysis

{
  "gaps": [
    {
      "id": "gap:2-3",
      "frontSurface": 2,
      "rearSurface": 3,
      "frontVertexMm": 4.81,
      "rearVertexMm": 7.069999999999999,
      "centerThicknessMm": 2.26,
      "opticalClearDiameterMm": 26.4,
      "requiredClearRadiusMm": 14.75,
      "mechanicalDiameterMm": null,
      "domain": "common-optical-only-physical-edge-unknown",
      "thickness": {
        "status": "sampled_valid",
        "center": 2.26,
        "edge": 5.330906337967086,
        "minimum": 2.26,
        "maximum": 5.330906337967086,
        "minimumAtMm": 0,
        "maximumAtMm": 13.2,
        "radiusMm": 13.2,
        "radialSpacingMm": 0.012890625,
        "samples": 1025,
        "progression": [
          {
            "r": 0,
            "value": 2.26
          },
          {
            "r": 0.20625,
            "value": 2.2606837360729672
          },
          {
            "r": 0.4125,
            "value": 2.262735110266444
          },
          {
            "r": 0.6187499999999999,
            "value": 2.266154620670315
          },
          {
            "r": 0.825,
            "value": 2.270943097988641
          },
          {
            "r": 1.03125,
            "value": 2.277101706372389
          },
          {
            "r": 1.2374999999999998,
            "value": 2.2846319445879693
          },
          {
            "r": 1.4437499999999999,
            "value": 2.293535647524291
          },
          {
            "r": 1.65,
            "value": 2.3038149880418857
          },
          {
            "r": 1.85625,
            "value": 2.3154724791683936
          },
          {
            "r": 2.0625,
            "value": 2.3285109766456245
          },
          {
            "r": 2.26875,
            "value": 2.3429336818341726
          },
          {
            "r": 2.4749999999999996,
            "value": 2.358744144982511
          },
          {
            "r": 2.68125,
            "value": 2.3759462688683652
          },
          {
            "r": 2.8874999999999997,
            "value": 2.394544312821104
          },
          {
            "r": 3.09375,
            "value": 2.4145428971348992
          },
          {
            "r": 3.3,
            "value": 2.4359470078833896
          },
          {
            "r": 3.5062499999999996,
            "value": 2.458762002147682
          },
          {
            "r": 3.7125,
            "value": 2.482993613670637
          },
          {
            "r": 3.9187499999999997,
            "value": 2.5086479589515758
          },
          {
            "r": 4.125,
            "value": 2.5357315437967776
          },
          {
            "r": 4.33125,
            "value": 2.5642512703424822
          },
          {
            "r": 4.5375,
            "value": 2.594214444568484
          },
          {
            "r": 4.7437499999999995,
            "value": 2.6256287843218944
          },
          {
            "r": 4.949999999999999,
            "value": 2.658502427872253
          },
          {
            "r": 5.15625,
            "value": 2.692843943020799
          },
          {
            "r": 5.3625,
            "value": 2.728662336788572
          },
          {
            "r": 5.56875,
            "value": 2.7659670657098614
          },
          {
            "r": 5.7749999999999995,
            "value": 2.8047680467596603
          },
          {
            "r": 5.981249999999999,
            "value": 2.8450756689458996
          },
          {
            "r": 6.1875,
            "value": 2.8869008055996725
          },
          {
            "r": 6.39375,
            "value": 2.930254827399177
          },
          {
            "r": 6.6,
            "value": 2.9751496161658433
          },
          {
            "r": 6.8062499999999995,
            "value": 3.02159757947409
          },
          {
            "r": 7.012499999999999,
            "value": 3.0696116661193367
          },
          {
            "r": 7.21875,
            "value": 3.1192053824923285
          },
          {
            "r": 7.425,
            "value": 3.1703928099116494
          },
          {
            "r": 7.63125,
            "value": 3.2231886229702185
          },
          {
            "r": 7.8374999999999995,
            "value": 3.2776081089560942
          },
          {
            "r": 8.04375,
            "value": 3.3336671884126154
          },
          {
            "r": 8.25,
            "value": 3.391382436908077
          },
          {
            "r": 8.456249999999999,
            "value": 3.450771108090879
          },
          {
            "r": 8.6625,
            "value": 3.511851158112176
          },
          {
            "r": 8.86875,
            "value": 3.574641271504813
          },
          {
            "r": 9.075,
            "value": 3.6391608886146893
          },
          {
            "r": 9.28125,
            "value": 3.7054302346887327
          },
          {
            "r": 9.487499999999999,
            "value": 3.773470350732477
          },
          {
            "r": 9.69375,
            "value": 3.843303126259924
          },
          {
            "r": 9.899999999999999,
            "value": 3.9149513340689417
          },
          {
            "r": 10.10625,
            "value": 3.988438667187176
          },
          {
            "r": 10.3125,
            "value": 4.063789778146291
          },
          {
            "r": 10.518749999999999,
            "value": 4.141030320756482
          },
          {
            "r": 10.725,
            "value": 4.220186994568925
          },
          {
            "r": 10.931249999999999,
            "value": 4.3012875922310645
          },
          {
            "r": 11.1375,
            "value": 4.3843610499587955
          },
          {
            "r": 11.34375,
            "value": 4.469437501370864
          },
          {
            "r": 11.549999999999999,
            "value": 4.556548334954324
          },
          {
            "r": 11.75625,
            "value": 4.6457262554561565
          },
          {
            "r": 11.962499999999999,
            "value": 4.737005349525308
          },
          {
            "r": 12.16875,
            "value": 4.830421155962014
          },
          {
            "r": 12.375,
            "value": 4.926010740967604
          },
          {
            "r": 12.581249999999999,
            "value": 5.023812778828831
          },
          {
            "r": 12.7875,
            "value": 5.123867638516324
          },
          {
            "r": 12.993749999999999,
            "value": 5.226217476728129
          },
          {
            "r": 13.2,
            "value": 5.330906337967086
          }
        ],
        "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
      },
      "minimumLocation": {
        "radiusMm": 0,
        "frontZMm": 4.81,
        "rearZMm": 7.069999999999999
      },
      "edgeThicknessMm": null,
      "minimumLocalThicknessMm": 2.26,
      "mechanical": null,
      "cementedFront": false,
      "cementedRear": false,
      "glass": null,
      "glassIdentity": null,
      "sectionSamples": [
        {
          "r": 0,
          "frontZMm": 4.81,
          "rearZMm": 7.069999999999999
        },
        {
          "r": 0.20625,
          "frontZMm": 4.810155975091952,
          "rearZMm": 7.070839711164919
        },
        {
          "r": 0.4125,
          "frontZMm": 4.810623901438246,
          "rearZMm": 7.0733590117046905
        },
        {
          "r": 0.6187499999999999,
          "frontZMm": 4.811403782250228,
          "rearZMm": 7.077558402920542
        },
        {
          "r": 0.825,
          "frontZMm": 4.8124956228802604,
          "rearZMm": 7.083438720868902
        },
        {
          "r": 1.03125,
          "frontZMm": 4.813899430821914,
          "rearZMm": 7.091001137194303
        },
        {
          "r": 1.2374999999999998,
          "frontZMm": 4.815615215710217,
          "rearZMm": 7.100247160298186
        },
        {
          "r": 1.4437499999999999,
          "frontZMm": 4.817642989321987,
          "rearZMm": 7.111178636846279
        },
        {
          "r": 1.65,
          "frontZMm": 4.819982765576242,
          "rearZMm": 7.123797753618128
        },
        {
          "r": 1.85625,
          "frontZMm": 4.822634560534667,
          "rearZMm": 7.138107039703061
        },
        {
          "r": 2.0625,
          "frontZMm": 4.825598392402176,
          "rearZMm": 7.1541093690478
        },
        {
          "r": 2.26875,
          "frontZMm": 4.828874281527529,
          "rearZMm": 7.171807963361702
        },
        {
          "r": 2.4749999999999996,
          "frontZMm": 4.8324622504040375,
          "rearZMm": 7.191206395386549
        },
        {
          "r": 2.68125,
          "frontZMm": 4.83636232367033,
          "rearZMm": 7.212308592538696
        },
        {
          "r": 2.8874999999999997,
          "frontZMm": 4.840574528111206,
          "rearZMm": 7.2351188409323095
        },
        {
          "r": 3.09375,
          "frontZMm": 4.845098892658548,
          "rearZMm": 7.259641789793447
        },
        {
          "r": 3.3,
          "frontZMm": 4.849935448392323,
          "rearZMm": 7.285882456275712
        },
        {
          "r": 3.5062499999999996,
          "frontZMm": 4.855084228541646,
          "rearZMm": 7.313846230689328
        },
        {
          "r": 3.7125,
          "frontZMm": 4.860545268485924,
          "rearZMm": 7.343538882156562
        },
        {
          "r": 3.9187499999999997,
          "frontZMm": 4.866318605756074,
          "rearZMm": 7.37496656470765
        },
        {
          "r": 4.125,
          "frontZMm": 4.872404280035811,
          "rearZMm": 7.4081358238325885
        },
        {
          "r": 4.33125,
          "frontZMm": 4.878802333163013,
          "rearZMm": 7.443053603505495
        },
        {
          "r": 4.5375,
          "frontZMm": 4.885512809131166,
          "rearZMm": 7.479727253699649
        },
        {
          "r": 4.7437499999999995,
          "frontZMm": 4.892535754090871,
          "rearZMm": 7.5181645384127656
        },
        {
          "r": 4.949999999999999,
          "frontZMm": 4.899871216351441,
          "rearZMm": 7.5583736442236935
        },
        {
          "r": 5.15625,
          "frontZMm": 4.907519246382558,
          "rearZMm": 7.600363189403357
        },
        {
          "r": 5.3625,
          "frontZMm": 4.9154798968160165,
          "rearZMm": 7.6441422336045886
        },
        {
          "r": 5.56875,
          "frontZMm": 4.923753222447538,
          "rearZMm": 7.6897202881574
        },
        {
          "r": 5.7749999999999995,
          "frontZMm": 4.932339280238658,
          "rearZMm": 7.737107326998318
        },
        {
          "r": 5.981249999999999,
          "frontZMm": 4.941238129318692,
          "rearZMm": 7.786313798264592
        },
        {
          "r": 6.1875,
          "frontZMm": 4.950449830986779,
          "rearZMm": 7.837350636586451
        },
        {
          "r": 6.39375,
          "frontZMm": 4.959974448713992,
          "rearZMm": 7.8902292761131685
        },
        {
          "r": 6.6,
          "frontZMm": 4.9698120481455375,
          "rearZMm": 7.94496166431138
        },
        {
          "r": 6.8062499999999995,
          "frontZMm": 4.979962697103019,
          "rearZMm": 8.00156027657711
        },
        {
          "r": 7.012499999999999,
          "frontZMm": 4.990426465586785,
          "rearZMm": 8.060038131706122
        },
        {
          "r": 7.21875,
          "frontZMm": 5.00120342577835,
          "rearZMm": 8.120408808270678
        },
        {
          "r": 7.425,
          "frontZMm": 5.012293652042888,
          "rearZMm": 8.182686461954537
        },
        {
          "r": 7.63125,
          "frontZMm": 5.0236972209318145,
          "rearZMm": 8.246885843902033
        },
        {
          "r": 7.8374999999999995,
          "frontZMm": 5.035414211185437,
          "rearZMm": 8.313022320141531
        },
        {
          "r": 8.04375,
          "frontZMm": 5.04744470373568,
          "rearZMm": 8.381111892148295
        },
        {
          "r": 8.25,
          "frontZMm": 5.059788781708897,
          "rearZMm": 8.451171218616974
        },
        {
          "r": 8.456249999999999,
          "frontZMm": 5.072446530428754,
          "rearZMm": 8.523217638519633
        },
        {
          "r": 8.6625,
          "frontZMm": 5.08541803741919,
          "rearZMm": 8.597269195531366
        },
        {
          "r": 8.86875,
          "frontZMm": 5.098703392407463,
          "rearZMm": 8.673344663912276
        },
        {
          "r": 9.075,
          "frontZMm": 5.112302687327266,
          "rearZMm": 8.751463575941955
        },
        {
          "r": 9.28125,
          "frontZMm": 5.126216016321925,
          "rearZMm": 8.831646251010657
        },
        {
          "r": 9.487499999999999,
          "frontZMm": 5.140443475747677,
          "rearZMm": 8.913913826480155
        },
        {
          "r": 9.69375,
          "frontZMm": 5.154985164177033,
          "rearZMm": 8.998288290436957
        },
        {
          "r": 9.899999999999999,
          "frontZMm": 5.169841182402202,
          "rearZMm": 9.084792516471143
        },
        {
          "r": 10.10625,
          "frontZMm": 5.185011633438617,
          "rearZMm": 9.173450300625793
        },
        {
          "r": 10.3125,
          "frontZMm": 5.20049662252853,
          "rearZMm": 9.264286400674822
        },
        {
          "r": 10.518749999999999,
          "frontZMm": 5.216296257144684,
          "rearZMm": 9.357326577901166
        },
        {
          "r": 10.725,
          "frontZMm": 5.232410646994074,
          "rearZMm": 9.452597641562999
        },
        {
          "r": 10.931249999999999,
          "frontZMm": 5.248839904021786,
          "rearZMm": 9.55012749625285
        },
        {
          "r": 11.1375,
          "frontZMm": 5.265584142414915,
          "rearZMm": 9.64994519237371
        },
        {
          "r": 11.34375,
          "frontZMm": 5.282643478606568,
          "rearZMm": 9.752080979977432
        },
        {
          "r": 11.549999999999999,
          "frontZMm": 5.3000180312799445,
          "rearZMm": 9.856566366234269
        },
        {
          "r": 11.75625,
          "frontZMm": 5.3177079213725085,
          "rearZMm": 9.963434176828665
        },
        {
          "r": 11.962499999999999,
          "frontZMm": 5.3357132720802305,
          "rearZMm": 10.072718621605539
        },
        {
          "r": 12.16875,
          "frontZMm": 5.354034208861922,
          "rearZMm": 10.184455364823936
        },
        {
          "r": 12.375,
          "frontZMm": 5.372670859443651,
          "rearZMm": 10.298681600411255
        },
        {
          "r": 12.581249999999999,
          "frontZMm": 5.391623353823241,
          "rearZMm": 10.415436132652072
        },
        {
          "r": 12.7875,
          "frontZMm": 5.410891824274851,
          "rearZMm": 10.534759462791175
        },
        {
          "r": 12.993749999999999,
          "frontZMm": 5.430476405353648,
          "rearZMm": 10.656693882081777
        },
        {
          "r": 13.2,
          "frontZMm": 5.450377233900554,
          "rearZMm": 10.78128357186764
        }
      ],
      "diameterThicknessRatio": null,
      "material": "air",
      "stopAdjacent": false
    },
    {
      "id": "gap:5-6",
      "frontSurface": 5,
      "rearSurface": 6,
      "frontVertexMm": 17.45,
      "rearVertexMm": 22.15,
      "centerThicknessMm": 4.7,
      "opticalClearDiameterMm": 19.15,
      "requiredClearRadiusMm": 9.75,
      "mechanicalDiameterMm": null,
      "domain": "common-optical-only-physical-edge-unknown",
      "thickness": {
        "status": "sampled_valid",
        "center": 4.699999999999999,
        "edge": 1.517470487770888,
        "minimum": 1.517470487770888,
        "maximum": 4.699999999999999,
        "minimumAtMm": 9.575,
        "maximumAtMm": 0,
        "radiusMm": 9.575,
        "radialSpacingMm": 0.0093505859375,
        "samples": 1025,
        "progression": [
          {
            "r": 0,
            "value": 4.699999999999999
          },
          {
            "r": 0.149609375,
            "value": 4.6993002983848
          },
          {
            "r": 0.29921875,
            "value": 4.697201009856286
          },
          {
            "r": 0.44882812499999997,
            "value": 4.6937015831245334
          },
          {
            "r": 0.5984375,
            "value": 4.688801098568317
          },
          {
            "r": 0.748046875,
            "value": 4.682498267025496
          },
          {
            "r": 0.8976562499999999,
            "value": 4.6747914280943546
          },
          {
            "r": 1.0472656249999999,
            "value": 4.665678547940665
          },
          {
            "r": 1.196875,
            "value": 4.655157216603697
          },
          {
            "r": 1.346484375,
            "value": 4.6432246447928085
          },
          {
            "r": 1.49609375,
            "value": 4.629877660164643
          },
          {
            "r": 1.6457031249999998,
            "value": 4.61511270306924
          },
          {
            "r": 1.7953124999999999,
            "value": 4.598925821751646
          },
          {
            "r": 1.944921875,
            "value": 4.5813126669937585
          },
          {
            "r": 2.0945312499999997,
            "value": 4.562268486179246
          },
          {
            "r": 2.244140625,
            "value": 4.541788116762331
          },
          {
            "r": 2.39375,
            "value": 4.51986597911914
          },
          {
            "r": 2.5433593749999996,
            "value": 4.496496068758007
          },
          {
            "r": 2.69296875,
            "value": 4.47167194786279
          },
          {
            "r": 2.8425781249999997,
            "value": 4.445386736140617
          },
          {
            "r": 2.9921875,
            "value": 4.417633100942812
          },
          {
            "r": 3.141796875,
            "value": 4.388403246624764
          },
          {
            "r": 3.2914062499999996,
            "value": 4.35768890310738
          },
          {
            "r": 3.441015625,
            "value": 4.3254813135993295
          },
          {
            "r": 3.5906249999999997,
            "value": 4.2917712214356625
          },
          {
            "r": 3.7402343749999996,
            "value": 4.256548855984356
          },
          {
            "r": 3.88984375,
            "value": 4.219803917568083
          },
          {
            "r": 4.039453125,
            "value": 4.18152556134379
          },
          {
            "r": 4.1890624999999995,
            "value": 4.141702380077609
          },
          {
            "r": 4.338671874999999,
            "value": 4.100322385747041
          },
          {
            "r": 4.48828125,
            "value": 4.057372989896331
          },
          {
            "r": 4.637890625,
            "value": 4.012840982664311
          },
          {
            "r": 4.7875,
            "value": 3.9667125103967273
          },
          {
            "r": 4.9371093749999995,
            "value": 3.9189730517471038
          },
          {
            "r": 5.086718749999999,
            "value": 3.869607392161474
          },
          {
            "r": 5.236328125,
            "value": 3.8185995966326285
          },
          {
            "r": 5.3859375,
            "value": 3.7659329805989685
          },
          {
            "r": 5.535546875,
            "value": 3.7115900788512817
          },
          {
            "r": 5.6851562499999995,
            "value": 3.655552612297845
          },
          {
            "r": 5.834765624999999,
            "value": 3.5978014524238633
          },
          {
            "r": 5.984375,
            "value": 3.5383165832653547
          },
          {
            "r": 6.133984375,
            "value": 3.4770770606998878
          },
          {
            "r": 6.28359375,
            "value": 3.4140609688368926
          },
          {
            "r": 6.4332031249999995,
            "value": 3.3492453732683067
          },
          {
            "r": 6.582812499999999,
            "value": 3.2826062709158026
          },
          {
            "r": 6.732421874999999,
            "value": 3.2141185361834257
          },
          {
            "r": 6.88203125,
            "value": 3.143755863093725
          },
          {
            "r": 7.031640625,
            "value": 3.071490703050957
          },
          {
            "r": 7.1812499999999995,
            "value": 2.9972941978361183
          },
          {
            "r": 7.330859374999999,
            "value": 2.9211361073948146
          },
          {
            "r": 7.480468749999999,
            "value": 2.8429847319295627
          },
          {
            "r": 7.630078125,
            "value": 2.762806827752203
          },
          {
            "r": 7.7796875,
            "value": 2.6805675162886935
          },
          {
            "r": 7.9292968749999995,
            "value": 2.596230185556469
          },
          {
            "r": 8.07890625,
            "value": 2.5097563833524754
          },
          {
            "r": 8.228515625,
            "value": 2.421105701296226
          },
          {
            "r": 8.378124999999999,
            "value": 2.330235648764941
          },
          {
            "r": 8.527734375,
            "value": 2.2371015156347145
          },
          {
            "r": 8.677343749999999,
            "value": 2.1416562226000235
          },
          {
            "r": 8.826953125,
            "value": 2.0438501576804855
          },
          {
            "r": 8.9765625,
            "value": 1.9436309973347972
          },
          {
            "r": 9.126171874999999,
            "value": 1.8409435103824565
          },
          {
            "r": 9.27578125,
            "value": 1.7357293426787286
          },
          {
            "r": 9.425390624999999,
            "value": 1.6279267801903958
          },
          {
            "r": 9.575,
            "value": 1.517470487770888
          }
        ],
        "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
      },
      "minimumLocation": {
        "radiusMm": 9.575,
        "frontZMm": 20.632529512229112,
        "rearZMm": 22.15
      },
      "edgeThicknessMm": null,
      "minimumLocalThicknessMm": 1.517470487770888,
      "mechanical": null,
      "cementedFront": false,
      "cementedRear": false,
      "glass": null,
      "glassIdentity": null,
      "sectionSamples": [
        {
          "r": 0,
          "frontZMm": 17.45,
          "rearZMm": 22.15
        },
        {
          "r": 0.149609375,
          "frontZMm": 17.4506997016152,
          "rearZMm": 22.15
        },
        {
          "r": 0.29921875,
          "frontZMm": 17.452798990143712,
          "rearZMm": 22.15
        },
        {
          "r": 0.44882812499999997,
          "frontZMm": 17.456298416875466,
          "rearZMm": 22.15
        },
        {
          "r": 0.5984375,
          "frontZMm": 17.461198901431683,
          "rearZMm": 22.15
        },
        {
          "r": 0.748046875,
          "frontZMm": 17.467501732974505,
          "rearZMm": 22.15
        },
        {
          "r": 0.8976562499999999,
          "frontZMm": 17.475208571905643,
          "rearZMm": 22.15
        },
        {
          "r": 1.0472656249999999,
          "frontZMm": 17.484321452059334,
          "rearZMm": 22.15
        },
        {
          "r": 1.196875,
          "frontZMm": 17.4948427833963,
          "rearZMm": 22.15
        },
        {
          "r": 1.346484375,
          "frontZMm": 17.50677535520719,
          "rearZMm": 22.15
        },
        {
          "r": 1.49609375,
          "frontZMm": 17.520122339835357,
          "rearZMm": 22.15
        },
        {
          "r": 1.6457031249999998,
          "frontZMm": 17.53488729693076,
          "rearZMm": 22.15
        },
        {
          "r": 1.7953124999999999,
          "frontZMm": 17.551074178248353,
          "rearZMm": 22.15
        },
        {
          "r": 1.944921875,
          "frontZMm": 17.568687333006242,
          "rearZMm": 22.15
        },
        {
          "r": 2.0945312499999997,
          "frontZMm": 17.587731513820753,
          "rearZMm": 22.15
        },
        {
          "r": 2.244140625,
          "frontZMm": 17.60821188323767,
          "rearZMm": 22.15
        },
        {
          "r": 2.39375,
          "frontZMm": 17.63013402088086,
          "rearZMm": 22.15
        },
        {
          "r": 2.5433593749999996,
          "frontZMm": 17.653503931241993,
          "rearZMm": 22.15
        },
        {
          "r": 2.69296875,
          "frontZMm": 17.67832805213721,
          "rearZMm": 22.15
        },
        {
          "r": 2.8425781249999997,
          "frontZMm": 17.704613263859382,
          "rearZMm": 22.15
        },
        {
          "r": 2.9921875,
          "frontZMm": 17.732366899057187,
          "rearZMm": 22.15
        },
        {
          "r": 3.141796875,
          "frontZMm": 17.761596753375233,
          "rearZMm": 22.15
        },
        {
          "r": 3.2914062499999996,
          "frontZMm": 17.792311096892618,
          "rearZMm": 22.15
        },
        {
          "r": 3.441015625,
          "frontZMm": 17.82451868640067,
          "rearZMm": 22.15
        },
        {
          "r": 3.5906249999999997,
          "frontZMm": 17.858228778564335,
          "rearZMm": 22.15
        },
        {
          "r": 3.7402343749999996,
          "frontZMm": 17.893451144015643,
          "rearZMm": 22.15
        },
        {
          "r": 3.88984375,
          "frontZMm": 17.930196082431916,
          "rearZMm": 22.15
        },
        {
          "r": 4.039453125,
          "frontZMm": 17.96847443865621,
          "rearZMm": 22.15
        },
        {
          "r": 4.1890624999999995,
          "frontZMm": 18.008297619922388,
          "rearZMm": 22.15
        },
        {
          "r": 4.338671874999999,
          "frontZMm": 18.049677614252957,
          "rearZMm": 22.15
        },
        {
          "r": 4.48828125,
          "frontZMm": 18.09262701010367,
          "rearZMm": 22.15
        },
        {
          "r": 4.637890625,
          "frontZMm": 18.137159017335687,
          "rearZMm": 22.15
        },
        {
          "r": 4.7875,
          "frontZMm": 18.18328748960327,
          "rearZMm": 22.15
        },
        {
          "r": 4.9371093749999995,
          "frontZMm": 18.231026948252893,
          "rearZMm": 22.15
        },
        {
          "r": 5.086718749999999,
          "frontZMm": 18.280392607838525,
          "rearZMm": 22.15
        },
        {
          "r": 5.236328125,
          "frontZMm": 18.33140040336737,
          "rearZMm": 22.15
        },
        {
          "r": 5.3859375,
          "frontZMm": 18.38406701940103,
          "rearZMm": 22.15
        },
        {
          "r": 5.535546875,
          "frontZMm": 18.43840992114872,
          "rearZMm": 22.15
        },
        {
          "r": 5.6851562499999995,
          "frontZMm": 18.494447387702152,
          "rearZMm": 22.15
        },
        {
          "r": 5.834765624999999,
          "frontZMm": 18.552198547576136,
          "rearZMm": 22.15
        },
        {
          "r": 5.984375,
          "frontZMm": 18.611683416734643,
          "rearZMm": 22.15
        },
        {
          "r": 6.133984375,
          "frontZMm": 18.67292293930011,
          "rearZMm": 22.15
        },
        {
          "r": 6.28359375,
          "frontZMm": 18.735939031163106,
          "rearZMm": 22.15
        },
        {
          "r": 6.4332031249999995,
          "frontZMm": 18.800754626731692,
          "rearZMm": 22.15
        },
        {
          "r": 6.582812499999999,
          "frontZMm": 18.867393729084196,
          "rearZMm": 22.15
        },
        {
          "r": 6.732421874999999,
          "frontZMm": 18.935881463816575,
          "rearZMm": 22.15
        },
        {
          "r": 6.88203125,
          "frontZMm": 19.006244136906275,
          "rearZMm": 22.15
        },
        {
          "r": 7.031640625,
          "frontZMm": 19.078509296949044,
          "rearZMm": 22.15
        },
        {
          "r": 7.1812499999999995,
          "frontZMm": 19.15270580216388,
          "rearZMm": 22.15
        },
        {
          "r": 7.330859374999999,
          "frontZMm": 19.228863892605183,
          "rearZMm": 22.15
        },
        {
          "r": 7.480468749999999,
          "frontZMm": 19.307015268070437,
          "rearZMm": 22.15
        },
        {
          "r": 7.630078125,
          "frontZMm": 19.387193172247795,
          "rearZMm": 22.15
        },
        {
          "r": 7.7796875,
          "frontZMm": 19.469432483711305,
          "rearZMm": 22.15
        },
        {
          "r": 7.9292968749999995,
          "frontZMm": 19.55376981444353,
          "rearZMm": 22.15
        },
        {
          "r": 8.07890625,
          "frontZMm": 19.640243616647524,
          "rearZMm": 22.15
        },
        {
          "r": 8.228515625,
          "frontZMm": 19.72889429870377,
          "rearZMm": 22.15
        },
        {
          "r": 8.378124999999999,
          "frontZMm": 19.819764351235058,
          "rearZMm": 22.15
        },
        {
          "r": 8.527734375,
          "frontZMm": 19.912898484365286,
          "rearZMm": 22.15
        },
        {
          "r": 8.677343749999999,
          "frontZMm": 20.008343777399975,
          "rearZMm": 22.15
        },
        {
          "r": 8.826953125,
          "frontZMm": 20.106149842319514,
          "rearZMm": 22.15
        },
        {
          "r": 8.9765625,
          "frontZMm": 20.206369002665202,
          "rearZMm": 22.15
        },
        {
          "r": 9.126171874999999,
          "frontZMm": 20.309056489617543,
          "rearZMm": 22.15
        },
        {
          "r": 9.27578125,
          "frontZMm": 20.41427065732127,
          "rearZMm": 22.15
        },
        {
          "r": 9.425390624999999,
          "frontZMm": 20.522073219809602,
          "rearZMm": 22.15
        },
        {
          "r": 9.575,
          "frontZMm": 20.632529512229112,
          "rearZMm": 22.15
        }
      ],
      "diameterThicknessRatio": null,
      "material": "air",
      "stopAdjacent": true
    },
    {
      "id": "gap:6-7",
      "frontSurface": 6,
      "rearSurface": 7,
      "frontVertexMm": 22.15,
      "rearVertexMm": 26.779999999999998,
      "centerThicknessMm": 4.63,
      "opticalClearDiameterMm": 18.7,
      "requiredClearRadiusMm": 9.575,
      "mechanicalDiameterMm": null,
      "domain": "common-optical-only-physical-edge-unknown",
      "thickness": {
        "status": "sampled_valid",
        "center": 4.629999999999999,
        "edge": 1.750520368603219,
        "minimum": 1.750520368603219,
        "maximum": 4.629999999999999,
        "minimumAtMm": 9.35,
        "maximumAtMm": 0,
        "radiusMm": 9.35,
        "radialSpacingMm": 0.009130859375,
        "samples": 1025,
        "progression": [
          {
            "r": 0,
            "value": 4.629999999999999
          },
          {
            "r": 0.14609375,
            "value": 4.629357888204073
          },
          {
            "r": 0.2921875,
            "value": 4.6274314039457884
          },
          {
            "r": 0.43828124999999996,
            "value": 4.624220100441018
          },
          {
            "r": 0.584375,
            "value": 4.619723232473653
          },
          {
            "r": 0.73046875,
            "value": 4.613939755530115
          },
          {
            "r": 0.8765624999999999,
            "value": 4.606868324584422
          },
          {
            "r": 1.02265625,
            "value": 4.598507292530449
          },
          {
            "r": 1.16875,
            "value": 4.588854708257141
          },
          {
            "r": 1.3148437499999999,
            "value": 4.577908314361409
          },
          {
            "r": 1.4609375,
            "value": 4.5656655444924255
          },
          {
            "r": 1.60703125,
            "value": 4.552123520319977
          },
          {
            "r": 1.7531249999999998,
            "value": 4.537279048118446
          },
          {
            "r": 1.89921875,
            "value": 4.521128614956897
          },
          {
            "r": 2.0453125,
            "value": 4.503668384484506
          },
          {
            "r": 2.19140625,
            "value": 4.484894192299411
          },
          {
            "r": 2.3375,
            "value": 4.4648015408876915
          },
          {
            "r": 2.48359375,
            "value": 4.443385594117874
          },
          {
            "r": 2.6296874999999997,
            "value": 4.4206411712749265
          },
          {
            "r": 2.77578125,
            "value": 4.396562740616119
          },
          {
            "r": 2.921875,
            "value": 4.371144412429558
          },
          {
            "r": 3.06796875,
            "value": 4.34437993157449
          },
          {
            "r": 3.2140625,
            "value": 4.316262669480512
          },
          {
            "r": 3.3601562499999997,
            "value": 4.286785615581042
          },
          {
            "r": 3.5062499999999996,
            "value": 4.255941368154076
          },
          {
            "r": 3.65234375,
            "value": 4.2237221245411725
          },
          {
            "r": 3.7984375,
            "value": 4.190119670712999
          },
          {
            "r": 3.94453125,
            "value": 4.155125370147282
          },
          {
            "r": 4.090625,
            "value": 4.118730151982028
          },
          {
            "r": 4.23671875,
            "value": 4.080924498403892
          },
          {
            "r": 4.3828125,
            "value": 4.04169843122817
          },
          {
            "r": 4.5289062499999995,
            "value": 4.001041497623316
          },
          {
            "r": 4.675,
            "value": 3.9589427549289304
          },
          {
            "r": 4.82109375,
            "value": 3.915390754511847
          },
          {
            "r": 4.9671875,
            "value": 3.8703735246003497
          },
          {
            "r": 5.11328125,
            "value": 3.8238785520313883
          },
          {
            "r": 5.2593749999999995,
            "value": 3.7758927628401366
          },
          {
            "r": 5.40546875,
            "value": 3.7264025016151017
          },
          {
            "r": 5.5515625,
            "value": 3.6753935095353967
          },
          {
            "r": 5.69765625,
            "value": 3.622850900999339
          },
          {
            "r": 5.84375,
            "value": 3.568759138745609
          },
          {
            "r": 5.9898437499999995,
            "value": 3.513102007359233
          },
          {
            "r": 6.1359375,
            "value": 3.455862585045022
          },
          {
            "r": 6.28203125,
            "value": 3.397023213540148
          },
          {
            "r": 6.428125,
            "value": 3.33656546602581
          },
          {
            "r": 6.57421875,
            "value": 3.2744701128846394
          },
          {
            "r": 6.7203124999999995,
            "value": 3.2107170851359434
          },
          {
            "r": 6.86640625,
            "value": 3.145285435364638
          },
          {
            "r": 7.012499999999999,
            "value": 3.0781532959417426
          },
          {
            "r": 7.15859375,
            "value": 3.009297834314143
          },
          {
            "r": 7.3046875,
            "value": 2.938695205119025
          },
          {
            "r": 7.4507812499999995,
            "value": 2.8663204988532875
          },
          {
            "r": 7.596875,
            "value": 2.792147686800284
          },
          {
            "r": 7.742968749999999,
            "value": 2.7161495618847624
          },
          {
            "r": 7.8890625,
            "value": 2.6382976750917173
          },
          {
            "r": 8.03515625,
            "value": 2.558562267045012
          },
          {
            "r": 8.18125,
            "value": 2.476912194297025
          },
          {
            "r": 8.327343749999999,
            "value": 2.393314849829853
          },
          {
            "r": 8.4734375,
            "value": 2.3077360772114446
          },
          {
            "r": 8.61953125,
            "value": 2.220140077785068
          },
          {
            "r": 8.765625,
            "value": 2.1304893101965483
          },
          {
            "r": 8.91171875,
            "value": 2.038744381479706
          },
          {
            "r": 9.057812499999999,
            "value": 1.9448639288241267
          },
          {
            "r": 9.20390625,
            "value": 1.8488044910393526
          },
          {
            "r": 9.35,
            "value": 1.750520368603219
          }
        ],
        "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
      },
      "minimumLocation": {
        "radiusMm": 9.35,
        "frontZMm": 22.15,
        "rearZMm": 23.900520368603217
      },
      "edgeThicknessMm": null,
      "minimumLocalThicknessMm": 1.750520368603219,
      "mechanical": null,
      "cementedFront": false,
      "cementedRear": false,
      "glass": null,
      "glassIdentity": null,
      "sectionSamples": [
        {
          "r": 0,
          "frontZMm": 22.15,
          "rearZMm": 26.779999999999998
        },
        {
          "r": 0.14609375,
          "frontZMm": 22.15,
          "rearZMm": 26.77935788820407
        },
        {
          "r": 0.2921875,
          "frontZMm": 22.15,
          "rearZMm": 26.777431403945787
        },
        {
          "r": 0.43828124999999996,
          "frontZMm": 22.15,
          "rearZMm": 26.774220100441017
        },
        {
          "r": 0.584375,
          "frontZMm": 22.15,
          "rearZMm": 26.769723232473652
        },
        {
          "r": 0.73046875,
          "frontZMm": 22.15,
          "rearZMm": 26.763939755530114
        },
        {
          "r": 0.8765624999999999,
          "frontZMm": 22.15,
          "rearZMm": 26.75686832458442
        },
        {
          "r": 1.02265625,
          "frontZMm": 22.15,
          "rearZMm": 26.748507292530448
        },
        {
          "r": 1.16875,
          "frontZMm": 22.15,
          "rearZMm": 26.73885470825714
        },
        {
          "r": 1.3148437499999999,
          "frontZMm": 22.15,
          "rearZMm": 26.727908314361407
        },
        {
          "r": 1.4609375,
          "frontZMm": 22.15,
          "rearZMm": 26.715665544492424
        },
        {
          "r": 1.60703125,
          "frontZMm": 22.15,
          "rearZMm": 26.702123520319976
        },
        {
          "r": 1.7531249999999998,
          "frontZMm": 22.15,
          "rearZMm": 26.687279048118445
        },
        {
          "r": 1.89921875,
          "frontZMm": 22.15,
          "rearZMm": 26.671128614956896
        },
        {
          "r": 2.0453125,
          "frontZMm": 22.15,
          "rearZMm": 26.653668384484504
        },
        {
          "r": 2.19140625,
          "frontZMm": 22.15,
          "rearZMm": 26.63489419229941
        },
        {
          "r": 2.3375,
          "frontZMm": 22.15,
          "rearZMm": 26.61480154088769
        },
        {
          "r": 2.48359375,
          "frontZMm": 22.15,
          "rearZMm": 26.593385594117873
        },
        {
          "r": 2.6296874999999997,
          "frontZMm": 22.15,
          "rearZMm": 26.570641171274925
        },
        {
          "r": 2.77578125,
          "frontZMm": 22.15,
          "rearZMm": 26.546562740616118
        },
        {
          "r": 2.921875,
          "frontZMm": 22.15,
          "rearZMm": 26.521144412429557
        },
        {
          "r": 3.06796875,
          "frontZMm": 22.15,
          "rearZMm": 26.49437993157449
        },
        {
          "r": 3.2140625,
          "frontZMm": 22.15,
          "rearZMm": 26.46626266948051
        },
        {
          "r": 3.3601562499999997,
          "frontZMm": 22.15,
          "rearZMm": 26.43678561558104
        },
        {
          "r": 3.5062499999999996,
          "frontZMm": 22.15,
          "rearZMm": 26.405941368154075
        },
        {
          "r": 3.65234375,
          "frontZMm": 22.15,
          "rearZMm": 26.37372212454117
        },
        {
          "r": 3.7984375,
          "frontZMm": 22.15,
          "rearZMm": 26.340119670712998
        },
        {
          "r": 3.94453125,
          "frontZMm": 22.15,
          "rearZMm": 26.30512537014728
        },
        {
          "r": 4.090625,
          "frontZMm": 22.15,
          "rearZMm": 26.268730151982027
        },
        {
          "r": 4.23671875,
          "frontZMm": 22.15,
          "rearZMm": 26.23092449840389
        },
        {
          "r": 4.3828125,
          "frontZMm": 22.15,
          "rearZMm": 26.19169843122817
        },
        {
          "r": 4.5289062499999995,
          "frontZMm": 22.15,
          "rearZMm": 26.151041497623314
        },
        {
          "r": 4.675,
          "frontZMm": 22.15,
          "rearZMm": 26.10894275492893
        },
        {
          "r": 4.82109375,
          "frontZMm": 22.15,
          "rearZMm": 26.065390754511846
        },
        {
          "r": 4.9671875,
          "frontZMm": 22.15,
          "rearZMm": 26.02037352460035
        },
        {
          "r": 5.11328125,
          "frontZMm": 22.15,
          "rearZMm": 25.973878552031387
        },
        {
          "r": 5.2593749999999995,
          "frontZMm": 22.15,
          "rearZMm": 25.925892762840135
        },
        {
          "r": 5.40546875,
          "frontZMm": 22.15,
          "rearZMm": 25.8764025016151
        },
        {
          "r": 5.5515625,
          "frontZMm": 22.15,
          "rearZMm": 25.825393509535395
        },
        {
          "r": 5.69765625,
          "frontZMm": 22.15,
          "rearZMm": 25.772850900999337
        },
        {
          "r": 5.84375,
          "frontZMm": 22.15,
          "rearZMm": 25.718759138745607
        },
        {
          "r": 5.9898437499999995,
          "frontZMm": 22.15,
          "rearZMm": 25.66310200735923
        },
        {
          "r": 6.1359375,
          "frontZMm": 22.15,
          "rearZMm": 25.60586258504502
        },
        {
          "r": 6.28203125,
          "frontZMm": 22.15,
          "rearZMm": 25.547023213540147
        },
        {
          "r": 6.428125,
          "frontZMm": 22.15,
          "rearZMm": 25.48656546602581
        },
        {
          "r": 6.57421875,
          "frontZMm": 22.15,
          "rearZMm": 25.424470112884638
        },
        {
          "r": 6.7203124999999995,
          "frontZMm": 22.15,
          "rearZMm": 25.360717085135942
        },
        {
          "r": 6.86640625,
          "frontZMm": 22.15,
          "rearZMm": 25.295285435364637
        },
        {
          "r": 7.012499999999999,
          "frontZMm": 22.15,
          "rearZMm": 25.22815329594174
        },
        {
          "r": 7.15859375,
          "frontZMm": 22.15,
          "rearZMm": 25.159297834314142
        },
        {
          "r": 7.3046875,
          "frontZMm": 22.15,
          "rearZMm": 25.088695205119024
        },
        {
          "r": 7.4507812499999995,
          "frontZMm": 22.15,
          "rearZMm": 25.016320498853286
        },
        {
          "r": 7.596875,
          "frontZMm": 22.15,
          "rearZMm": 24.942147686800283
        },
        {
          "r": 7.742968749999999,
          "frontZMm": 22.15,
          "rearZMm": 24.86614956188476
        },
        {
          "r": 7.8890625,
          "frontZMm": 22.15,
          "rearZMm": 24.788297675091716
        },
        {
          "r": 8.03515625,
          "frontZMm": 22.15,
          "rearZMm": 24.70856226704501
        },
        {
          "r": 8.18125,
          "frontZMm": 22.15,
          "rearZMm": 24.626912194297024
        },
        {
          "r": 8.327343749999999,
          "frontZMm": 22.15,
          "rearZMm": 24.54331484982985
        },
        {
          "r": 8.4734375,
          "frontZMm": 22.15,
          "rearZMm": 24.457736077211443
        },
        {
          "r": 8.61953125,
          "frontZMm": 22.15,
          "rearZMm": 24.370140077785067
        },
        {
          "r": 8.765625,
          "frontZMm": 22.15,
          "rearZMm": 24.280489310196547
        },
        {
          "r": 8.91171875,
          "frontZMm": 22.15,
          "rearZMm": 24.188744381479705
        },
        {
          "r": 9.057812499999999,
          "frontZMm": 22.15,
          "rearZMm": 24.094863928824125
        },
        {
          "r": 9.20390625,
          "frontZMm": 22.15,
          "rearZMm": 23.99880449103935
        },
        {
          "r": 9.35,
          "frontZMm": 22.15,
          "rearZMm": 23.900520368603217
        }
      ],
      "diameterThicknessRatio": null,
      "material": "air",
      "stopAdjacent": true
    },
    {
      "id": "gap:9-10",
      "frontSurface": 9,
      "rearSurface": 10,
      "frontVertexMm": 34.349999999999994,
      "rearVertexMm": 34.849999999999994,
      "centerThicknessMm": 0.5,
      "opticalClearDiameterMm": 21.2,
      "requiredClearRadiusMm": 12.35,
      "mechanicalDiameterMm": null,
      "domain": "common-optical-only-physical-edge-unknown",
      "thickness": {
        "status": "sampled_valid",
        "center": 0.5,
        "edge": 3.4862548356090395,
        "minimum": 0.5,
        "maximum": 3.4862548356090395,
        "minimumAtMm": 0,
        "maximumAtMm": 10.6,
        "radiusMm": 10.6,
        "radialSpacingMm": 0.0103515625,
        "samples": 1025,
        "progression": [
          {
            "r": 0,
            "value": 0.5
          },
          {
            "r": 0.165625,
            "value": 0.5006891682918562
          },
          {
            "r": 0.33125,
            "value": 0.5027567763689232
          },
          {
            "r": 0.49687499999999996,
            "value": 0.5062031339216861
          },
          {
            "r": 0.6625,
            "value": 0.5110287573877218
          },
          {
            "r": 0.828125,
            "value": 0.5172343703824815
          },
          {
            "r": 0.9937499999999999,
            "value": 0.5248209043034975
          },
          {
            "r": 1.159375,
            "value": 0.5337894991092875
          },
          {
            "r": 1.325,
            "value": 0.5441415042744177
          },
          {
            "r": 1.4906249999999999,
            "value": 0.5558784799226614
          },
          {
            "r": 1.65625,
            "value": 0.5690021981404029
          },
          {
            "r": 1.821875,
            "value": 0.5835146444729405
          },
          {
            "r": 1.9874999999999998,
            "value": 0.5994180196066571
          },
          {
            "r": 2.1531249999999997,
            "value": 0.6167147412403836
          },
          {
            "r": 2.31875,
            "value": 0.6354074461497327
          },
          {
            "r": 2.484375,
            "value": 0.6554989924485147
          },
          {
            "r": 2.65,
            "value": 0.6769924620519174
          },
          {
            "r": 2.815625,
            "value": 0.6998911633463387
          },
          {
            "r": 2.9812499999999997,
            "value": 0.7241986340714907
          },
          {
            "r": 3.146875,
            "value": 0.7499186444206932
          },
          {
            "r": 3.3125,
            "value": 0.7770552003657837
          },
          {
            "r": 3.478125,
            "value": 0.8056125472137274
          },
          {
            "r": 3.64375,
            "value": 0.8355951734024422
          },
          {
            "r": 3.8093749999999997,
            "value": 0.8670078145439843
          },
          {
            "r": 3.9749999999999996,
            "value": 0.8998554577238767
          },
          {
            "r": 4.140625,
            "value": 0.9341433460659627
          },
          {
            "r": 4.3062499999999995,
            "value": 0.9698769835729215
          },
          {
            "r": 4.471875,
            "value": 1.007062140253287
          },
          {
            "r": 4.6375,
            "value": 1.045704857546562
          },
          {
            "r": 4.803125,
            "value": 1.0858114540588504
          },
          {
            "r": 4.96875,
            "value": 1.1273885316224523
          },
          {
            "r": 5.1343749999999995,
            "value": 1.1704429816935036
          },
          {
            "r": 5.3,
            "value": 1.214981992103083
          },
          {
            "r": 5.465625,
            "value": 1.2610130541780142
          },
          {
            "r": 5.63125,
            "value": 1.3085439702489305
          },
          {
            "r": 5.796875,
            "value": 1.357582861564192
          },
          {
            "r": 5.9624999999999995,
            "value": 1.408138176629824
          },
          {
            "r": 6.128125,
            "value": 1.4602186999967146
          },
          {
            "r": 6.29375,
            "value": 1.5138335615182426
          },
          {
            "r": 6.459375,
            "value": 1.5689922461026478
          },
          {
            "r": 6.625,
            "value": 1.625704603986721
          },
          {
            "r": 6.7906249999999995,
            "value": 1.683980861558809
          },
          {
            "r": 6.95625,
            "value": 1.7438316327615442
          },
          {
            "r": 7.121875,
            "value": 1.8052679311066615
          },
          {
            "r": 7.2875,
            "value": 1.868301182336744
          },
          {
            "r": 7.453125,
            "value": 1.9329432377713098
          },
          {
            "r": 7.6187499999999995,
            "value": 1.9992063883774402
          },
          {
            "r": 7.784375,
            "value": 2.0671033796080756
          },
          {
            "r": 7.949999999999999,
            "value": 2.136647427054596
          },
          {
            "r": 8.115625,
            "value": 2.207852232963557
          },
          {
            "r": 8.28125,
            "value": 2.2807320036715804
          },
          {
            "r": 8.446875,
            "value": 2.355301468016571
          },
          {
            "r": 8.612499999999999,
            "value": 2.4315758967877867
          },
          {
            "r": 8.778125,
            "value": 2.5095711232826567
          },
          {
            "r": 8.94375,
            "value": 2.589303565043381
          },
          {
            "r": 9.109375,
            "value": 2.670790246852536
          },
          {
            "r": 9.275,
            "value": 2.7540488250733284
          },
          {
            "r": 9.440624999999999,
            "value": 2.8390976134273407
          },
          {
            "r": 9.60625,
            "value": 2.925955610310461
          },
          {
            "r": 9.771875,
            "value": 3.014642527756316
          },
          {
            "r": 9.9375,
            "value": 3.1051788221660876
          },
          {
            "r": 10.103125,
            "value": 3.1975857269337937
          },
          {
            "r": 10.268749999999999,
            "value": 3.291885287107999
          },
          {
            "r": 10.434375,
            "value": 3.388100396243281
          },
          {
            "r": 10.6,
            "value": 3.4862548356090395
          }
        ],
        "method": "Uniform radial grid plus golden refinement of all observed local extrema; not a between-grid interval certificate"
      },
      "minimumLocation": {
        "radiusMm": 0,
        "frontZMm": 34.349999999999994,
        "rearZMm": 34.849999999999994
      },
      "edgeThicknessMm": null,
      "minimumLocalThicknessMm": 0.5,
      "mechanical": null,
      "cementedFront": false,
      "cementedRear": false,
      "glass": null,
      "glassIdentity": null,
      "sectionSamples": [
        {
          "r": 0,
          "frontZMm": 34.349999999999994,
          "rearZMm": 34.849999999999994
        },
        {
          "r": 0.165625,
          "frontZMm": 34.349382439846785,
          "rearZMm": 34.85007160813864
        },
        {
          "r": 0.33125,
          "frontZMm": 34.34752965634628,
          "rearZMm": 34.85028643271521
        },
        {
          "r": 0.49687499999999996,
          "frontZMm": 34.34444134028989,
          "rearZMm": 34.85064447421158
        },
        {
          "r": 0.6625,
          "frontZMm": 34.34011697604316,
          "rearZMm": 34.85114573343088
        },
        {
          "r": 0.828125,
          "frontZMm": 34.33455584111506,
          "rearZMm": 34.851790211497544
        },
        {
          "r": 0.9937499999999999,
          "frontZMm": 34.32775700555376,
          "rearZMm": 34.85257790985725
        },
        {
          "r": 1.159375,
          "frontZMm": 34.31971933116771,
          "rearZMm": 34.853508830277
        },
        {
          "r": 1.325,
          "frontZMm": 34.310441470570666,
          "rearZMm": 34.85458297484509
        },
        {
          "r": 1.4906249999999999,
          "frontZMm": 34.29992186604851,
          "rearZMm": 34.85580034597117
        },
        {
          "r": 1.65625,
          "frontZMm": 34.28815874824586,
          "rearZMm": 34.857160946386266
        },
        {
          "r": 1.821875,
          "frontZMm": 34.27515013466985,
          "rearZMm": 34.85866477914279
        },
        {
          "r": 1.9874999999999998,
          "frontZMm": 34.26089382800794,
          "rearZMm": 34.8603118476146
        },
        {
          "r": 2.1531249999999997,
          "frontZMm": 34.24538741425661,
          "rearZMm": 34.862102155497
        },
        {
          "r": 2.31875,
          "frontZMm": 34.2286282606571,
          "rearZMm": 34.86403570680684
        },
        {
          "r": 2.484375,
          "frontZMm": 34.210613513433984,
          "rearZMm": 34.8661125058825
        },
        {
          "r": 2.65,
          "frontZMm": 34.191340095332066,
          "rearZMm": 34.86833255738399
        },
        {
          "r": 2.815625,
          "frontZMm": 34.17080470294662,
          "rearZMm": 34.870695866292955
        },
        {
          "r": 2.9812499999999997,
          "frontZMm": 34.149003803841275,
          "rearZMm": 34.87320243791277
        },
        {
          "r": 3.146875,
          "frontZMm": 34.12593363344788,
          "rearZMm": 34.875852277868574
        },
        {
          "r": 3.3125,
          "frontZMm": 34.10159019174157,
          "rearZMm": 34.87864539210736
        },
        {
          "r": 3.478125,
          "frontZMm": 34.07596923968428,
          "rearZMm": 34.881581786898
        },
        {
          "r": 3.64375,
          "frontZMm": 34.04906629542893,
          "rearZMm": 34.88466146883137
        },
        {
          "r": 3.8093749999999997,
          "frontZMm": 34.020876630276376,
          "rearZMm": 34.88788444482036
        },
        {
          "r": 3.9749999999999996,
          "frontZMm": 33.99139526437614,
          "rearZMm": 34.89125072210001
        },
        {
          "r": 4.140625,
          "frontZMm": 33.9606169621616,
          "rearZMm": 34.89476030822757
        },
        {
          "r": 4.3062499999999995,
          "frontZMm": 33.92853622750963,
          "rearZMm": 34.898413211082556
        },
        {
          "r": 4.471875,
          "frontZMm": 33.8951472986136,
          "rearZMm": 34.90220943886689
        },
        {
          "r": 4.6375,
          "frontZMm": 33.86044414255841,
          "rearZMm": 34.90614900010497
        },
        {
          "r": 4.803125,
          "frontZMm": 33.82442044958488,
          "rearZMm": 34.91023190364373
        },
        {
          "r": 4.96875,
          "frontZMm": 33.78706962703035,
          "rearZMm": 34.9144581586528
        },
        {
          "r": 5.1343749999999995,
          "frontZMm": 33.74838479293107,
          "rearZMm": 34.918827774624575
        },
        {
          "r": 5.3,
          "frontZMm": 33.70835876927124,
          "rearZMm": 34.92334076137433
        },
        {
          "r": 5.465625,
          "frontZMm": 33.66698407486229,
          "rearZMm": 34.92799712904031
        },
        {
          "r": 5.63125,
          "frontZMm": 33.62425291783495,
          "rearZMm": 34.932796888083885
        },
        {
          "r": 5.796875,
          "frontZMm": 33.58015718772544,
          "rearZMm": 34.93774004928963
        },
        {
          "r": 5.9624999999999995,
          "frontZMm": 33.53468844713565,
          "rearZMm": 34.94282662376548
        },
        {
          "r": 6.128125,
          "frontZMm": 33.48783792294608,
          "rearZMm": 34.948056622942794
        },
        {
          "r": 6.29375,
          "frontZMm": 33.43959649705834,
          "rearZMm": 34.95343005857658
        },
        {
          "r": 6.459375,
          "frontZMm": 33.38995469664288,
          "rearZMm": 34.95894694274553
        },
        {
          "r": 6.625,
          "frontZMm": 33.3389026838655,
          "rearZMm": 34.96460728785222
        },
        {
          "r": 6.7906249999999995,
          "frontZMm": 33.28643024506441,
          "rearZMm": 34.97041110662322
        },
        {
          "r": 6.95625,
          "frontZMm": 33.2325267793477,
          "rearZMm": 34.97635841210924
        },
        {
          "r": 7.121875,
          "frontZMm": 33.177181286578644,
          "rearZMm": 34.98244921768531
        },
        {
          "r": 7.2875,
          "frontZMm": 33.120382354714124,
          "rearZMm": 34.98868353705087
        },
        {
          "r": 7.453125,
          "frontZMm": 33.06211814645866,
          "rearZMm": 34.99506138422997
        },
        {
          "r": 7.6187499999999995,
          "frontZMm": 33.00237638519399,
          "rearZMm": 35.00158277357143
        },
        {
          "r": 7.784375,
          "frontZMm": 32.94114434014087,
          "rearZMm": 35.00824771974895
        },
        {
          "r": 7.949999999999999,
          "frontZMm": 32.87840881070676,
          "rearZMm": 35.01505623776136
        },
        {
          "r": 8.115625,
          "frontZMm": 32.81415610996915,
          "rearZMm": 35.02200834293271
        },
        {
          "r": 8.28125,
          "frontZMm": 32.74837204724089,
          "rearZMm": 35.02910405091247
        },
        {
          "r": 8.446875,
          "frontZMm": 32.68104190965918,
          "rearZMm": 35.03634337767575
        },
        {
          "r": 8.612499999999999,
          "frontZMm": 32.61215044273561,
          "rearZMm": 35.043726339523396
        },
        {
          "r": 8.778125,
          "frontZMm": 32.54168182979959,
          "rearZMm": 35.05125295308225
        },
        {
          "r": 8.94375,
          "frontZMm": 32.469619670261906,
          "rearZMm": 35.058923235305286
        },
        {
          "r": 9.109375,
          "frontZMm": 32.395946956619305,
          "rearZMm": 35.06673720347184
        },
        {
          "r": 9.275,
          "frontZMm": 32.32064605011445,
          "rearZMm": 35.074694875187774
        },
        {
          "r": 9.440624999999999,
          "frontZMm": 32.243698654958365,
          "rearZMm": 35.08279626838571
        },
        {
          "r": 9.60625,
          "frontZMm": 32.165085791014725,
          "rearZMm": 35.091041401325185
        },
        {
          "r": 9.771875,
          "frontZMm": 32.08478776483658,
          "rearZMm": 35.09943029259289
        },
        {
          "r": 9.9375,
          "frontZMm": 32.00278413893681,
          "rearZMm": 35.1079629611029
        },
        {
          "r": 10.103125,
          "frontZMm": 31.91905369916303,
          "rearZMm": 35.116639426096825
        },
        {
          "r": 10.268749999999999,
          "frontZMm": 31.83357442003609,
          "rearZMm": 35.12545970714409
        },
        {
          "r": 10.434375,
          "frontZMm": 31.746323427898837,
          "rearZMm": 35.13442382414212
        },
        {
          "r": 10.6,
          "frontZMm": 31.657276961707538,
          "rearZMm": 35.14353179731658
        }
      ],
      "diameterThicknessRatio": null,
      "material": "air",
      "stopAdjacent": false
    }
  ],
  "cemented": [
    {
      "surface": 4,
      "elements": [
        "element:3-4",
        "element:4-5"
      ],
      "status": "shared_sequential_interface",
      "geometry": "Single shared surface identity; no adhesive layer introduced",
      "mechanicalConsistency": "unknown",
      "thermalAdhesive": "unsupported"
    },
    {
      "surface": 8,
      "elements": [
        "element:7-8",
        "element:8-9"
      ],
      "status": "shared_sequential_interface",
      "geometry": "Single shared surface identity; no adhesive layer introduced",
      "mechanicalConsistency": "unknown",
      "thermalAdhesive": "unsupported"
    }
  ]
}

## Optical qualification

Separate fixed-target qualified optical evaluation required; this report is geometry/manufacturing only

## Mechanical envelope

{
  "coordinates": {
    "origin": "S1 optical front vertex",
    "sensorPlaneMm": 77.8694965132199,
    "flangePlaneMm": 33.8694965132199,
    "flangeDistanceMm": 44,
    "mechanicalFrontReferenceMm": null,
    "mechanicalRearReferenceMm": null,
    "toOpticalZ": "envelope axial coordinates + origin plane offset",
    "backFocalLengthMm": 38.07949651321991,
    "effectiveFocalLengthMm": 58.60022698590704,
    "rearOpticalProtrusionMm": 5.920503486780092,
    "backWorkingDistanceMm": null
  },
  "camera": {
    "status": "insufficient_data",
    "label": "camera",
    "rows": [],
    "reason": "No explicit camera envelope supplied; nominal flange distance is insufficient"
  },
  "housing": {
    "status": "insufficient_data",
    "label": "housing",
    "rows": [],
    "reason": "No explicit housing envelope supplied; nominal flange distance is insufficient"
  },
  "mount": {
    "status": "insufficient_data",
    "reason": "Mount throat/adapter drawing absent"
  },
  "iris": {
    "status": "insufficient_data",
    "reason": "Iris assembly geometry unknown"
  },
  "productionCompatibility": "unverified"
}

## Source and tolerance assumptions

{
  "camera": null,
  "elements": {},
  "focusPositions": [],
  "glassRequirements": {},
  "history": [],
  "housing": null,
  "iris": null,
  "limitations": [
    "Unknown physical diameters and camera envelopes cannot pass required checks.",
    "Coaxial radial numerical screening is not a complete CAD/manufacturing certificate.",
    "Bevel/seating models are annotations/envelopes and do not alter optical intersections."
  ],
  "mount": {
    "flangeMm": 44,
    "provenance": {
      "source": "User-specified nominal LPL flange distance; no official mount drawing inferred",
      "status": "user_assumption"
    },
    "type": "LPL"
  },
  "name": "Experimental Spherical Lens Manufacturing",
  "profileId": "57974eee642939b2bf617a862930f4614cb761b4d4178cbc388c90a5863143e6",
  "revision": 0,
  "rules": [
    {
      "id": "minCenter",
      "kind": "minCenter",
      "provenance": {
        "source": "Explicit example assumption; not IronGlass/supplier specification",
        "status": "demonstration"
      },
      "severity": "mandatory",
      "units": "mm",
      "value": 0.5
    },
    {
      "id": "minEdge",
      "kind": "minEdge",
      "provenance": {
        "source": "Explicit example assumption; not IronGlass/supplier specification",
        "status": "demonstration"
      },
      "severity": "mandatory",
      "units": "mm",
      "value": 0.3
    },
    {
      "id": "minLocal",
      "kind": "minLocal",
      "provenance": {
        "source": "Explicit example assumption; not IronGlass/supplier specification",
        "status": "demonstration"
      },
      "severity": "mandatory",
      "units": "mm",
      "value": 0.3
    },
    {
      "id": "minAirgap",
      "kind": "minAirgap",
      "provenance": {
        "source": "Explicit example assumption; not IronGlass/supplier specification",
        "status": "demonstration"
      },
      "severity": "mandatory",
      "units": "mm",
      "value": 0.1
    },
    {
      "id": "maxSag",
      "kind": "maxSag",
      "provenance": {
        "source": "Explicit example assumption; not IronGlass/supplier specification",
        "status": "demonstration"
      },
      "severity": "mandatory",
      "units": "mm",
      "value": 30
    }
  ],
  "schemaVersion": "1.0.0",
  "sources": [],
  "supplier": null,
  "supportedSurfaceTypes": [
    "spherical/plane",
    "conic",
    "even-polynomial"
  ],
  "surfaces": {},
  "tolerances": [],
  "verification": {
    "source": "Explicit example assumption; not IronGlass/supplier specification",
    "status": "demonstration"
  },
  "version": "manufacturing/1.0.0",
  "configurationHash": "a67c32bd62809e49b38a85dca133a7836c7cfaaa800ae930e74a61336bfd4fa2",
  "contentHash": "b207ad85e228489460df60eb9407fc638b8cc94a40bca7b37d48a109f5782027"
}

## Actual tolerance configuration, sources and budgets

{
  "allowProvisionalEngineering": true,
  "budgets": {
    "evaluations": 40,
    "rayAttempts": 5000000,
    "runtimeMs": 180000
  },
  "candidateWorkers": 2,
  "compensatorBounds": {},
  "compensators": [],
  "configurationHash": "965ddd9249c516246ba5af8e528ee2723d98157beb77608959ceae5d9a5e112d",
  "correlation": null,
  "correlationSemantics": "Independent errors except explicit deterministic biases",
  "count": 25,
  "fidelity": {
    "level": "fast",
    "normalization": {
      "method": "explicit",
      "scale": 1
    }
  },
  "groups": [],
  "manualConfigurationHash": "04b2791caf6df5a8d055fd44f9e676c7e837b741a0a7c7efc6c621efe002ef64",
  "method": "iid-pseudorandom",
  "name": "Explicit provisional tolerance study",
  "profileHash": "ac0d33f34ce2bb71514b330c1d25933d2b37bdc7f628ab5b4f52e3299908fcf4",
  "schemaVersion": "1.0.0",
  "seed": 42,
  "sourceHash": "f36b7ad34cd0ee4a9c79e83eee3884a90b1d07e327035cb776aff36f0c45b93b",
  "targetHash": "41d2ab30d8869331302e00348d51b866a836f0702d6ddc499e0a93228e1c72c8",
  "tolerances": [
    {
      "classification": "manufacturing",
      "correlationGroup": null,
      "distribution": {
        "max": 0.02,
        "min": -0.02,
        "type": "uniform"
      },
      "id": "front-radius",
      "parameter": "surface:1:radius",
      "provenance": {
        "source": "Explicit synthetic/demonstration assumption; not supplier specification",
        "status": "demonstration"
      },
      "supportStatus": "supported-coaxial-existing-representation",
      "units": "mm"
    },
    {
      "classification": "manufacturing",
      "correlationGroup": null,
      "distribution": {
        "max": 0.005,
        "min": -0.005,
        "type": "uniform"
      },
      "id": "first-center",
      "parameter": "surface:1:center-thickness",
      "provenance": {
        "source": "Explicit synthetic/demonstration assumption; not supplier specification",
        "status": "demonstration"
      },
      "supportStatus": "supported-coaxial-existing-representation",
      "units": "mm"
    }
  ],
  "version": "manufacturing/1.0.0"
}

## Conditional simulated tolerance results

{
  "conditionalYield": {
    "binomialWilson95": null,
    "conditions": "Conditional simulation under explicit distributions/model/profile/selected requirements; not measured factory yield. Unknown samples remain in the denominator.",
    "denominator": 25,
    "fullyResolvedPointEstimate": null,
    "knownFailing": 0,
    "lowerBound": 0.36,
    "passing": 9,
    "possibleUpperBound": 1,
    "unresolved": 16
  },
  "constraintViolationFrequency": 0,
  "counts": {
    "incomplete": 16,
    "invalid_geometry": 0,
    "known_fail": 0,
    "not_evaluated": 0,
    "qualified_pass": 9,
    "unresolved": 0,
    "unsupported": 0
  },
  "expectedSamples": 25,
  "incompleteFrequency": 0.64,
  "invalidGeometryFrequency": 0,
  "merit": {
    "count": 9,
    "max": 0.08776661198129165,
    "mean": 0.08329101398549597,
    "median": 0.08257945877834297,
    "min": 0.07938645159300044,
    "population": "Qualified complete feasible optical subset only; count is explicit, missing samples are not imputed",
    "quantiles": {
      "0.05": 0.0795713452102804,
      "0.25": 0.08085005680324402,
      "0.5": 0.08257945877834297,
      "0.75": 0.08585134616591732,
      "0.95": 0.08725509122736569
    },
    "stddev": 0.0030111154678585813
  },
  "metrics": {
    "bokeh.character.acceptance.proposalAcceptance": {
      "count": 25,
      "max": 0.317138671875,
      "mean": 0.3169189453125,
      "median": 0.31683349609375,
      "min": 0.31683349609375,
      "quantiles": {
        "0.05": 0.31683349609375,
        "0.25": 0.31683349609375,
        "0.5": 0.31683349609375,
        "0.75": 0.31695556640625,
        "0.95": 0.317138671875
      },
      "stddev": 0.00012458749098628636
    },
    "bokeh.character.anisotropy": {
      "count": 9,
      "max": -0.3633160752090911,
      "mean": -0.376996949184181,
      "median": -0.37460731500000194,
      "min": -0.3924736791199866,
      "quantiles": {
        "0.05": -0.39073508494515885,
        "0.25": -0.38597887805422293,
        "0.5": -0.37460731500000194,
        "0.75": -0.3684719573046886,
        "0.95": -0.3639528645987032
      },
      "stddev": 0.010502628147870686
    },
    "first_order.efl": {
      "count": 25,
      "max": 58.61673774643221,
      "mean": 58.60064977584598,
      "median": 58.60062768741311,
      "min": 58.58331245873187,
      "quantiles": {
        "0.05": 58.58684023056784,
        "0.25": 58.592837867525034,
        "0.5": 58.60062768741311,
        "0.75": 58.60781157208758,
        "0.95": 58.61555985893866
      },
      "stddev": 0.009918316202959814
    },
    "first_order.f_number.actual": {
      "count": 25,
      "max": 2.027487406228135,
      "mean": 2.02645613290176,
      "median": 2.026464730211585,
      "min": 2.025482374486292,
      "quantiles": {
        "0.05": 2.025501795998259,
        "0.25": 2.025983699265864,
        "0.5": 2.026464730211585,
        "0.75": 2.0268221176201298,
        "0.95": 2.0274226880233694
      },
      "stddev": 0.0006149169879039407
    }
  },
  "recordedSamples": 25
}

Not measured factory yield. All failed and missing sample slots remain in denominator.

## Remaining engineering work

Supplier-confirmed dimensions/capabilities/tolerances/coatings/material availability

Actual camera/mount/adapter axial and radial drawings

Defined iris hardware, barrel and focus mechanism

Independent prototype metrology and physical optical testing

This report is not a production drawing package or physical validation.