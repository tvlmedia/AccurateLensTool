# Generic sensor reflection

Build **20261216-spectral11** · API **spectral-flare/1.0.0** · 16 December 2026.

Optional **explicit** scalar specular-power reflectivity, constant or wavelength table, with provenance. Disabled by default. A primary ray reaching the actual sensor rectangle deposits (1-Rsensor) and can reflect toward an optical interface, then return to the sensor. Outside that rectangle it escapes rather than reflecting from an infinite virtual camera.

Sensor-incident map energy is before sensor absorption; sensorAbsorbed is the exclusive terminal deposit. Sensor-lens return power is not counted twice as absorbed incident energy. Further/higher-order sensor reflections are untraced, not absorption.

Synthetic plate case .96²·.1·.04 passes. A Helios sensor11 experiment uses R=.1 as a generic hypothesis only: [helios-sensor.json](phase11/helios-sensor.json). No ALEXA/other camera R value, cover-glass geometry, angular sensor reflectance or coherent sensor layer behavior is supplied. Those remain unsupported until explicit validated data and geometry exist.
