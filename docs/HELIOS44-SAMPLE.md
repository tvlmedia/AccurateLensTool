# Helios 44-2 research reference sample

The sample embeds `data/helios44-original.zmx`, unchanged from the research input `Helios-44_59mm_F2.zmx`. The same input is archived as `research/helios-stock-rebuild/reference-user.zmx` and used by `scripts/helios-original-group-play.cjs` from the original Downloads file.

The imported title is `HELIOS-44 59mm f2 GOI ST01FB06 - approximate model glasses`. Its calculated focal length is approximately 58.6 mm. This is the original reference **model** used in the studies; its fictitious nd/Vd glasses are approximate. It is not a measured physical specimen or one of the later modified, rescaled or refocused variants.

The sample contains the original prescription, wavelengths, physical openings and model glasses. Selecting it does not require external glass catalogues.

The last loaded/edited prescription, filename, sample identity and zoom configuration are stored in browser localStorage under `accuratelens-last-lens-v1`. Reload restores this snapshot. Raw source images, render buffers and undo history are not saved. If the stored snapshot is corrupt or unusable, startup falls back to the default sample. Selecting a sample always loads its original unmodified prescription.
