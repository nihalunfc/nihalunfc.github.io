---
time: 2026-12-08T07:00:00-05:00
title: fibub opens Zeiss, Nikon and Leica microscope files in the browser
project: fibub tools
status: done
link: https://fibub.com/science/stack-projection/
repo: https://github.com/nihalunfc/fibub
commit: https://github.com/nihalunfc/fibub/pull/375
tags: [fibub, Research, Imaging]
---
All eight fibub imaging tools now read the files microscopes actually write: BigTIFF, compressed and tiled TIFF, OME-TIFF with its metadata, Zeiss CZI including mosaics and pyramids, Nikon ND2 and Leica LIF. Pixel size, z spacing, time step, channel names and the channel, slice and time layout come from the file, and each reader explains in plain words what it loaded or left out. Every format is parsed on the device with no upload and no vendor software.
