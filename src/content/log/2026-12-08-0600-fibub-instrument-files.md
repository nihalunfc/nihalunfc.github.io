---
time: 2026-12-08T06:00:00-05:00
title: fibub opens patch-clamp recordings and deconvolves 3D microscope stacks
project: fibub tools
status: done
link: https://fibub.com/science/patch-clamp-analyser/
repo: https://github.com/nihalunfc/fibub
commit: https://github.com/nihalunfc/fibub/pull/368
tags: [fibub, Research, Biology, Imaging]
---
The patch clamp analyser now reads Axon ABF2 and ABF1 files, ATF and HEKA text exports in the browser, with channel scaling and the protocol's epoch table, so the whole analysis runs from the file an amplifier wrote. Image deconvolution works on 3D z-stacks with Richardson-Lucy, Wiener and Tikhonov on a 3D FFT, Gaussian, Born-Wolf and measured point spread functions, orthogonal views and TIFF stack export. Cell tracking works in 3D, measures intensity in other channels along each track and reports cell divisions with their parent and daughters. Nothing is uploaded; every file is parsed on the device.
