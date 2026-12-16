# Supported image decoding and linear pipeline

Phase13 · build `20261216-physical13` · headless API `physical-optical-dna/1.0.0` · schema `1.0.0`.

Quantitative native subset:

| Format | Implemented decoding | Explicit exclusions |
|---|---|---|
| PNG | noninterlaced8/16bit gray/RGB, optional alpha; CRC, filters0–4, bounded deflate | palette/low-bit-depth/interlaced/tRNS variants; APNG interpretation |
| TIFF | classic endian-aware uncompressed strips, chunky orientation1, black-is-zero gray/RGB8/16unsigned or32float | compressed/tiled/BigTIFF, CFA RAW, other photometric/orientation modes |
| OpenEXR | single-part, non-tiled uncompressed scanline HALF/FLOAT, nonsubsampled R/G/B/A/Y | ZIP/PIZ/DWA/compressed/tiled/deep/multipart/UINT/other channel layouts |
| JPEG | browser visual preview only | quantitative JPEG extraction; headless native JPEG decoder |
| RAW | external documented conversion | native DNG/ARRIRAW/SonyRAW/X-OCN decoding |

Container format never proves scene linearity. Import requires explicit transfer (linear/sRGB/declared gamma/unknown), primaries, processing history and provenance. Known gamma/sRGB decoding is explicit; unknown/local tone-mapped, sharpened, denoised or LUT-processed histories stay unqualified for quantitative measurements. Linear luminance uses declared Rec709 primaries only; other gamuts can be inspected channel by channel or converted externally with a documented transform. No automatic white balance or arbitrary color reconstruction.

Pipeline: preserve original owned pixels/hash; decode explicit transfer; subtract black in corresponding decoded-linear units; optional identified dark frame and independent sensor-flat correction; explicit positive exposure scale; explicit constant background. Negative residual pixels remain in the linear buffer; nonnegative weighting for response descriptors is declared and its noise bias is guarded. Original data are not altered. Alpha/nonopaque pixels are masked rather than silently filled.

Only independent sensor flats can correct measurements. A lens-vignetting flat is rejected as a sensor correction. Dark/flat identities and dimensions must match. Source uniformity and lens illumination remain separate. Saturation is detected from original decoded samples before normalization. Individual channels and explicit ROIs are supported.

Bounds:32Mpixel image ceiling and64MFloat32-sample ceiling (256MB decoded buffer),512MB input-file ceiling. Actual supported allocation is the smaller limit. Linear processing yields in65536-pixel chunks and supports cancellation. Detection is bounded to8Mpixel; bokeh descriptors to1Mpixel per isolated ROI,64regions per service batch. Large original images are not embedded repeatedly in profiles or transferred to the DOM; only a bounded thumbnail is transferred.

Codecs follow [PNG specification](https://www.libpng.org/pub/png/spec/iso/index-object.html) and [OpenEXR scanline layout](https://openexr.com/en/latest/OpenEXRFileLayout.html). These are restricted decoders, not claims of complete format coverage.

External RAW workflow: preserve original RAW hashes and conversion log. Use the vendor-supported [ARRI Reference Tool](https://www.arri.com/en/software/postproduction-software/arri-reference-tool) or [Sony RAW Viewer workflow](https://pro.sony/en_CV/insight/cinematography-tips/x-ocn-workflow-guide). Export explicit scene-linear data without looks/sharpening/denoising/lens correction, record debayer/color transform/exposure/crop, then losslessly repack to this decoder's supported uncompressed scanline EXR or TIFF subset if necessary. Repacking must preserve numerical pixels; compressed EXR support is not implied. Validate encoding/linearity before quantitative use.

Processing rechecks the original Float32 pixel SHA256 before extraction; edited buffers must be imported as a new image. Mixed TIFF sample formats and ambiguous gray/RGB/alpha channel layouts are rejected. Headless execution was tested on Node24 with standard WebCrypto/Blob/DecompressionStream APIs. JPEG preview disables quantitative controls until a supported quantitative image is selected.
