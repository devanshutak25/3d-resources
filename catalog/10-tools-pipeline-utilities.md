[← AI &amp; Machine Learning for CG](09-ai-ml-for-cg.md) · [All sections](../README.md#tools-pipeline--utilities) · [Learning, Community &amp; Industry →](11-learning-community-industry.md)

<sub>Generated file. To change an entry, edit the YAML in [data/10-tools-pipeline/](../data/10-tools-pipeline/).</sub>

## Tools, Pipeline &amp; Utilities

Viewers, converters, USD, plugin marketplaces, pipeline standards, and miscellaneous CG utilities.

### USD (Universal Scene Description)

OpenUSD resources, specifications, and guides.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [Gatling](https://github.com/pablode/gatling) | Vulkan GPU path tracer exposed as an OpenUSD Hydra render delegate, supporting MaterialX, MDL, UsdPreviewSurface and OpenPBR, with a headless USD renderer.<br><small class="see-also">See also: <a href="12-software-reference.md#render-engines">Software Reference → Render Engines</a></small> | Free (GPL-3.0) | Open source | Hydra · MaterialX |  |
| [Typhoon (OpenUSD reference renderer)](https://github.com/NVIDIA-Omniverse/OpenUSD/tree/typhoon/main) | NVIDIA's proposed OpenUSD reference path tracer, built on the hdEmbree Hydra delegate, giving a spec-faithful baseline for validating USD lighting and materials.<br><small class="see-also">See also: <a href="12-software-reference.md#render-engines">Software Reference → Render Engines</a></small> | Free | Open source | Hydra · Reference |  |

**Related:**
- [Adobe USD Fileformat Plugins](https://github.com/adobe/USD-Fileformat-plugins). USD plugins that read and write FBX, glTF, OBJ, PLY, STL, SPZ and SBSAR.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#conversion-tools">Tools, Pipeline & Utilities → Conversion Tools</a></small>
- [AL USD Maya](https://github.com/AnimalLogic/AL_USDMaya). Animal Logic's Maya plugin for round-tripping USD scene data into Maya.
- [Animal Logic's USD Docker](https://github.com/AnimalLogic/docker-usd). Docker build scripts that fetch and compile Pixar USD and its open-source dependencies.
- [Apple USD Tools](https://developer.apple.com/reality-composer-pro/). Usdz_converter, Reality Composer.
- [Golaem for USD](https://github.com/Autodesk/GolaemForUSD). USD file format plugin and Hydra generative procedural that load Golaem crowd caches via dynamic payloads, keeping shading variation without baked geometry.
- [LightUSD](https://github.com/lighttransport/LightUSD). Light C++17 library for reading and writing USD and USDZ without Pixar USD. Formerly TinyUSDZ.
- [Luma USD](https://github.com/LumaPictures/luma_usd). USD plugins and schemas from Luma Pictures.
- [NVIDIA USD Resources](https://developer.nvidia.com/openusd). Omniverse, tutorials, tools.
- [OpenUSD](https://openusd.org/). Official Pixar USD site. Specification, tools, resources.
- [USD Cookbook (Colin Kennedy)](https://github.com/ColinKennedy/USD-Cookbook). Code recipes and examples.
- [USD Manager](https://www.usdmanager.org/). Lightweight app for browsing, managing, and editing USD files.
- [USD Noodle](https://github.com/chris-gardner/usd-noodle). Node-graph viewer showing the dependencies of a USD file.
- [USD Qtpy](https://github.com/BigRoy/usd-qtpy). Python Qt components for building custom USD tools.
- [USD Shell Extension for Windows](https://github.com/Activision/USDShellExtension). Windows File Explorer extension adding USD thumbnails, side previews, and deep-metadata search.
- [USD Survival Guide](https://lucascheller.github.io/VFX-UsdSurvivalGuide/). Practical USD guide for VFX artists.
- [USD URI Resolver](https://github.com/LumaPictures/usd-uri-resolver). URI-based asset resolver for USD, with custom plugin support.
- [USD Web View](https://github.com/usd-wg/usd-wg-webview). ASWF USD Working Group browser viewer that parses USD/USDZ in WASM and renders with Three.js: variants, payloads, MaterialX, USDLux lights, skinning and Gaussian splats.<br><small class="see-also">See also: <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers & File Utilities</a></small>
- [USD Working Group (ASWF)](https://lf-aswf.atlassian.net/wiki/spaces/WGUSD). Alliance for Open Media USD resources.
- [UsdQt](https://github.com/LumaPictures/usd-qt). Qt components for building custom USD tools.
- [usdtweak](https://github.com/cpichard/usdtweak). Standalone editor for inspecting and editing USD layers and stages.

### Scene &amp; Pipeline Tools

Production pipelines, render management, look dev.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [CGAL](https://www.cgal.org/) | A software project that provides easy access to efficient and reliable geometric algorithms in the form of a C++ library.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source | Geometry Lib · Open Source | Computational geometry algorithms |
| [CGRU](https://cgru.info/) | CG tools pack that includes AFANASY, a free open-source render farm manager.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source | Render Farm · Open Source | Open-source render farm |
| [Coalition](https://coalition.readthedocs.io/en/latest/) | Render-farm manager from Mercenaries Engineering (makers of Guerilla Render).<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source | Render Farm · Guerilla-adjacent | Small-studio render farm |
| [Flamenco (Blender render farm)](https://flamenco.blender.org/) | Blender Foundation's free render-farm manager.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source | Render Farm · Blender | Blender render farm |
| [ftrack](https://www.ftrack.com/en/) | Production tracking and review software for managing tasks, schedules and media in VFX and animation studios.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> | <span title="Pricing checked 2026-12-13">Review $15/mo, Studio $30/mo per user</span> | Paid | Production Tracking · Pro | Production tracking |
| [Gaffer (GafferHQ compositing)](https://github.com/GafferHQ/gaffer) | Gaffer is a great toolbox, it's a VFX application that enables look developers, lighters, and compositors to easily build, tweak, iterate, and render scenes.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source | Look Dev · Open Source | Look dev / lighting / compositing |
| [Godot Game Tools](https://viniguerrero.itch.io/godot-game-tools) | Blender addon that eases Mixamo animation import into Godot.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Free |  | Mixamo-to-Godot animation import |
| [Kiosk Library](https://kiosk-library.com/) | Visual asset library that indexes texture, model and HDRI folders and exports assets with renderer-ready materials to Houdini, Blender, Maya, Cinema 4D and Unreal.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> | Free; Pro $56.20; Studio $147.95 (3 seats) | Free tier | Asset Manager |  |
| [Kitsu (CGWire)](https://www.cg-wire.com/kitsu) | Open-source production tracker from CGWire for managing animation and VFX tasks, assets and reviews.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source | Open Source · Tracking | Open-source production tracking |
| [Medieval Fantasy City Generator](https://watabou.itch.io/medieval-fantasy-city-generator) | Browser tool that generates random medieval city map layouts.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Free |  | Procedural city map reference |
| [Open3D](https://www.open3d.org/) | Modern library for 3D data processing. Point clouds, meshes, voxels, reconstruction.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source | 3D Data Processing · Open Source | 3D data processing (Python/C++) |
| [OpenCue](https://docs.opencue.io/) | Open-source render farm management system, an Academy Software Foundation project.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a>, <a href="10-tools-pipeline-utilities.md#pipeline-standards">Tools, Pipeline & Utilities → Pipeline Standards</a></small> |  | Open source | Render Farm · Open Source | Render farm management |
| [OpenTimelineIO (site)](http://opentimeline.io) | Open-source API and file format from Pixar for exchanging editorial timelines between video and audio tools.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source | Editorial · Open Source | Editorial timeline interchange |
| [Pandora](https://prism-pipeline.com/pandora/) | Open-Source Renderfarm-Manager.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source | Render Farm · Open Source | Indie render farm management |
| [Polydex](https://www.poliigon.com/polydex) | Poliigon's desktop asset browser that scans local folders, groups PBR maps, models and HDRIs into single assets and imports them into Blender with materials built. | <span title="Pricing checked 2026-12-13">Core free; Pro INR 205/mo paid yearly or INR 410/mo (India price), 30-day trial, included with Poliigon Unlimited</span> | Free tier | Asset Browser · Freemium | Browsing downloaded assets from any source |
| [Prism Pipeline](https://prism-pipeline.com/) | Animation and VFX pipeline.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> | Price not recorded | Free tier | Pipeline · Free Core | Indie/small studio pipeline |
| [TerraForge3D](https://jaysmito101.github.io/TerraForge3D/) | A procedural terrain generation and procedural modeling toolkit.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> |  | Open source |  |  |
| [Tik Manager](https://tik-manager.com) | Artist-friendly asset and pipeline manager.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> | <span title="Pricing checked 2026-12-13">Free (GPL-3.0); optional paid commercial license</span> | Open source | Pipeline · Open Source | Asset/pipeline management for small teams |

**Related:**
- [BlenderProc](https://github.com/DLR-RM/BlenderProc). A procedural Blender pipeline for photorealistic training image generation.
- [CGCmake](https://github.com/chadmv/cgcmake). CMake modules for CG apps.
- [Cortex](https://github.com/ImageEngine/cortex). Libraries for VFX software development.
- [Cross3D](https://github.com/blurstudio/cross3d). Scene and node management abstraction.
- [Dailies](https://github.com/vfxpaco85/vfxdailies). Wraps ffmpeg, Nuke, or RV to process video files and image sequences. Integrates with Shotgun, Ftrack, Kitsu.
- [dwencode](https://github.com/DreamWall-Animation/dwencode). Python wrapper around FFmpeg that encodes image sequences to movies with overlay text, from DreamWall Animation.
- [Easy3D](https://github.com/LiangliangNan/Easy3D). A lightweight, easy-to-use, and efficient C++ library for processing and rendering 3D data.
- [Example of Python scripts for 3D Studio Max, Maya and Blender](https://github.com/p4vv37/3D_Software_and_Python/). Sample Python scripts for 3ds Max, Maya, and Blender automation.
- [Field3D](https://github.com/imageworks/Field3D). Open-source library for storing voxel data. No longer maintained.
- [MayaCharm](https://github.com/cmcpasserby/MayaCharm). Run and edit Maya scripts directly from PyCharm.
- [MayaReCharm](https://github.com/mathbou/MayaReCharm). PyCharm plugin that sends code to Maya and attaches the debugger to a running Maya instance. Continues the original MayaCharm.
- [MayaSublime](https://github.com/justinfx/MayaSublime). Run and edit Maya scripts directly from SublimeText.
- [Media Plane](https://www.gizmify.ca/mediaplane) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Maya plugin that plays and scrubs video reference on an in-scene plane and adds a nonlinear editor for cutting reference sequences or animatics.
- [mGui](https://github.com/theodox/mGui). Portable pure-python GUI library for Maya.
- [minq](https://github.com/theodox/minq). Maya query language for speeding up common scene operations.
- [nuke.vim](https://github.com/heavyimage/nuke.vim). Run and edit Nuke scripts directly from vim.
- [OD CopyPasteExternal](https://github.com/heimlich1024/OD_CopyPasteExternal). Scripts that copy and paste geometry between 3D apps such as Blender, Maya, Modo and Houdini.
- [Pipeline Developer Forum](https://pipedev.org). Forum for pipeline TDs and studio tool developers.
- [Plumber Manager](https://github.com/hasielhassan/PlumberManager). Web-based node editor for planning and documenting CG pipeline data flows and DCC connections.
- [Prisma](https://github.com/patriciogonzalezvivo/prisma) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. Computational photography pipeline tool that performs multiple inferences (masks, depth, motionvectors) from any image or video.
- [Py3dsMax](https://github.com/blurstudio/Py3dsMax). Blur Studio library that exposes the 3ds Max SDK to Python for scripting and pipeline tools.
- [PyMEL](https://github.com/LumaPictures/pymel). Python in Maya Done Right.
- [Ramses](https://github.com/RxLaboratory/Ramses). Asset Management System for motion picture production (by Rainbox Laboratory).
- [Stalker](https://github.com/eoyilmaz/stalker). Open Source Production Asset Management (ProdAM) Library designed specifically for Animation and VFX Studios.
- [VEX](https://github.com/teared/VEX). Houdini add-on for Sublime Text.

### Gaussian Splatting &amp; NeRF

Neural and splatting reconstruction.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [360 Gaussian Pro](https://www.360gaussianpro.com/) | Windows app that turns Insta360, DJI Osmo 360 and flat footage into Postshot and 3DGS-ready reconstructions, with masking and no command line; free 14-frame trial.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | €149 perpetual; €89/yr | Paid | 360 Video |  |
| [CHCNAV CoViewer](https://geospatial.chcnav.com/products/chcnav-coviewer) | Free Windows desktop viewer for 3D Gaussian Splatting models in PLY, 3D Tiles and CHCNAV HSC formats, built for review and offline presentation.<br><small class="see-also">See also: <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers & File Utilities</a></small> | Free | Free | 3DGS Viewer |  |
| [CorbeauSplat](https://github.com/freddewitt/CorbeauSplat) | Apple Silicon macOS app that automates the splat pipeline from video or photos through alignment, training and viewing in one GUI.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | Free (MIT) | Open source | macOS |  |
| [LuluSplat](https://liquiduslabs.com/lulusplat/) | On-device app that turns photos, video, 360 clips and lidar scans into Gaussian splats on Mac (Metal), Windows and Linux (Vulkan); no account or uploads.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | Free (direct download); paid via app stores | Free | On-Device |  |
| [OOOSplat](https://github.com/ooolabdev/ooosplat) | Local desktop app that turns regular or 360 video and image sequences into Gaussian splats via bundled COLMAP and Brush, with crop, delete and export to PLY, SPZ, SOG or MP4. | Free | Open source | 3DGS · Video to Splat |  |
| [Scantic](https://scantic.app/) | iPhone app that trains Gaussian splats on device. | Free, €29.99/yr full export | Free tier | Freemium · iPhone | On-device splat capture |
| [Spirula Studio](https://github.com/harry7557558/spirula-studio) | Single-binary 3D Gaussian Splatting trainer that goes from photos or video to splats and textured meshes, with built-in SfM and 360 camera support on any Vulkan GPU.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | Free (GPL-3.0) | Open source | Vulkan · Open Source |  |
| [Volinga](https://volinga.ai/) | Splat processing suite and Unreal plugin for virtual production, with 4D splat support. | Plugin about €120/yr | Paid | Paid · Unreal Engine | Splats for virtual production |

**Related:**
- [360 Gaussian Splatting](https://github.com/inuex35/360-gaussian-splatting) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. Generate gaussian splatting directly from 360 images.
- [3D Gaussian Splatting (Computerphile)](https://www.youtube.com/watch?v=VkIJbpdTujE). Computerphile video that explains how 3D Gaussian splatting works.
- [3D Gaussian Splatting (INRIA reference impl)](https://github.com/graphdeco-inria/gaussian-splatting) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. Official INRIA code for the 2023 3D Gaussian Splatting paper, with training, viewer and evaluation scripts.
- [3D Gaussian Splatting (joeyan reimpl)](https://github.com/joeyan/gaussian_splatting). Python/CUDA Gaussian Splatting reimplementation (MIT).
- [3D Gaussian Splatting (WangFeng18 reimpl)](https://github.com/WangFeng18/3d-gaussian-splatting). Python/CUDA Gaussian Splatting reimplementation (MIT).
- [3D Gaussian Splatting Explained (IndividualKex)](https://www.youtube.com/watch?v=HVv_IQKlafQ). Short video explainer on 3D Gaussian splatting.
- [3D Tiles RendererJS 3DGS Plugin](https://github.com/WilliamLiu-1997/3D-Tiles-RendererJS-3DGS-Plugin). Plugin for the NASA-AMMOS 3d-tiles-renderer library that streams Gaussian splat 3D Tiles into Three.js scenes over WebGPU or WebGL2.
- [3DGRUT (NVIDIA)](https://github.com/nv-tlabs/3dgrut). NVIDIA reference code for 3D Gaussian Ray Tracing and 3DGUT: ray-traced Gaussian particles, and rasterized splats that handle distorted cameras and time-dependent effects.<br><small class="see-also">See also: <a href="09-ai-ml-for-cg.md#machine-learning-for-cg">AI & Machine Learning for CG → Machine Learning for CG</a></small>
- [3DGS Introduction](https://huggingface.co/blog/gaussian-splatting). HuggingFace introductory guide to 3D Gaussian Splatting.
- [3DGS Render (KIRI)](https://www.kiriengine.app/3d-tools/3dgs-render). Blender add-on for viewing, editing and animating Gaussian splats.
- [3DGS.cpp](https://github.com/shg8/3DGS.cpp). Cross-platform, high performance 3DGS renderer in C++ and Vulkan Compute, supporting Windows, macOS, Linux, iOS, and visionOS.
- [4D Gaussian Splatting](https://github.com/hustvl/4DGaussians). Dynamic scenes (CVPR 2024).
- [Aholo Viewer](https://aholojs.dev/). TypeScript web renderer from Manycore Tech for 3DGS and meshes that streams chunked LOD to show city-scale scenes of over a billion splats in the browser.
- [Awesome 3D Gaussian Splatting (MrNeRF)](https://github.com/MrNeRF/awesome-3D-gaussian-splatting). Curated list of 3D Gaussian Splatting papers and tools, with a searchable web version covering 500+ papers.
- [Awesome 4DGS](https://github.com/awesome-4dgs/awesome-4dgs). Curated, regularly updated list of papers, project pages, code and datasets for dynamic (4D) Gaussian splatting.
- [Blender 3DGS/4DGS Viewer Node](https://github.com/mediastormDev/Blender-3DGS-4DGS-Viewer-Node). Blender node setup by Mediastorm that loads 3DGS and 4DGS PLY data for quick inspection and camera-motion design ahead of external splat renders.
- [Blurry](https://www.useblurry.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Cloud workspace for storing, annotating, measuring and sharing Gaussian splats, point clouds and other reality-capture data through embeddable viewers.
- [Brush](https://github.com/ArthurBrussee/brush). Cross-platform Gaussian Splatting reconstruction and viewer (Rust/wgpu), runs in browser.
- [Carveout](https://github.com/smallfly/Carveout). Finds and labels objects inside trained Gaussian splat scenes with SAM 3 segmentation, then exports per-object PLY subsets and bounding boxes.
- [ColmapView](https://colmapview.github.io/). Browser viewer for COLMAP reconstructions: drag and drop to inspect point clouds, camera frustums and image matches, align and scale scenes, export PLY.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#photogrammetry--3d-scanning">Tools, Pipeline & Utilities → Photogrammetry & 3D Scanning</a></small>
- [Compressing Gaussian Splats](https://blog.playcanvas.com/compressing-gaussian-splats/). PlayCanvas blog. Compressing Gaussian Splat data for the web.
- [Direct Gaussian Style Optimization (DGSO): Stylizing 3D Gaussian Splats](https://github.com/An-u-rag/stylized-gaussian-splatting). Applying style transfer during gaussian optimization to produce stylized gaussian splats of a scene.
- [FreeGaussian](https://www.freegaussian.ai/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Cloud service that turns 360 video (Insta360 or Antigravity .insv, MP4) or photos into Gaussian splats with no local GPU or install.
- [Gauss Cannon](https://github.com/warpgatelabs/gauss-cannon). Blender add-on that places cameras over a helper mesh and exports COLMAP cameras, point clouds, depth and normal maps for training splats from CG scenes.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [Gausser](https://aescripts.com/gausser/) <span class="lic-pill lic-paid">Paid</span>. Cinema 4D 2026+ plugin to import, relight, animate and render Gaussian splats with Fields, effectors, deformers and cloners; can emit native C4D particles.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#cinema-4d-plugins">Modeling, Sculpting & Texturing → Cinema 4D: Plugins</a></small>
- [Gaussian Head Avatars: A Summary](https://towardsdatascience.com/gaussian-head-avatars-a-summary-2bd17bd48500). Summary of Gaussian-splatting head-avatar techniques (Towards Data Science).
- [Gaussian Splat Cleanup HDA (NodeConnector)](https://nodeconnector.gumroad.com/l/mrdwo). Free Houdini SOP that cleans raw 3D Gaussian splats before baking by removing duplicates, floaters, low-alpha noise and orientation outliers.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#houdini-plugins--tools">Modeling, Sculpting & Texturing → Houdini: Plugins & Tools</a></small>
- [Gaussian Splat Patch](https://github.com/timfennell/blender-splat-patch). Blender 5.3 extension for retouching splat scans with erase, clone stamp and healing brushes, plus mesh-to-splat conversion.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [Gaussian Splat to Blender Nodes](https://github.com/gokayfem/gaussian-splat-to-blender-nodes). Agent skill and toolkit that rebuilds Gaussian splats as editable Blender Geometry Nodes meshes with Shader Node materials.
- [Gaussian Splatting 3D](https://github.com/heheyas/gaussian_splatting_3d). Python/CUDA Gaussian Splatting implementation.
- [Gaussian Splatting for Nuke / After Effects (irrealix)](https://irrealix.com/plugin/gaussian-splatting-nuke) <span class="lic-pill lic-paid">Paid</span>. GPU plugins that import, edit and render 3DGS PLY files in Nuke, After Effects and Resolve.
- [Gaussian Splatting is pretty cool](https://aras-p.info/blog/2023/09/05/Gaussian-Splatting-is-pretty-cool/). Aras Pranckevicius blog. How Gaussian Splatting works under the hood.
- [Gaussian Splatting Lightning](https://github.com/yzslab/gaussian-splatting-lightning). A 3D Gaussian Splatting framework with various derived algorithms and an interactive web viewer.
- [Gaussian-Splat-Lite](https://github.com/WilliamLiu-1997/Gaussian-Splat-Lite). Three.js Gaussian splat renderer for WebGPU and WebGL2 that reads PLY, SPZ, SOG and RAD and streams LOD for large scenes.
- [GaussianSplats3D](https://github.com/mkkellogg/GaussianSplats3D). Three.js library for loading and rendering 3D Gaussian splat scenes from PLY, .splat and .ksplat files.
- [GaussianSplatting.jl](https://github.com/JuliaNeuralGraphics/GaussianSplatting.jl). 3D Gaussian Splatting training and real-time rendering written in pure Julia.
- [GDGS: Godot Gaussian Splatting](https://github.com/ReconWorldLab/godot-gaussian-splatting). Godot plugin that renders 3D Gaussian splats in real time, with compute and raster backends and relighting from scene lights via a baked proxy.<br><small class="see-also">See also: <a href="07-game-development.md#godot-key-plugins--addons">Game Development → Godot: Key Plugins & Addons</a></small>
- [gsplat.js](https://github.com/huggingface/gsplat.js). Hugging Face JavaScript library for loading and rendering Gaussian splat scenes in web apps.
- [Idol (Speridlabs)](https://huggingface.co/speridlabs/idol). Image-to-3D model that turns one picture of an object into a Gaussian splat of up to 1M Gaussians as standard 3DGS .ply; 7.2 GB VRAM, under 2 s.<br><small class="see-also">See also: <a href="09-ai-ml-for-cg.md#3d-generation">AI & Machine Learning for CG → 3D Generation</a></small>
- [instant-ngp (NVIDIA)](https://github.com/NVlabs/instant-ngp) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. NVIDIA fast NeRF trainer and viewer using multiresolution hash encoding.
- [Intro to gaussian splatting (and Unity plugin)](https://www.xuanprada.com/blog/2023/10/22/intro-to-gaussian-splatting). Blog walkthrough of Gaussian Splatting with a Unity plugin demo.
- [JaxNeRF](https://github.com/google-research/google-research/tree/master/jaxnerf). Deng et al., 2020. JAX NeRF with multi-device training.
- [KHR_gaussian_splatting (glTF)](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_gaussian_splatting). Ratified Khronos glTF 2.0 extension for storing 3D Gaussian splats in glTF, written with Cesium, Niantic Spatial, Esri, NVIDIA, Autodesk and others.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#pipeline-standards">Tools, Pipeline & Utilities → Pipeline Standards</a></small>
- [KIRI Gaussian Splatting for After Effects](https://github.com/Kiri-Innovation/Gaussian-Splatting-plugin-by-KIRI-Engine). Free After Effects plugin to import, crop and stylize 3DGS PLY scans.
- [LichtFeld Studio](https://github.com/MrNeRF/LichtFeld-Studio). Native desktop app for training, inspecting, editing, and exporting 3D Gaussian Splatting scenes. Plugin extensible.
- [Making Gaussian Splats more smaller](https://aras-p.info/blog/2023/09/27/Making-Gaussian-Splats-more-smaller/). Aras Pranckevicius blog. Further Gaussian Splat size reduction.
- [Making Gaussian Splats smaller](https://aras-p.info/blog/2023/09/13/Making-Gaussian-Splats-smaller/). Aras Pranckevicius blog. Shrinking Gaussian Splat file sizes.
- [Marble x Nuke](https://github.com/NXStorm/Marble-x-Nuke). Nuke 17+ integration for the World Labs Marble API that generates AI 3D worlds and shows their Gaussian splats in Nuke's 3D viewport.
- [MegaSaM](https://github.com/mega-sam/mega-sam). Structure and motion recovery from casual handheld video.
- [Mip-NeRF](https://github.com/google/mipnerf). google, 2021. Anti-aliased NeRF reference implementation.
- [ml-sharp-web](https://ml-sharp-web.vercel.app/). Browser playground that runs Apple SHARP to turn a single image into a Gaussian splat you can preview and download as PLY.
- [MLSLabsRenderer-Pro](https://github.com/mlslabs/MLSLabsGaussianSplattingRenderer-UE). Unreal Engine 5 plugin for 3D Gaussian splats and 4D volumetric video, with Sequencer playback and a custom non-Niagara renderer for millions of splats.<br><small class="see-also">See also: <a href="07-game-development.md#unreal-engine-resources">Game Development → Unreal Engine: Resources</a></small>
- [msplat](https://github.com/pointrix-project/msplat) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. A modular differential gaussian rasterization library.
- [msplat (Metal)](https://github.com/rayanht/msplat). 3D Gaussian Splatting trainer for Apple Silicon written as fused Metal compute shaders, with Python, Swift and C++ CLI front ends.
- [Multi Splat (Captures Studio)](https://www.captures.studio/multi-splat). Free browser tool that aligns two Gaussian splat captures by matching points, compares them with a split-screen seam and renders 4D timelapses to MP4.
- [NanoGS](https://github.com/TimChen1383/NanoGaussianSplatting). Unreal Engine 5.6+ plugin that renders large splat scenes with LOD clusters.
- [NeRF](https://github.com/bmild/nerf). Mildenhall et al., 2020. Original NeRF reference implementation.
- [NeRF (PyTorch3D)](https://github.com/facebookresearch/pytorch3d/tree/master/projects/nerf). facebookresearch, 2020. NeRF project inside PyTorch3D.
- [NeRF-PyTorch (yenchenlin)](https://github.com/yenchenlin/nerf-pytorch). Yen-Chen Lin, 2020. Faithful PyTorch reimplementation of NeRF.
- [NeRF-PyTorch-Lightning (nerf_pl)](https://github.com/kwea123/nerf_pl). kwea123, 2020. NeRF in PyTorch-Lightning.
- [NeRF-W (nerf_pl)](https://github.com/kwea123/nerf_pl/tree/nerfw). kwea123, 2021. NeRF in the Wild reimplementation.
- [NeRFICG](https://github.com/nerficg-project/nerficg). PyTorch framework from TU Braunschweig for implementing radiance field and view synthesis methods, with a GUI for interactive rendering; needs an NVIDIA GPU.<br><small class="see-also">See also: <a href="09-ai-ml-for-cg.md#machine-learning-for-cg">AI & Machine Learning for CG → Machine Learning for CG</a></small>
- [Nerfstudio](https://github.com/nerfstudio-project/nerfstudio). Modular PyTorch framework for building, training and inspecting NeRF methods, with an interactive viewer and shared components across methods.<br><small class="see-also">See also: <a href="09-ai-ml-for-cg.md#machine-learning-for-cg">AI & Machine Learning for CG → Machine Learning for CG</a></small>
- [Nerfstudio gsplat](https://github.com/nerfstudio-project/gsplat). CUDA-accelerated Gaussian Splatting library integrated with Nerfstudio (Apache-2.0).
- [Nerfstudio Unofficial](https://github.com/yzslab/nerfstudio/tree/gaussian_splatting). Unofficial Nerfstudio fork adding Gaussian Splatting support.
- [Neural Rendering (YouTube)](https://www.youtube.com/@NeuralRendering). YouTube channel run by Ben Mildenhall with talks and videos on NeRF and neural rendering research.
- [OGC 3D Tiles for Blender (Iconem)](https://github.com/Iconem/blender_ogc3dtiles). Blender add-on that streams OGC 3D Tiles into the viewport through cesium-native, including meshes, point clouds and Gaussian splat tilesets.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [Open Reality](https://github.com/reality-opened/openreality). Turns phone video into a 3D scene with VGGT-SLAM, exports splats, and lets AI assistants query measurements and scene data over MCP.
- [OpenSplat](https://github.com/WebODM/OpenSplat). Open-source 3DGS trainer that runs on CPU or GPU.
- [Overview of Gaussian Splatting](https://towardsdatascience.com/a-comprehensive-overview-of-gaussian-splatting-e7d570081362). Towards Data Science article. End-to-end overview of Gaussian Splatting.
- [Photos to Gaussian Splat](https://antoinemopa.github.io/splatting-rs/). Browser tool that turns 2 to 12 photos of an object into a Gaussian splat locally, with optional refinement steps and PLY download.
- [Pixel Reconstruct](https://www.youtube.com/@pixelreconstruct). YouTube channel on radiance fields, 3D reconstruction and generative AI, with Gaussian splatting tutorials.
- [PlayCanvas SOG Format](https://blog.playcanvas.com/playcanvas-open-sources-sog-format-for-gaussian-splatting/). PlayCanvas post introducing SOG (Spatially Ordered Gaussians), an open compressed format for Gaussian splats. The example scene drops from a 1GB PLY to 42MB.
- [Pointrix](https://github.com/pointrix-project/pointrix). Differentiable point-based rendering framework for Gaussian Splatting.
- [PyTorch Implementation](https://myasincifci.github.io/). Curated implementation of Vanilla 3DGS in PyTorch.
- [Radix](https://sparkjs.dev/radix/). WebGPU Gaussian splat renderer for Three.js from the Spark team, storing splats in typed-array tables on CPU and GPU with a WebGL2 fallback.
- [Reall3dViewer](https://github.com/reall3d-com/Reall3dViewer). Three.js web renderer for large Gaussian splat scenes with streaming, adaptive LOD and its own SPX compressed format.
- [Rhino Gaussian Splatting](https://www.food4rhino.com/en/app/rhino-gaussian-splatting). Rhino 8 plugin to import, view, crop, edit and convert 3D Gaussian Splatting datasets and point clouds, with KSplat export.
- [Shape of Motion](https://github.com/vye16/shape-of-motion). Research code for 4D reconstruction of a dynamic scene from a single monocular video, representing motion with Gaussians.
- [SHARP (Apple)](https://github.com/apple-aiml-research/ml-sharp) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. Apple research model that regresses a 3D Gaussian scene from a single photo in under a second for photoreal novel-view synthesis.
- [Spark](https://sparkjs.dev/). World Labs Gaussian splat renderer for three.js that loads PLY, SPZ, SPLAT and SOGS.
- [spaTV](https://github.com/antimatter15/splaTV). WebGL Viewer for 4D Gaussians (based on SpaceTime Gaussian) with demo here.
- [SpectacularAI](https://github.com/SpectacularAI/point-cloud-tools). Conversion scripts for different 3DGS conventions.
- [Splat Stage](https://superhivemarket.com/products/splat-stage) <span class="lic-pill lic-paid">Paid</span>. Beta Blender 5.3 add-on for Gaussian splat shots: crop captures, keep full-density previews, shape the look and reuse shot backgrounds.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [Splat.js (Arrival.Space)](https://arrival.space/splat-js) <span class="lic-pill lic-unknown" title="No license recorded for this entry">License unspecified</span>. Browser tool that solves camera poses from overlapping photos and trains a Gaussian splat locally on your GPU, exporting standard PLY; no upload or account.
- [Splat2Mesh (Arcana)](https://arcana-mfg.com/splat2mesh/) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. Windows 11 app that converts 3D Gaussian Splatting PLY scans into usable 3D meshes; free for personal and non-commercial use.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#conversion-tools">Tools, Pipeline & Utilities → Conversion Tools</a></small>
- [Splatline](https://github.com/jaskirat1616/Splatline). macOS pipeline that converts videos and photos into Gaussian splat scenes through swappable backends (SHARP, VGGT, DepthSplat, LongSplat, TripoSplat) without CUDA.
- [splatreg](https://github.com/Archerkattri/splatreg). Python library and CLI that aligns and merges two 3D Gaussian splat scans into one coordinate frame, recovering scale.
- [SplatTransform](https://github.com/playcanvas/splat-transform). PlayCanvas CLI and library to convert, filter, merge and compress Gaussian splat files.
- [splatviz](https://github.com/Florian-Barthel/splatviz). Viewer that allows you to edit the rendering code during runtime or to display multiple scenes at once.
- [Splatypus](https://www.food4rhino.com/en/app/splatypus). Grasshopper components for Rhino 8 that run photogrammetry and Gaussian splat training through FFmpeg, COLMAP and Brush.
- [SPZ (Gaussian Splat Format)](https://github.com/nianticlabs/spz). Open file format and library for 3D Gaussian splats from Niantic, about 10x smaller than the equivalent PLY with little visible quality loss.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#pipeline-standards">Tools, Pipeline & Utilities → Pipeline Standards</a></small>
- [StarLightGS](https://github.com/CoSTAR-National-Lab/starlightgs). Unreal Engine 5.7+ plugin that writes Gaussian splats into the GBuffer so engine lights relight them; companion trainer is non-commercial.<br><small class="see-also">See also: <a href="07-game-development.md#unreal-engine-resources">Game Development → Unreal Engine: Resources</a></small>
- [StorySplat](https://storysplat.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Web editor for building interactive tours from Gaussian splat scenes.
- [SuperSplat](https://github.com/playcanvas/supersplat). A browser-based tool for inspecting, editing, optimizing and publishing 3D Gaussian Splats.
- [SuperSplat for Blender](https://github.com/playcanvas/supersplat-blender-extension). PlayCanvas extension that imports SuperSplat scenes into Blender 5.3+ by link and publishes your own splats to superspl.at.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [Taichi 3D GS](https://github.com/wanmeihuali/taichi_3d_gaussian_splatting). Taichi-based implementation (Apache-2.0).
- [Teleport (Varjo)](https://teleport.varjo.com/) <span class="lic-pill lic-paid">Paid</span>. Cloud reconstruction platform that turns camera, drone and 360 captures into Gaussian splat scenes, with an iOS capture app, API and embeddable renderer.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#photogrammetry--3d-scanning">Tools, Pipeline & Utilities → Photogrammetry & 3D Scanning</a></small>
- [Tutorial from the authors of 3DGS](https://3dgstutorial.github.io/). Gaussian splatting tutorial from the authors of 3DGS.
- [Unity Gaussian Splatting (aras-p)](https://github.com/aras-p/UnityGaussianSplatting). Unity package that imports and renders 3D Gaussian splats from PLY or SPZ files; needs D3D12, Metal or Vulkan.<br><small class="see-also">See also: <a href="07-game-development.md#unity-engine-resources">Game Development → Unity Engine: Resources</a></small>
- [vkgs](https://github.com/jaesung-cs/vkgs). Cross-platform, high performance 3DGS renderer in C++ and Vulkan Compute/Graphics.
- [VRChat Gaussian Splatting](https://github.com/MichaelMoroz/VRChatGaussianSplatting). Unity toolkit for Gaussian splats in VRChat worlds: Udon runtime sorting, PLY and SPZ importer, LOD pyramid and an in-world gallery.<br><small class="see-also">See also: <a href="07-game-development.md#xr-ar--vr-resources">Game Development → XR, AR & VR: Resources</a></small>
- [Vulkan Gaussian Splatting (nvpro-samples)](https://github.com/nvpro-samples/vk_gaussian_splatting). NVIDIA Vulkan testbed and viewer that compares rasterized, ray-traced and hybrid pipelines for drawing 3D Gaussian splats; views models, does not train them.
- [WallGS Pro](https://www.fab.com/listings/3e8a8fa7-38f5-4825-b714-3eb121fd9993) <span class="lic-pill lic-paid">Paid</span>. Unreal Engine 5 Gaussian splat renderer with relighting, 4D splat playback, Lumen reflections and an Android Vulkan path for Quest headsets.<br><small class="see-also">See also: <a href="07-game-development.md#unreal-engine-resources">Game Development → Unreal Engine: Resources</a></small>
- [Warp 3DGS](https://github.com/guoriyue/3dgs-warp-scratch). Warp/Python-based implementation (AGPL-3.0).
- [WebGL Gaussian Splat Viewer](https://antimatter15.com/splat/). Lightweight WebGL viewer by Kevin Kwok for navigating 3D Gaussian splat scenes in the browser with mouse or keyboard.
- [XGRIDS Lixel](https://www.xgrids.com/) <span class="lic-pill lic-paid">Paid</span>. Handheld LiDAR spatial scanners (Lixel L3, L2 Pro, K2, K1) and PortalCam that output point clouds, meshes and Gaussian splats in one pass; LCC plugin for Unreal.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#photogrammetry--3d-scanning">Tools, Pipeline & Utilities → Photogrammetry & 3D Scanning</a></small>
- [XScene-UEPlugin](https://github.com/xverse-engine/XScene-UEPlugin). Unreal Engine 5 plugin for real-time display, management, editing and hybrid rendering of Gaussian splatting models.

### Photogrammetry &amp; 3D Scanning

Photogrammetry, LiDAR, and Gaussian splat capture.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [3DF Zephyr](https://www.3dflow.net/3df-zephyr-photogrammetry-software/) | Free lite version (up to 50 photos).<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | <span title="Pricing checked 2026-12-13">Free (50 photos); Lite €199 perpetual; full version €250/mo or €4,200 one-time</span> | Free tier | Free Lite · 50 Photos | Lite photogrammetry |
| [3DF Zephyr Free](https://www.3dflow.net/3df-zephyr-free/) | Free version of 3DF Zephyr photogrammetry software for personal use. It comes with some limitations.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> |  | Free | Free · Personal Use | Free photogrammetry |
| [Agisoft Metashape](https://www.agisoft.com/) | Professional photogrammetry with GIS features.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | <span title="Pricing checked 2026-12-13">Standard $179, Professional $3,499 one-time</span> | Paid | GIS Features · Pro | Pro photogrammetry + GIS |
| [Artec Studio](https://www.artec3d.com/3d-software/artec-studio) | Capture and alignment software for Artec handheld scanners. | Price not recorded | Paid | Handheld Scanners · Artec | Artec handheld scan workflow |
| [Artec Twins](https://www.artec3d.com/3d-software/artec-twins) | Windows 11 software for large-scale scan data: billion-point datasets, multi-source fusion, geometry-first reconstruction and Gaussian splat output.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | Annual subscription | Paid | Lidar · 3DGS |  |
| [Autodesk ReCap Pro](https://www.autodesk.com/products/recap) | Reality capture toolkit for point clouds and photogrammetry. | <span title="Pricing checked 2026-12-13">$50/mo or $405/yr</span> | Paid | Autodesk · Reality Capture | Autodesk reality capture pipeline |
| [CloudCompare](https://www.danielgm.net/cc/) | A 3D point cloud (and triangular mesh) processing software. Open-source and designed for visualizing and editing LiDAR and photogrammetry data. Good for alignment, meshing, cleanup, segmentation, a.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> |  | Open source | Open Source · Point Cloud | Point cloud and mesh processing |
| [COLMAP](https://colmap.github.io/) | A general-purpose Structure-from-Motion (SfM) and Multi-View Stereo (MVS) pipeline with a graphical and command-line interface.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> |  | Open source | Photogrammetry · Open Source | Photogrammetry SfM/MVS reconstruction |
| [Depthkit](https://www.depthkit.tv/) | Depth-sensor volumetric capture toolkit. | Price not recorded | Paid | Depth Sensor · Volumetric | Depth-sensor volumetric capture |
| [FARO SCENE](https://www.faro.com/en/Products/Software/SCENE-Software) | Capture and process FARO Focus scan data. | Price not recorded | Paid | FARO · Point Cloud | FARO Focus pipeline |
| [HDR Light Studio](https://www.lightmap.co.uk/) | Interactive HDRI editing and relighting tool for 3D. Bridges to Maya, 3ds Max, Houdini, Cinema 4D, Modo, Blender.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> | Price not recorded | Paid | HDRI Editor · DCC Bridges | HDRI relighting in 3D |
| [Hugin](https://hugin.sourceforge.io/) | Free OSS panorama stitcher built on Panorama Tools. |  | Open source | Open Source · Free Stitcher | Free panorama stitching |
| [KIRI Engine](https://www.kiriengine.app/) | Cross-platform mobile photogrammetry.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | <span title="Pricing checked 2026-12-13">Free tier; Pro $79.99/yr</span> | Free tier | Cross-platform · Mobile | Cross-platform mobile photogrammetry |
| [Leica Cyclone](https://leica-geosystems.com/products/laser-scanners/software) | Point cloud registration and processing for Leica scanners. | Price not recorded | Paid | Leica · Point Cloud | Leica scan pipeline |
| [Luminance HDR](https://qtpfsgui.sourceforge.net/) | HDR workflow. Merge brackets, tonemap, convert EXR/HDR/RGBE.<br><small class="see-also">See also: <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers & File Utilities</a>, <a href="10-tools-pipeline-utilities.md#conversion-tools">Tools, Pipeline & Utilities → Conversion Tools</a></small> |  | Open source | HDR Workflow · EXR | HDR workflow |
| [Meshroom (AliceVision)](https://alicevision.org/#meshroom) | Free, open-source photogrammetry. Node-based, GPU-accelerated.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> |  | Open source | Open Source · Node-based | Open-source photogrammetry |
| [MipMap](https://na.mipmap3d.com/) | Drone mapping photogrammetry for mining, construction, and surveying. Outputs textured mesh, point cloud, and Gaussian splats. | From $29.90/mo, perpetual option | Paid | Drone Mapping · Survey | Drone survey to 3D model |
| [Open Scan Tools](https://openscantools.com/) | A collection of open-source tools for photogrammetry, depth-sensing, and 3D reconstruction workflows. Nice rendering options for xray style.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> |  | Open source | Open Source · Toolkit | Open-source scan toolkit |
| [OpenDroneMap / WebODM](https://www.opendronemap.org/) | Open source drone photogrammetry stack. |  | Open source | Open Source · Drone | Open drone photogrammetry |
| [PCL (Point Cloud Library)](https://pointclouds.org/) | Large-scale open project for 2D/3D image and point cloud processing.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> |  | Open source | Point Clouds · Open Source | Point cloud processing |
| [Pix4D](https://www.pix4d.com/) | Survey and mapping photogrammetry suite. | <span title="Pricing checked 2026-12-13">From $55/mo</span> | Paid | Drone · Mapping | Drone photogrammetry |
| [Polycam](https://poly.cam/) | Mobile photogrammetry (iOS LiDAR + photo, Android photo). Cloud processing.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | <span title="Pricing checked 2026-12-13">Free tier; Basic $150/yr, Business $400/yr per user</span> | Free tier | Mobile · LiDAR | Mobile photogrammetry |
| [Postshot](https://www.jawset.com/) | Desktop Gaussian Splatting tool. Train, clean, edit, export.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | <span title="Pricing checked 2026-12-13">Free non-commercial; Indie €17/mo, Studio €39/mo, billed annually</span> | Free tier | Desktop · Splat Editor | Desktop Gaussian splat |
| [PTGui Pro](https://ptgui.com/) | Industry-standard panorama stitcher. Full HDR/bracketed support, mask painting, viewpoint correction. | ~€169 PTGui, ~€339 Pro | Paid | Industry Standard · HDR Stitcher | Pro panorama stitching for HDRI |
| [Quixel Megascans](https://quixel.com/megascans/home) | Photogrammetry library of 23,000+ scanned 3D assets, surfaces and plants, free on Fab since Nov 2026.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | Free on Fab | Free | Asset Library · Epic Games | Photogrammetry asset library |
| [RealityScan (formerly RealityCapture)](https://www.realityscan.com/) | Epic Games photogrammetry software that builds 3D models from photos and laser scans.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | <span title="Pricing checked 2026-12-13">Free under $1M annual revenue, $1,250/seat/yr above</span> | Free tier | Epic Games · High-Quality | Production photogrammetry |
| [Scaniverse (Niantic)](https://scaniverse.com/) | Phone scanning app that makes Gaussian splats and meshes, with a web workspace. Commercial rights start at the Pro plan.<br><small class="see-also">See also: <a href="12-software-reference.md#photogrammetry--scanning-software">Software Reference → Photogrammetry & Scanning Software</a></small> | <span title="Pricing checked 2026-12-13">Free plan; Plus $20/mo; Pro $50/mo adds commercial rights</span> | Free tier | Mobile Scan · Gaussian Splat | Mobile scan, Gaussian splat |
| [Trimble RealWorks](https://geospatial.trimble.com/products/software/trimble-realworks) | Survey-grade point cloud registration and modeling. | Price not recorded | Paid | Trimble · Survey | Survey-grade scan processing |

**Related:**
- [4DViews](https://www.4dviews.com/) <span class="lic-pill lic-paid">Paid</span>. Volumetric capture stages and HOLOSYS rigs.
- [Book: High Dynamic Range Imaging (Reinhard et al.)](https://shop.elsevier.com/books/high-dynamic-range-imaging/reinhard/978-0-12-374914-7) <span class="lic-pill lic-paid">Paid</span>. Reinhard, Heidrich, Debevec, Pattanaik, Ward, Myszkowski. The reference text on HDR imaging.
- [Book: The HDRI Handbook 2.0](https://rockynook.com/shop/ebook/the-hdri-handbook-2-0/) <span class="lic-pill lic-paid">Paid</span>. Christian Bloch. Practical HDRI for VFX and photography.
- [Clear Angle Studios](https://www.clearanglestudios.co.uk/) <span class="lic-pill lic-paid">Paid</span>. VFX scanning service: 204-camera body rigs, photometric head and FACS scans, 4D capture, LiDAR sets and props; now owns DI4D tracking tech as TopoTrack.
- [COLMAP browser workspace](https://offlinetools.io/colmap-landing/). Unofficial WebGPU port of COLMAP that runs feature matching, sparse and dense mapping and a 3DGS step locally in the browser.
- [ColmapView](https://colmapview.github.io/). Browser viewer for COLMAP reconstructions: drag and drop to inspect point clouds, camera frustums and image matches, align and scale scenes, export PLY.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#gaussian-splatting--nerf">Tools, Pipeline & Utilities → Gaussian Splatting & NeRF</a></small>
- [Creality 3D Scanners](https://store.creality.com/collections/scanners) <span class="lic-pill lic-paid">Paid</span>. Consumer and prosumer handheld scanners, from CR-Scan Ferret Pro and Otter to Raptor and the blue-laser Sermoon P1S and X1.
- [CyArk](https://www.cyark.org/). Heritage site laser scanning archive. Free models for cultural sites worldwide.
- [Einstar](https://www.einstar.com/) <span class="lic-pill lic-paid">Paid</span>. Entry-level 3D scanners from Shining 3D (Einstar 2, Vega, Rockit, EZ GO mobile); EXStar Hub 2.0 adds 3D Gaussian Splatting output.
- [Eisko](https://www.eisko.com/) <span class="lic-pill lic-paid">Paid</span>. Digital human scanning and asset service.
- [Infinite-Realities (Triple-I)](https://ir-ltd.net/) <span class="lic-pill lic-paid">Paid</span>. Photogrammetry and light-stage rentals for film and games.
- [Light Probe Image Gallery](https://www.pauldebevec.com/Probes/). Original mirror-ball HDR probes (Grace Cathedral, Uffizi, etc.). Still used in IBL teaching.
- [Meshroom](https://github.com/alicevision/meshroom). AliceVision photogrammetry pipeline. Reconstructs 3D meshes from photos.
- [Open Heritage 3D](https://openheritage3d.org/). Open scan datasets for heritage sites.
- [openMVG](https://openmvg.readthedocs.io/en/latest/). A library for computer-vision scientists targeted for the Multiple View Geometry community.
- [OpenScan](https://www.openscan.eu/) <span class="lic-pill lic-paid">Paid</span>. Open-source DIY photogrammetry scanner kits (Mini, Classic) using Pi cameras or DSLRs, with a free OpenScan Cloud processing pipeline.
- [Paul Debevec](https://www.pauldebevec.com/). Site of the IBL and HDR-from-bracketed papers, Light Probe Image Gallery, Light Stage research history.
- [Photogrammetry Guide](https://github.com/mikeroyal/Photogrammetry-Guide). Guide to photogrammetry covering applications, libraries, and tools.
- [Photogrammetry Importer](https://github.com/SBCV/Blender-Addon-Photogrammetry-Importer). Addon to import different photogrammetry formats into Blender.
- [Polyscope](https://github.com/nmwsharp/polyscope). A C++ &amp; Python viewer for 3D data like meshes and point clouds.
- [Shining 3D EinScan](https://www.einscan.com/) <span class="lic-pill lic-paid">Paid</span>. Handheld and desktop structured-light and laser 3D scanners (Rigil, Libre, H2, SP V2) with EXScan capture and EXModel reverse-engineering software.
- [Smithsonian 3D](https://3d.si.edu/). 3D digitization site from the Smithsonian with scans of museum objects and historical artifacts.<br><small class="see-also">See also: <a href="01-assets-libraries.md#model-libraries-specialized">Assets & Libraries → Model Libraries: Specialized</a></small>
- [Stanford Digital Michelangelo](https://accademia.stanford.edu/mich/). Foundational large-statue laser scanning project (Marc Levoy).
- [Teleport (Varjo)](https://teleport.varjo.com/) <span class="lic-pill lic-paid">Paid</span>. Cloud reconstruction platform that turns camera, drone and 360 captures into Gaussian splat scenes, with an iOS capture app, API and embeddable renderer.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#gaussian-splatting--nerf">Tools, Pipeline & Utilities → Gaussian Splatting & NeRF</a></small>
- [Ten24](https://ten24.info/) <span class="lic-pill lic-paid">Paid</span>. Full-body photogrammetry rig services for games and film.
- [TOPODRONE Pocket 3D](https://topodrone.com/product/lidar/slamlidar/pocket-3d/) <span class="lic-pill lic-paid">Paid</span>. Handheld 700 g SLAM lidar scanner that outputs colored point clouds, panoramas and 3DGS models when paired with a 360 camera.
- [USC ICT Graphics Lab](https://vgl.ict.usc.edu/). Home of Light Stage research and digital-human capture papers.
- [Volucap](https://volucap.com/) <span class="lic-pill lic-paid">Paid</span>. Babelsberg volumetric video studio.
- [XGRIDS Lixel](https://www.xgrids.com/) <span class="lic-pill lic-paid">Paid</span>. Handheld LiDAR spatial scanners (Lixel L3, L2 Pro, K2, K1) and PortalCam that output point clouds, meshes and Gaussian splats in one pass; LCC plugin for Unreal.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#gaussian-splatting--nerf">Tools, Pipeline & Utilities → Gaussian Splatting & NeRF</a></small>
- [XGRIDS Lixel L3](https://www.xgrids.com/intl/lixell3) <span class="lic-pill lic-paid">Paid</span>. Handheld lidar scanner rated at 5 mm relative accuracy that captures point clouds, 3DGS and meshes for survey, digital twin and film work.

### Retopology &amp; Mesh Tools

Retopology and mesh processing.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [3D Coat](https://3dcoat.com/) | Sculpt, retopo, UV, and PBR paint suite from Pilgway. Voxel and surface sculpt, AUTOPO auto-retopo, manual quad retopo, UV unwrap, bake.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a>, <a href="12-software-reference.md#3d-software-paid">Software Reference → 3D Software: Paid</a></small> | ~$379 perpetual (Educational $99) | Paid | Sculpt + Retopo · PBR Paint | Sculpt + retopo + UV + PBR paint in one app |
| [Alpaca3D](https://alpaca3d.app/) | Free standalone retopology, UV unwrap/pack and high-to-low baking app (normal, AO, curvature, thickness) with optional Blender and Maya bridges.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a>, <a href="10-tools-pipeline-utilities.md#uv-tools">Tools, Pipeline & Utilities → UV Tools</a></small> | Free; Pro $10 one-time (planned) | Free | Retopo · Baking |  |
| [AutoRemesher](https://github.com/huxingyi/autoremesher) | Open-source auto-retopology tool intended to convert source meshes into clean, animation-friendly all-quad geometry.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small> | Free (MIT) | Open source | Free · Auto Retopo | Auto-retopology |
| [CozyBlanket Pro](https://sparseal.com/cozyblanket-pro/) | Retopology, UV and baking app: draw topology guides and AI predicts patches, AI-suggested seams, GPU packing and normal/AO bakes with UDIMs.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small> | Free demo; iPad $89.99 one-time; desktop indie $90 perpetual | Paid | Retopo · iPad |  |
| [InstaLOD](https://instalod.com/) | Mesh optimization suite: polygon reduction, quad remeshing, CAD-to-mesh, auto UVs and baking, with batch pipeline tools and plugins for Max, Maya, Blender, C4D, Unity and Unreal.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small> | Free Pioneer (&lt;$100k revenue, attribution); Studio $99/mo | Free tier | LOD · Decimation |  |
| [Instant Meshes](https://github.com/wjakob/instant-meshes) | Free, open-source auto-retopology.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small> |  | Open source | Free · Auto Retopo | Auto-retopology |
| [Topogun](https://www.topogun.com/) | Standalone retopology and baking.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small> | <span title="Pricing checked 2026-12-13">$149.99 one-time</span> | Paid | Retopo + Bake · Classic | Retopo + baking |

**Related:**
- [AutoRemesher Blender Bridge](https://github.com/adriflex/autoremesher-blender-bridge). Blender addon that runs AutoRemesher on selected meshes and imports the quad result back into the scene.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [Danny Mac 3D](https://www.youtube.com/@DannyMac3d). Character modeling, posing, rigging, retopology, sculpting.
- [Instant Meshes Remesh](https://blenderartists.org/t/instant-meshes-remesh/1114982). Blender addon wrapping Instant Meshes for fast auto-retopology.
- [MeshDecimationTools](https://github.com/Georgy-Khachatryan/MeshDecimationTools). C++ library that builds discrete LOD chains and continuous meshlet-hierarchy LOD for triangle meshes using edge-collapse decimation.
- [Nitro Retopo](https://superhivemarket.com/products/nitro-retopo) <span class="lic-pill lic-paid">Paid</span>. Blender 5.2 add-on that splits, repairs and retopologizes dense sculpt, scan or AI meshes by drawing patches, then auto-unwraps the new mesh.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [NKZ Retopia](https://superhivemarket.com/products/retopia) <span class="lic-pill lic-paid">Paid</span>. Blender 4.5+ retopology add-on for drawing quad grids, strips, contour rings and tubes directly over sculpts or scans, with a relax brush and sculpt-prep tools for AI meshes.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [Poly Budget](https://ozdeger.github.io/poly-budget/). Browser tool that decimates a model to a triangle budget or quad-remeshes it, bakes a normal map from the original and exports FBX, GLB or OBJ.
- [QRemeshify](https://github.com/ksami/QRemeshify). Free Blender extension that remeshes models into quads with the QuadWild algorithm.
- [Quad Remesher](https://exoside.com/) <span class="lic-pill lic-paid">Paid</span>. Auto-quad retopology plugin (Exoside) for Maya, 3ds Max, Blender, C4D, Modo, Houdini, ZBrush. ZRemesher-style algorithm.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small>
- [Retopo MT](https://gumroad.com/l/cNGNb). Blender Edit Mode add-on for retopology that works alongside other add-ons such as BSurfaces.
- [RetopoFlow](https://superhivemarket.com/products/retopoflow) <span class="lic-pill lic-paid">Paid</span>. Blender retopology suite for drawing clean low or mid poly meshes over high-resolution sculpts. Sold on Superhive.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small>
- [Smart Remesh](https://superhivemarket.com/products/smart-remesh) <span class="lic-pill lic-paid">Paid</span>. Blender retopology add-on with organic and hard-surface modes for clean quad meshes.
- [SpeedRetopo](https://gumroad.com/l/speedretopo). Free add-on for Blender to make fast and easy retopology using Bsurface.
- [STLFixer](https://stlfixer.io/). Browser-based STL tool for local mesh inspection, supported repairs and before-and-after geometry comparison.
- [Topology Guides](https://topologyguides.com/). Visual reference site showing clean polygon topology layouts for common shapes and edge-flow problems.
- [trueform](https://polydera.com/trueform) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. Mesh library for exact booleans, remeshing, registration and spatial queries, with C++, Python and TypeScript/WASM bindings and a live browser demo.
- [ZWrap](https://www.russian3dscanner.com/zwrap/) <span class="lic-pill lic-paid">Paid</span>. ZBrush plugin (R3DS) that auto-wraps a base topology onto a scan or sculpt. Standard for garment/character retopo.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small>

### UV Tools

UV unwrapping, packing, and UDIM tools.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [Alpaca3D](https://alpaca3d.app/) | Free standalone retopology, UV unwrap/pack and high-to-low baking app (normal, AO, curvature, thickness) with optional Blender and Maya bridges.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a>, <a href="10-tools-pipeline-utilities.md#retopology--mesh-tools">Tools, Pipeline & Utilities → Retopology & Mesh Tools</a></small> | Free; Pro $10 one-time (planned) | Free | Retopo · Baking |  |
| [Headus UVLayout](https://www.uvlayout.com/) | Standalone UV editor, flatten-based.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small> | <span title="Pricing checked 2026-12-13">Professional $330, Hobbyist $200 perpetual</span> | Paid | Flatten-based · Classic | Flatten-based UV editor |
| [RizomUV](https://www.rizomuv.com/) | Fast UV unwrapping, auto-seam, auto-pack. Standalone or bridge.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small> | Price not recorded | Paid | Industry Standard · Standalone | Fast pro UV unwrapping |
| [Unwrella-IO](https://www.unwrella.com/unwrella-io/) | Standalone automatic UV unwrapper with hard-surface, organic and mosaic modes, UV packing, texel density and UDIM tools; Unwrella plugins cover 3ds Max and Maya.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a>, <a href="02-modeling-sculpting-texturing.md#3ds-max-plugins">Modeling, Sculpting & Texturing → 3ds Max: Plugins</a></small> | €199 perpetual; Max/Maya plugin €149 | Paid | Auto UV |  |
| [UVPackmaster](https://uvpackmaster.com/) | Advanced UV packing, UDIM support. Blender addon + standalone.<br><small class="see-also">See also: <a href="12-software-reference.md#retopology--uv-software">Software Reference → Retopology & UV Software</a></small> | Price not recorded | Paid | UDIM · Packing | UV packing + UDIM |

**Related:**
- [Mio3 UV](https://extensions.blender.org/add-ons/mio3-uv/). Free Blender extension for aligning, straightening and arranging UV islands.
- [UV Checker Map Maker](https://uvchecker.atlux.one/). Web tool to generate custom UV checker textures.
- [UV Flex](https://superhivemarket.com/products/uv-flex/) <span class="lic-pill lic-paid">Paid</span>. Blender UV Editor toolkit for splitting, merging, reshaping and spline-deforming UV islands after unwrapping, with falloff and 2D IK modes.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [UV Toolkit](https://alexbel.gumroad.com/) <span class="lic-pill lic-paid">Paid</span>. Tools collection for UV editing in blender.
- [UV Unfoldr](https://sargisstg.gumroad.com/l/uv-unfoldr) <span class="lic-pill lic-paid">Paid</span>. Maya-style UV editor for 3ds Max 2022-2027 on top of Unwrap UVW: unfold and optimize brushes, straighten shells, shape-aware packer and texel density tools.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#3ds-max-plugins">Modeling, Sculpting & Texturing → 3ds Max: Plugins</a></small>
- [WorldUV](https://jade-ite.itch.io/worlduv). Blender addon that adds Hammer-editor-style triplanar world UV unwrapping with per-face parameters you can adjust and copy, for level blockouts.
- [Zen UV](https://superhivemarket.com/products/zen-uv) <span class="lic-pill lic-paid">Paid</span>. Blender UV toolkit for unwrapping, packing, stacking, texel density and trim sheets.

### Rigging &amp; Animation Tools

Auto-rig, retargeting, and animation middleware.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [Armature](https://adrianmelian.itch.io/armature) | Windows app that fits a skeleton to a character mesh and auto-generates skin weights locally with an AI solver, exporting one USD file for Maya or Unreal. | <span title="Pricing checked 2027-01-02">Free below $100k annual revenue, otherwise $149 per artist with one year of updates</span> | Free tier | Auto-Rig · USD |  |

**Related:**
- [AccuRIG](https://actorcore.reallusion.com/auto-rig). Free application designed for fast and easy character rigging.
- [ActionForge](https://actionforge.app/). Browser-based Mixamo alternative that auto-rigs GLB/FBX characters, layers and retimes clips, and exports with Unreal, Mixamo and Reallusion skeletons; CC0 library.
- [AdvancedSkeleton](https://animationstudios.com.au/) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. Maya rigging tool that builds rebuildable rigs for bipeds, creatures and props.
- [Animation Layers](https://superhivemarket.com/products/animation-layers) <span class="lic-pill lic-paid">Paid</span>. Blender add-on for layer-based animation with blending, merging and baking.
- [animBot](https://animbot.ca/) <span class="lic-pill lic-paid">Paid</span>. Maya animation toolset for key editing, tweening, mirroring and graph editor helpers.
- [AnimKit](https://www.nasrtech.dev/animkit) <span class="lic-pill lic-paid">Paid</span>. Dockable Maya toolbar of selection-aware animation tools for tweening, key manipulation, and workflow cleanup.
- [APEX (Houdini)](https://www.sidefx.com/) <span class="lic-pill lic-paid">Paid</span>. SideFX's procedural node-based rigging framework.
- [Auto-Rig Pro (Blender)](https://superhivemarket.com/products/auto-rig-pro) <span class="lic-pill lic-paid">Paid</span>. Automatic rigging and retargeting.
- [BlenRig 6 (Blender)](https://github.com/jpbouza/BlenRig). Free Blender auto-rigging system from the open movies with guided setup, body and face rig and muscle-like deformation.
- [CC Auto Setup (3ds Max)](https://www.reallusion.com/auto-setup/3ds-max/download.html). Free 3ds Max plugin that imports Character Creator and iClone characters as Biped or CAT rigged, shaded characters.
- [Character Control Rig (Poly Hammer)](https://www.polyhammer.com/character-control-rig-addon) <span class="lic-pill lic-paid">Paid</span>. Blender add-on that builds IK/FK control rigs for MetaHuman characters, retargets marketplace and mocap clips, and exports body and face animation back to Unreal.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [Character DNA](https://www.polyhammer.com/character-dna-addon) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Blender add-on that imports, edits and exports MetaHuman DNA files with RigLogic expressions.
- [CloudRig](https://extensions.blender.org/add-ons/cloudrig/). Blender Studio rig generator that builds production character rigs from a metarig.
- [CvWrap](https://github.com/chadmv/cvwrap). Open-source wrap deformer for Maya that binds one mesh to another, faster than the built-in wrap.
- [Dreamwall Picker](https://github.com/DreamWall-Animation/dwpicker). Open-source animation picker for Maya 2017+ with a picker designer, forked from Hotbox Designer.
- [EasyMocap](https://github.com/zju3dv/EasyMocap?tab=readme-ov-file). Toolbox for markerless human motion capture and novel view synthesis from RGB videos.
- [Expy Kit](https://github.com/pKrime/Expy-Kit). Blender add-on that converts Rigify armatures to a game-ready hierarchy and renames bones for Unreal and Mixamo export.
- [Faceit](https://superhivemarket.com/products/faceit) <span class="lic-pill lic-paid">Paid</span>. Blender add-on that generates facial shape keys for any character and imports ARKit and Audio2Face capture.
- [GS CurveTools](https://gs-curvetools.readthedocs.io/en/latest/) <span class="lic-pill lic-paid">Paid</span>. Maya plugin for building curve-driven hair cards, braids and tubes for real-time hair.
- [Hive Auto-Rigger (Zoo Tools Pro)](https://create3dcharacters.com/) <span class="lic-pill lic-paid">Paid</span>. Modular Maya auto-rigger for body and joint-based facial rigs, part of Zoo Tools Pro.
- [KeyFlow](https://keyflow.tools/). Free set of 25+ Maya animation tools (tweening, pose library, space switching, baking) plus KeyFlow Studio, a standalone shot review app with A/B compare and annotation.
- [Mansur Rig](https://github.com/asaf-b/Mansur-Rig). Modular Maya rig builder on a dedicated C++ node library by ex-MPC rigging TD Assaf Ben Zur; free since v3.0 with no licence server, rigs usable commercially.
- [Mesh2Motion](https://mesh2motion.org/). FREE &amp; open-source web application to animate your 3D models. Supports humanoid, four-legged, and bird creatures.<br><small class="see-also">See also: <a href="03-animation-rigging.md#mocap--animation-libraries">Animation & Rigging → Mocap & Animation Libraries</a></small>
- [mGear](https://www.mgear-framework.com/). Open-source modular rigging and animation framework for Maya, with the ueGear Unreal bridge.
- [ngSkinTools](https://www.ngskintools.com/). Maya skinning plugin with weight layers, mirroring and smoothing brushes. Free since the Autodesk acquisition.
- [Onion Skin Renderer](https://github.com/Viele/onionSkinRenderer). Onion Skin Renderer for Maya.
- [ossos](https://github.com/sketchpunklabs/ossos). A complete character skinning &amp; animation library for the web.
- [Ragdoll Dynamics](https://ragdolldynamics.com/) <span class="lic-pill lic-paid">Paid</span>. Physics-based posing and animation: pose characters by dragging a simulated ragdoll. Maya, Blender, standalone.
- [RealMotion Pro](https://superhivemarket.com/products/realmotion-pro-blender-addon-for-animation-) <span class="lic-pill lic-paid">Paid</span>. Blender add-on with a 450+ clip built-in library and 1,700+ mocap animations, retargeting to Auto-Rig Pro, Rigify, Mixamo, and Daz rigs.
- [Rigify (Blender)](https://docs.blender.org/manual/en/4.5/addons/rigging/rigify/index.html). Blender's bundled modular auto-rigger: generates human and animal control rigs from metarig templates.
- [Rokoko Studio Live for Blender](https://github.com/Rokoko/rokoko-studio-live-blender). Official Rokoko plugin that streams motion capture from Rokoko Studio into Blender in real time and retargets it.
- [Studio Library](https://www.studiolibrary.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Maya pose and animation library for saving, mirroring and blending poses.
- [trigger](https://github.com/masqu3rad3/trigger). Operational code-driven rigging tool for Autodesk Maya.

### Matchmoving &amp; Camera Tracking

Camera tracking, object tracking, and camera matching tools.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [3DEqualizer](https://www.3dequalizer.com/) | High-end matchmoving (major VFX studios).<br><small class="see-also">See also: <a href="12-software-reference.md#matchmoving--camera-tracking-software">Software Reference → Matchmoving & Camera Tracking Software</a></small> | Price not recorded | Paid | High-End · Studio Standard | High-end matchmove |
| [fSpy](https://fspy.io/) | Free, open-source single-image camera matching → Blender.<br><small class="see-also">See also: <a href="12-software-reference.md#matchmoving--camera-tracking-software">Software Reference → Matchmoving & Camera Tracking Software</a></small> |  | Open source | Free · Blender Bridge | Free single-image cam match |
| [KeenTools](https://keentools.io/) | Face and geometry tracking plus FaceBuilder for Blender, Nuke, AE, Houdini.<br><small class="see-also">See also: <a href="12-software-reference.md#vfx--compositing-software">Software Reference → VFX & Compositing Software</a></small> | $18/mo or $179/yr per plugin (Studio $499/yr floating) | Paid | Face Tracking · VFX | Face/geo tracking for VFX |
| [Mocha Pro](https://borisfx.com/products/mocha-pro/) | Boris FX planar tracker for VFX. Roto, object removal, screen replacement, lens distortion.<br><small class="see-also">See also: <a href="12-software-reference.md#vfx--compositing-software">Software Reference → VFX & Compositing Software</a>, <a href="06-motion-graphics-video.md#motion-graphics-tools--utilities">Motion Graphics & Video → Motion Graphics: Tools & Utilities</a></small> | <span title="Pricing checked 2026-12-13">$48/mo or $325/yr; perpetual from $765</span> | Paid | Industry Standard · Planar Tracking | Planar tracking, roto, screen replacement |
| [Omniscient](https://omniscient-app.com/) | iPhone app that records camera tracks and LiDAR scans on set and doubles as a virtual camera; exports ABC, USD and FBX with plugins for Blender, Cinema 4D, Unreal and Unity.<br><small class="see-also">See also: <a href="12-software-reference.md#matchmoving--camera-tracking-software">Software Reference → Matchmoving & Camera Tracking Software</a></small> | Free tier (HD); paid plans for 4K | Free tier | Camera Tracking · LiDAR |  |
| [PFTrack](https://www.pftrack.com/) | Professional matchmoving, object tracking, mesh generation.<br><small class="see-also">See also: <a href="12-software-reference.md#matchmoving--camera-tracking-software">Software Reference → Matchmoving & Camera Tracking Software</a></small> | Solo £899 outright or £35/wk rent-to-own; free demo mode | Paid | Matchmove · Pro | Pro matchmove |
| [Primatte Studio](https://borisfx.com/products/continuum/features/primatte-studio/) | Primatte keyer in standalone form. Long-time pro chroma key tech, now under Boris FX. | <span title="Pricing checked 2026-12-13">$48/mo; perpetual $1,095</span> | Paid | Keyer · Chroma Key | Chroma key |
| [Silhouette](https://borisfx.com/products/silhouette/) | Boris FX node-based roto/paint compositor with AI-driven matte tools.<br><small class="see-also">See also: <a href="12-software-reference.md#vfx--compositing-software">Software Reference → VFX & Compositing Software</a></small> | <span title="Pricing checked 2026-12-13">$165/mo or $875/yr; perpetual standalone $2,195</span> | Paid | Industry Standard · Roto/Paint | Feature-film roto and paint |
| [SynthEyes](https://borisfx.com/products/syntheyes/) | Camera tracking with lens distortion solving.<br><small class="see-also">See also: <a href="12-software-reference.md#matchmoving--camera-tracking-software">Software Reference → Matchmoving & Camera Tracking Software</a></small> | <span title="Pricing checked 2026-12-13">$62/mo or $325/yr; perpetual $655</span> | Paid | Lens Distortion · Pro | Camera tracking + distortion |

**Related:**
- [CameraMatch AutoSetup](https://jamiecardoso-mentalray.blogspot.com/2026/07/camera-match-autosetup-3d-script-for.html) <span class="lic-pill lic-paid">Paid</span>. Photomontage camera matcher for Cinema 4D, Blender, SketchUp and 3ds Max that detects vanishing lines in a photo and builds an aligned physical camera with matched resolution.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#cinema-4d-plugins">Modeling, Sculpting & Texturing → Cinema 4D: Plugins</a></small>
- [fSpy-Maya](https://github.com/Nathanieljla/fSpy-Maya). Unofficial fSpy Maya importer (one of several).
- [GeoTracker for Houdini (KeenTools)](https://keentools.io/products/geotracker-for-houdini) <span class="lic-pill lic-paid">Paid</span>. Houdini SOP plugin for geometry-based object and camera tracking: fits 3D models or LiDAR scans to footage, works in OBJ and Solaris, outputs colliders for FX.<br><small class="see-also">See also: <a href="12-software-reference.md#matchmoving--camera-tracking-software">Software Reference → Matchmoving & Camera Tracking Software</a>, <a href="02-modeling-sculpting-texturing.md#houdini-plugins--tools">Modeling, Sculpting & Texturing → Houdini: Plugins & Tools</a></small>
- [Hollywood Camera Work Tracking Plates](https://www.hollywoodcamerawork.com/tracking-plates.html). About 60 free HD plates for practicing planar tracking, matchmoving, object removal, crowd replication and keying.<br><small class="see-also">See also: <a href="01-assets-libraries.md#stock-footage">Assets & Libraries → Stock Footage</a></small>
- [Lockdown](https://aescripts.com/lockdown/) <span class="lic-pill lic-paid">Paid</span>. After Effects plugin for tracking warped, deforming surfaces (faces, fabric, skin). Mesh-based.
- [VFX Camera Database](https://vfxcamdb.com/). Reference database of camera sensor sizes, formats, and specs for matchmoving and lens setup.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#miscellaneous-3d-tools--utilities">Tools, Pipeline & Utilities → Miscellaneous 3D Tools & Utilities</a></small>

### Miscellaneous 3D Tools &amp; Utilities

Assorted CG utilities and specialty tools.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [Blockbench](https://www.blockbench.net/) | Free low-poly/voxel 3D modeler.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Free | Low-poly · Voxel | Low-poly / voxel modeling |
| [darktable](https://www.darktable.org/) | Open-source RAW photo editor for reference/texture processing.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Open source | RAW Editor · Open Source | RAW processing |
| [Dust3D](https://dust3d.org/) | Open-source quick base mesh generation.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Open source | Base Meshes · Open Source | Base mesh generation |
| [Gaea](https://quadspinner.com/) | Terrain generation tool (free community edition).<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> | <span title="Pricing checked 2026-12-13">Free Community edition; Indie $99, Professional $199 perpetual</span> | Free tier | Terrain Gen · Free Community | Terrain generation |
| [glChAoS.P](https://github.com/BrutPitt/glChAoS.P) | RealTime 3D Strange Attractors scout on GPU.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Open source | Strange Attractors · GPU |  |
| [Hesiod](https://github.com/ottolink-dev/Hesiod) | Free open-source node-based procedural terrain/heightmap generator.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Open source | Terrain Gen · Node-based | Procedural terrain |
| [IFS Renderer](https://ifsrenderer.z97.io/) | Free GPU-accelerated fractal renderer with HDR/EXR export.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Free | Fractals · HDR/EXR | Fractal rendering |
| [Mandelbulb3D (thargor6 fork)](https://github.com/thargor6/mb3d) | A program designed for the Windows platform for generating 3D views of different fractals.<br><small class="see-also">See also: <a href="12-software-reference.md#3d-software-free">Software Reference → 3D Software: Free</a></small> |  | Open source | Fractals · Windows |  |
| [Massive](https://www.massivesoftware.com/) | AI-driven crowd simulation pioneered on Lord of the Rings; Massive Prime + plugins for Maya/Max.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> | Price not recorded | Paid | Industry Standard · Crowd Sim | Feature-film crowd simulation |
| [MeshLab](https://www.meshlab.net/) | Open-source mesh processing, essential for photogrammetry cleanup.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Open source | Mesh Processing · Photogrammetry | Mesh processing |
| [OBS Studio](https://obsproject.com/) | Free screen recording/streaming. Essential for tutorials.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Open source | Recording · Streaming | Screen recording, streaming |
| [Photopea](https://www.photopea.com/) | Free browser-based Photoshop alternative with full PSD support.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a>, <a href="08-art-design-visual-storytelling.md#design-tools">Art, Design & Visual Storytelling → Design Tools</a></small> |  | Free | PSD · Browser | Quick PSD editing |
| [Pixie](https://github.com/blkdev2/pixie?tab=readme-ov-file) | Pixie is a photorealistic renderer that uses a Pixar's RenderMan-like interface.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Open source | RenderMan-like · Renderer |  |
| [PSXIFY](https://lil-qk.itch.io/psxify) | Desktop tool that converts high-poly models with PBR texture sets into PS1-style assets with a few hundred triangles and one small palette-limited atlas. | <span title="Pricing checked 2027-01-02">$12</span> | Paid | PS1 Style · Low Poly |  |
| [ShareX](https://getsharex.com/) | Free Windows screen capture with recording and annotation.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Open source | Screen Capture · Windows | Screen capture, annotation |
| [Storm HydroFX](https://storm-vfx.com/) | Real-time liquid and fluid simulation tool.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> | Price not recorded | Paid | Fluids · FX | Fluid simulation |
| [tlRender](https://github.com/grizzlypeak3d/tlRender) | Timeline render, is an early stage project for rendering editorial timelines.<br><small class="see-also">See also: <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></small> |  | Open source | Timeline · Editorial |  |
| [TrueNAS Community Edition](https://www.truenas.com/truenas-community-edition/) | Free OpenZFS-based NAS operating system for building studio file servers with snapshots, replication and SMB shares on your own hardware.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a></small> | Free | Free | NAS · ZFS |  |

**Related:**
- [3DN BIP](https://github.com/bonjorno7/3dn-bip). Fast image-preview Python library for Blender, a bpy.utils.previews drop-in replacement.
- [Advanced Blender Add-on](https://github.com/eliemichel/AdvancedBlenderAddon). Starter kit and annotated design patterns for advanced Blender addon development.
- [Blender Addon Tester](https://github.com/nangtani/blender-addon-tester). Pytest-based test harness for running Blender addon tests inside a target Blender version.
- [Blender CLI Rendering](https://github.com/yuki-koyama/blender-cli-rendering). Python scripts for rendering images with Blender from the command line.
- [Blender Launcher](https://github.com/DotBow/Blender-Launcher). Standalone client for managing official Blender builds.
- [Blender Manager](https://github.com/verlorengest/BlenderManager) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. Standalone app for Blender auto-update, project management, time tracking, addon control and render management.
- [Blender Scripting](https://github.com/njanakiev/blender-scripting). Python scripting examples for Blender, from simple to advanced.
- [Blender Updater CLI](https://github.com/overmindstudios/BlenderUpdaterCLI). Command-line version of BlenderUpdater.
- [Blender Version Manager](https://github.com/DotBow/Blender-Version-Manager). Minimal download manager for Blender builds.
- [BlenderQ](https://github.com/KyleTryon/BlenderQ). Terminal UI that queues local .blend files for batch rendering and tracks each job's progress.
- [BlenderUpdater](https://github.com/overmindstudios/BlenderUpdater). Download and install Blender nightly builds with one click.
- [Calibrite](https://calibrite.com/) <span class="lic-pill lic-paid">Paid</span>. Display colorimeters (Display Pro HL, Plus HL, 123), ColorChecker targets and PROFILER software for calibrating artist monitors.<br><small class="see-also">See also: <a href="08-art-design-visual-storytelling.md#color-theory--tools">Art, Design & Visual Storytelling → Color Theory & Tools</a></small>
- [CGE Sculpt](https://cgelementary.gumroad.com/l/CGESculpt) <span class="lic-pill lic-paid">Paid</span>. GPU sculpting plugin inside Maya with multires and sculpt layers, cloth and pose brushes, trim tools, radial symmetry and an SDF system.
- [City Roads](https://github.com/anvaka/city-roads). Generate road maps of any city as vector art.
- [collider-forge](https://github.com/hh-hang/collider-forge). Local web tool that builds collision meshes from glTF models, 3D Tiles and Gaussian splat or point cloud data and exports them as collider GLB.
- [DEM Net Elevation API](https://elevationapi.com) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Live 3D textured terrain generation from real data - export height/normal maps, glTF, OBJ, STL.
- [DEM Net Elevation API C#](https://github.com/dem-net/DEM.Net). Terrain generation from real data with textures, normal maps, glTF, OBJ, STL support.
- [Developer Documentation](https://developer.blender.org/docs/). Blender developer docs: development process, design, architecture, and build instructions.
- [emojillate](https://github.com/notwaldorf/emojillate). Pixellate an image into emoji.
- [EZGIF](https://ezgif.com/). Online GIF and video editing and conversion tools.<br><small class="see-also">See also: <a href="08-art-design-visual-storytelling.md#design-tools">Art, Design & Visual Storytelling → Design Tools</a></small>
- [Fake Bpy Module](https://github.com/nutti/fake-bpy-module). Fake Blender Python API modules for IDE code completion.
- [FilamentQuote](https://filamentquote.com/). Estimates FDM printing costs from slicer data and prepares quotes for single pieces or batches with partial build plates.
- [Graphtoy](https://graphtoy.com/). Mathematical function grapher by Inigo Quilez.
- [HDRI To Cube Map](https://matheowis.github.io/HDRI-to-CubeMap/). A tool to convert your HDRI file into a Cube map.
- [hillsha.de](https://hillsha.de/). Browser tool that builds hillshade and relief maps from open LiDAR and elevation data, rasterizes point clouds to DTM or DSM, and saves GeoTIFF or PNG.
- [Huion Kamvas Pen Displays](https://www.huion.com/pen_display/) <span class="lic-pill lic-paid">Paid</span>. Pen display range from 12 to 27 inches, including the Kamvas Pro 27 (144Hz) and Kamvas Gen 3 models, plus Kamvas standalone tablets.
- [Jsplacement](https://windmillart.net/?p=jsplacement) <span class="lic-pill lic-unknown" title="No license recorded for this entry">License unspecified</span>. Procedural displacement map generator.
- [Kiko](https://github.com/Toolchefs/kiko). DCC-agnostic animation-curve interchange. Transfers curves between Maya and Nuke.
- [Math for Motion](https://soulwire.co.uk/math-for-motion/). Interactive math concepts for motion graphics.
- [Meshory](https://meshory.com) <span class="lic-pill lic-paid">Paid</span>. Local-first library manager for large 3D model folders, with rendered thumbnails, tagging, and duplicate detection across STL, 3MF, OBJ, FBX, and STEP.
- [NVIDIA RTX PRO Blackwell GPUs](https://www.nvidia.com/en-us/products/workstations/professional-desktop-gpus/) <span class="lic-pill lic-paid">Paid</span>. Workstation GPU line for rendering and VFX, from RTX PRO 2000 (16 GB) to RTX PRO 6000 (96 GB ECC GDDR7) with 4th-gen RT cores.
- [Palladio](https://github.com/Esri/cityengine_for_houdini). CityEngine Plugin for Houdini.
- [Penzil](https://github.com/jacopocolo/Penzil). A web application to sketch in 3d made in three.js and Vue.
- [Phototiler](https://halfmaps.itch.io/phototiler) <span class="lic-pill lic-paid">Paid</span>. Lightweight photorealistic map renderer that allows quick rendering of 3D maps for creative cartography.
- [Puget Systems](https://www.pugetsystems.com/) <span class="lic-pill lic-paid">Paid</span>. Custom workstation builder for VFX, rendering and game dev; Puget Labs publishes hardware test articles and the PugetBench benchmarks.
- [rawtohdri](https://github.com/IBL-tools/rawtohdri). Terminal tool that stacks bracketed camera RAW files into a linear OpenEXR HDRI, with multi-threaded demosaicing and a queue browser.
- [RedKetchup Twitter Downloader](https://redketchup.io/twitter-downloader). Save MP4 and GIF video from Twitter posts.
- [Sorcar](https://aachman98.itch.io/sorcar). A procedural modeling node-based system which uses Blender and its Python API to create a visual programming environment for artists and developers.
- [Sprite Stacker](https://berlinnights.itch.io/sprite-stacker). Create pseudo-3D sprite stacks from pixel art with integrated voxel editor (Godot-based, pre-1.0).
- [SunCalc](https://www.suncalc.org/) <span class="lic-pill lic-unknown" title="No license recorded for this entry">License unspecified</span>. Sun position, golden hour, and shadow visualization for any location and time.
- [Tangram Heightmapper](https://tangrams.github.io/heightmapper/). Interactive grayscale heightmap browser, which can generate heightmaps for use in 3D applications.
- [Texture Extractor](https://berlinnights.itch.io/texture-extractor). Extract textures and materials from photos (Godot-based, pre-1.0).
- [trimesh](https://github.com/mikedh/trimesh). Python library for loading, processing and exporting triangle meshes, a common building block in 3D and ML pipelines.<br><small class="see-also">See also: <a href="09-ai-ml-for-cg.md#machine-learning-for-cg">AI & Machine Learning for CG → Machine Learning for CG</a></small>
- [VFX Camera Database](https://vfxcamdb.com/). Reference database of camera sensor sizes, formats, and specs for matchmoving and lens setup.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#matchmoving--camera-tracking">Tools, Pipeline & Utilities → Matchmoving & Camera Tracking</a></small>
- [Video Magnification (MIT)](https://people.csail.mit.edu/mrub/vidmag/). Eulerian video magnification.
- [Wacom Cintiq Pro](https://www.wacom.com/en-us/products/pen-displays/wacom-cintiq-pro) <span class="lic-pill lic-paid">Paid</span>. 4K 120Hz pen displays in 17, 22 and 27 inch sizes with the battery-free Pro Pen 3 (8,192 pressure levels, 60° tilt); Windows, macOS and Linux.
- [Wacom Intuos Pro](https://www.wacom.com/en-us/products/pen-tablets/wacom-intuos-pro) <span class="lic-pill lic-paid">Paid</span>. Screenless pen tablet in S, M and L sizes with Pro Pen 3, ExpressKeys and dials, USB-C or Bluetooth; 2025 refresh.
- [WebGL Texture Tester](https://toji.github.io/texture-tester/). Attempts to load one of every texture format supported by WebGL, intended to quickly show which formats your browser/device supports.
- [Wumbo Math Glossary](https://wumbo.net/glossary/). Visual glossary of math concepts useful for technical art.
- [Xencelabs](https://www.xencelabs.com/) <span class="lic-pill lic-paid">Paid</span>. Pen displays (16 inch 4K OLED, 24 inch with Calman Ready), two-pen pen tablets and the Quick Keys shortcut remote.
- [XPPen Artist Pro Series](https://www.xp-pen.com/series/artist-pro-series-drawing-display.html) <span class="lic-pill lic-paid">Paid</span>. Pen displays from 12 to 27 inches with X3 Pro styli (16K pressure levels); Gen 2 line includes 4K 120Hz and 165Hz models.

### Plugin &amp; Addon Marketplaces

Per-software plugin marketplaces.

- [aescripts + aeplugins](https://aescripts.com/) <span class="lic-pill lic-paid">Paid</span>. Primary After Effects / Premiere plugin marketplace.
- [Autodesk App Store](https://marketplace.autodesk.com/) <span class="lic-pill lic-paid">Paid</span>. Official Maya plugins and scripts.
- [BlenderAddons.org](https://blender-addons.org/). Provides a list of free and paid Blender addons. Find the addon you need under categories or tags.
- [Blendkit](https://www.blendkit.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Asset library with add-ons for Blender, Godot, Maya, Rhino and Unreal to search and drop models, materials and HDRIs into a scene. Formerly BlenderKit.
- [FlippedNormals](https://flippednormals.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. 3D education site by Henning Sanden and Morten Jaeger. Discord community for character artists and 3D learners.<br><small class="see-also">See also: <a href="11-learning-community-industry.md#3d-communities--forums">Learning, Community & Industry → 3D Communities & Forums</a></small>
- [Greyscalegorilla (site)](https://greyscalegorilla.com/) <span class="lic-pill lic-paid">Paid</span>. C4D plugins, materials, HDRIs.
- [Gumroad](https://gumroad.com/) <span class="lic-pill lic-mixed" title="Mix of free and paid items">Mixed</span>. Marketplace where creators sell or share 3D models, materials and plugins directly with artists.<br><small class="see-also">See also: <a href="01-assets-libraries.md#asset-marketplaces">Assets & Libraries → Asset Marketplaces</a></small>
- [gumroad/bluefoxcreation](https://bluefoxcreation.gumroad.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Blue Fox Creation Gumroad. Blender motion-graphics products and tutorials.
- [gumroad/simonthommes](https://simonthommes.gumroad.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Simon Thommes Gumroad. Free and paid Blender materials.
- [Highend3d](https://www.highend3d.com/) <span class="lic-pill lic-paid">Paid</span>. Maya community scripts and plugins.
- [jamajurabaev](https://jamajurabaev.gumroad.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Jama Jurabaev Gumroad. Concept-art brushes and tutorials.
- [Kitbash3D](https://kitbash3d.com/) <span class="lic-pill lic-paid">Paid</span>. High-end kitbash asset packs.
- [Max Teapot](https://maxteapot.com/). Independent curated catalog of about 590 3ds Max plugins and scripts with tags, compatibility notes and development status; developers can submit tools.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#3ds-max-plugins">Modeling, Sculpting & Texturing → 3ds Max: Plugins</a></small>
- [MaxPkg](https://maxpkg.dev/). Free in-app package manager for 3ds Max 2022+ that finds, installs, updates and removes free and paid scripts from a curated catalog.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#3ds-max-plugins">Modeling, Sculpting & Texturing → 3ds Max: Plugins</a></small>
- [MotionArray](https://motionarray.com/) <span class="lic-pill lic-paid">Paid</span>. Motion graphics and video assets.
- [MotionVFX](https://www.motionvfx.com/) <span class="lic-pill lic-paid">Paid</span>. Plugin and template vendor mainly for Final Cut Pro (also Resolve, Premiere, After Effects): AI roto, 3D tracking, film looks, titles and transitions; joining Apple Creator Studio.<br><small class="see-also">See also: <a href="06-motion-graphics-video.md#after-effects-learning--templates">Motion Graphics & Video → After Effects: Learning & Templates</a></small>
- [Orbolt](https://www.orbolt.com/) <span class="lic-pill lic-paid">Paid</span>. Official Houdini HDA marketplace.
- [Reactor (DaVinci)](https://www.steakunderwater.com/wesuckless/viewtopic.php?t=3067). Community package manager for DaVinci Resolve, hundreds of free tools.
- [VideoHive (Envato)](https://videohive.net/) <span class="lic-pill lic-paid">Paid</span>. Envato marketplace for stock footage, After Effects templates, motion graphics and video presets.

### Conversion Tools

Format conversion across image, video, audio, and 3D.

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [CAD Exchanger](https://cadexchanger.com/) | Desktop app and SDK for viewing and converting CAD files across 30+ formats. | Free viewer, paid Lab and SDK | Free tier | Freemium · CAD | CAD format conversion |
| [EXR Converter](https://vfx.systems/exr-converter) | Desktop app and CLI for EXR-to-video and video-to-EXR conversion with OpenColorIO, slates, and camera RAW support.<br><small class="see-also">See also: <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers & File Utilities</a></small> |  | Open source | OpenColorIO · EXR | VFX dailies and plate round-trips |
| [fre:ac](https://www.freac.org/) | Free, open-source batch audio converter.<br><small class="see-also">See also: <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers & File Utilities</a></small> |  | Open source | Audio Batch · Open Source | Batch audio conversion |
| [HandBrake](https://handbrake.fr/) | Free, open-source H.265/AV1 video encoder.<br><small class="see-also">See also: <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers & File Utilities</a></small> |  | Open source | H.265/AV1 · Open Source | Video encoding |
| [Luminance HDR](https://qtpfsgui.sourceforge.net/) | HDR workflow. Merge brackets, tonemap, convert EXR/HDR/RGBE.<br><small class="see-also">See also: <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers & File Utilities</a>, <a href="10-tools-pipeline-utilities.md#photogrammetry--3d-scanning">Tools, Pipeline & Utilities → Photogrammetry & 3D Scanning</a></small> |  | Open source | HDR Workflow · EXR | HDR workflow |
| [Shutter Encoder](https://www.shutterencoder.com/) | FFmpeg GUI with professional presets.<br><small class="see-also">See also: <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers & File Utilities</a></small> |  | Free | FFmpeg GUI · Pro Presets | Pro video encoding GUI |
| [Transmutr](https://lindale.io/transmutr/) | Converts FBX, OBJ, glTF and USD into SketchUp models with simplification, PBR materials and proxies. | <span title="Pricing checked 2026-10-05">From €99/yr</span> | Paid | Paid · SketchUp | Importing models to SketchUp |
| [Ultimate Voxel Optimizer](https://nateonus.itch.io/ultimate-voxel-optimizer) | Desktop exporter that optimizes MagicaVoxel and Qubicle models and writes OBJ or FBX with vertex colors, materials or packed textures. |  | Free | Voxel · Export |  |
| [Unity Asset Transformer (Pixyz)](https://www.pixyz-software.com/) | CAD and 3D data prep that tessellates, decimates and optimizes heavy models for real-time use. | <span title="Pricing checked 2026-10-05">$2,450/seat/yr</span> | Paid | Paid · CAD | CAD to real-time prep |
| [XnConvert](https://www.xnview.com/en/xnconvert/) | Batch image converter, 80+ actions.<br><small class="see-also">See also: <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers & File Utilities</a></small> |  | Free | Batch · 80+ Actions | Batch image conversion |

**Related:**
- [123apps](https://123apps.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Free web tools for audio, video, image.
- [3D to SVG](https://greglinscheid.com/tools/3d-to-svg/). Browser tool that poses a GLB, OBJ or STL model and exports it as a flat or cel-shaded SVG icon, with nothing uploaded.
- [3DGS Converter](https://github.com/francescofugazzi/3dgsconverter). Format conversion tool for 3D Gaussian Splatting data.
- [Adobe USD Fileformat Plugins](https://github.com/adobe/USD-Fileformat-plugins). USD plugins that read and write FBX, glTF, OBJ, PLY, STL, SPZ and SBSAR.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#usd-universal-scene-description">Tools, Pipeline & Utilities → USD (Universal Scene Description)</a></small>
- [Assimp (GitHub)](https://github.com/assimp/assimp). Open-source library, 40+ 3D format import (C/C++/Python).
- [Assimp (site)](https://www.assimp.org/). A portable Open-Source library to import various well-known 3D model formats in a uniform manner.
- [Bekuto 3D](https://bekuto3d.ayaka.io/). Browser tool that extrudes SVG files into 3D models and exports STL, OBJ or glTF.
- [CloudConvert](https://cloudconvert.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Online file converter covering 200+ formats, with an API for automating conversions.
- [Convertio](https://convertio.co/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Web-based file converter for images, video, audio, documents and other formats.
- [DDS Tools](https://ddstools.com/). Browser DDS converter and viewer: PNG, JPG, TGA and WebP to DDS with BC1 to BC7 and mipmaps, and DDS back to PNG, processed on device.
- [FabRapid 3D](https://3d-tools.fabrapid.com/). Browser-based 3D converter, compressor and viewer that processes files locally; reads 71 formats including STEP, STL, FBX and GLB and exports 23.
- [FBX2glTF](https://github.com/facebookincubator/FBX2glTF). Meta's CLI for FBX → glTF 2.0.
- [FreeConvert](https://www.freeconvert.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Free online file converter.
- [fspy-USD](https://github.com/Vochsel/fspy-USD). Unofficial fSpy to USD converter.
- [Fusion to Blender Bridge](https://github.com/inspace9018/fusion-to-blender-bridge). Paired Fusion 360 and Blender add-ons that re-sync CAD geometry over a local link while keeping Blender materials, modifiers, light links and marked edges.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#blender-plugins--addons">Modeling, Sculpting & Texturing → Blender: Plugins & Addons</a></small>
- [glTF 3ds Max Plugin (Khronos)](https://github.com/KhronosGroup/glTF-3ds-Max-Plugin). Khronos-sponsored glTF 2.0 and GLB importer/exporter for 3ds Max 2020-2027 with PBR material, animation, light and instancing extensions; formerly an $80 plugin.<br><small class="see-also">See also: <a href="02-modeling-sculpting-texturing.md#3ds-max-plugins">Modeling, Sculpting & Texturing → 3ds Max: Plugins</a></small>
- [glTF Pipeline](https://github.com/CesiumGS/gltf-pipeline). GlTF <span aria-hidden="true">↔</span> GLB, Draco compress, texture resize.
- [GLTF Report](https://gltf.report). Web app to diagnose and optimize glTF files. Inspector supports BASIS/KTX2 textures. By Don McCurdy.
- [glTF Transform](https://gltf-transform.dev/). JS library/CLI for reading, editing, optimizing glTF (Draco, KTX2).
- [glTF Validator](https://github.com/KhronosGroup/glTF-Validator). Official Khronos spec validation.
- [glTF Viewer](https://gltf-viewer.donmccurdy.com/). Web-based glTF/GLB viewer.
- [gltfjsx](https://gltf.pmnd.rs/). Web tool and CLI that turns glTF files into reusable React Three Fiber JSX components.
- [gltfpack](https://github.com/zeux/meshoptimizer/tree/master/gltf). Aggressive glTF mesh/texture optimization.
- [guc](https://github.com/pablode/guc). glTF to USD converter that keeps materials as MaterialX or UsdPreviewSurface.
- [ImageMagick](https://imagemagick.org/). Open-source command-line suite for converting, resizing and batch-editing images across 200+ formats.
- [MAZANOKE](https://mazanoke.com/). Open-source image optimizer and converter that compresses and changes formats locally in the browser.
- [obj2gltf](https://github.com/CesiumGS/obj2gltf). Cesium's OBJ → glTF with PBR mapping.
- [OIIO (OpenImageIO)](https://github.com/AcademySoftwareFoundation/OpenImageIO). ASWF CLI tools, 100+ formats. VFX pipeline standard.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#pipeline-standards">Tools, Pipeline & Utilities → Pipeline Standards</a></small>
- [Online Convert](https://www.online-convert.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Web-based format converter.
- [OpenSKP](https://github.com/iamahsanmehmood/openskp). Reverse-engineered toolkit that reads, writes and converts SketchUp .skp files in Python, TypeScript, .NET, Dart and C++, with a drag-and-drop web viewer.
- [Packyderm](https://isometric8.itch.io/packyderm-unitypackage-extractor). A lightweight tool that lets you browse and extract the contents of unitypackage files without opening Unity.
- [Pixelicious](https://www.scenario.com/features/pixelate/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Image-to-Pixel Art converter.
- [PNGQuant](https://pngquant.org/). CLI lossy PNG compression.
- [Printproof](https://samisalah221.github.io/3mf-to-glb/). Browser converter that keeps per-face slicer paint colors when turning multi-color 3MF or sliced G-code into GLB, USDZ or OBJ, with AR preview.
- [Remove Audio Video Converter](https://remove-audio.com/tools/convert-video) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Browser-based converter that turns MOV, MKV, AVI, WebM and other videos into MP4 or MP3 without uploading the file.
- [SoX](https://sourceforge.net/projects/sox/). Command-line audio converter and batch processor for format, resample, and effect passes.<br><small class="see-also">See also: <a href="12-software-reference.md#audio-software">Software Reference → Audio Software</a></small>
- [spark.js (Ludicon)](https://ludicon.com/sparkjs) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. JavaScript library that transcodes WebP, AVIF or JXL textures to GPU-native compressed formats at runtime on WebGPU.
- [Splat2Mesh (Arcana)](https://arcana-mfg.com/splat2mesh/) <span class="lic-pill lic-nc" title="Free for non-commercial use only">Free, non-commercial</span>. Windows 11 app that converts 3D Gaussian Splatting PLY scans into usable 3D meshes; free for personal and non-commercial use.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#gaussian-splatting--nerf">Tools, Pipeline & Utilities → Gaussian Splatting & NeRF</a></small>
- [Squoosh](https://squoosh.app/). Google. AVIF/WebP/JPEG XL image compression.
- [STLPal](https://stlpal.com/). Browser tools that resize, repair and convert STL, 3MF, OBJ, GLB and FBX files for 3D printing, with files processed on your device.
- [TinyPNG](https://tinypng.com/) <span class="lic-pill lic-freemium" title="Free tier with paid upgrades">Free tier</span>. Lossy PNG/JPEG compression.
- [Trify3D STL Editor](https://trify3d.com/tools/stl-editor/). Browser tool that views, repairs and converts STL files, exporting STL, 3MF or PLY, with optional AI image-to-STL generation.
- [Unitypackage Extractor Online](https://extractunitypackage.com/). Opens .unitypackage files in the browser without Unity, extracts the original files and exports models as textured GLB.
- [VERT.sh](https://vert.sh/). General-purpose online converter.

### Pipeline Standards

Interchange formats and standards.

| Software | Description | License | Tags | Best For |
|---|---|---|---|---|
| [OpenCue](https://docs.opencue.io/) | Open-source render farm management system, an Academy Software Foundation project.<br><small class="see-also">See also: <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline & Production Management Software</a>, <a href="10-tools-pipeline-utilities.md#scene--pipeline-tools">Tools, Pipeline & Utilities → Scene & Pipeline Tools</a></small> | Open source | Render Farm · Open Source | Render farm management |

**Related:**
- [ACES 2.0](https://acescentral.com/). Academy Color Encoding System. Widely adopted in film/TV, growing in games.
- [Alembic](https://www.alembic.io/). Geometry/animation interchange format (Sony + ILM).
- [KHR_gaussian_splatting (glTF)](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_gaussian_splatting). Ratified Khronos glTF 2.0 extension for storing 3D Gaussian splats in glTF, written with Cesium, Niantic Spatial, Esri, NVIDIA, Autodesk and others.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#gaussian-splatting--nerf">Tools, Pipeline & Utilities → Gaussian Splatting & NeRF</a></small>
- [MaterialX (GitHub)](https://github.com/AcademySoftwareFoundation/MaterialX). Source repo for the MaterialX material and look-dev interchange standard.
- [MaterialX (site)](https://materialx.org/). Material interchange format (Lucasfilm). Supported by USD, Blender, Maya, Houdini, Arnold, RenderMan, Substance.
- [MDL](https://github.com/NVIDIA/MDL-SDK). Material Definition Language SDK (NVIDIA).
- [OIIO (OpenImageIO)](https://github.com/AcademySoftwareFoundation/OpenImageIO). ASWF CLI tools, 100+ formats. VFX pipeline standard.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#conversion-tools">Tools, Pipeline & Utilities → Conversion Tools</a></small>
- [Open Color IO](https://opencolorio.org/). Color management solution for motion picture production. Open source.
- [OpenAssetIO](https://openassetio.github.io/OpenAssetIO). Open API that connects DCC tools to asset management systems through one interface.
- [OpenEXR](https://www.openexr.com/). High dynamic range image format for visual effects, from ILM.
- [OpenPBR](https://github.com/AcademySoftwareFoundation/OpenPBR). Standardized uber-shader for PBR (Autodesk + Adobe).
- [OpenPBR BSDF (Adobe)](https://github.com/adobe/openpbr-bsdf). Adobe's single-header reference implementation of the OpenPBR 1.1.1 BSDF from its Eclair renderer, with evaluate/sample/PDF code that targets C++, GLSL, CUDA, MSL or Slang.<br><small class="see-also">See also: <a href="04-lighting-rendering-shaders.md#rendering--shader-theory">Lighting, Rendering & Shaders → Rendering & Shader Theory</a></small>
- [OpenTimelineIO (GitHub)](https://github.com/AcademySoftwareFoundation/OpenTimelineIO). Editorial timeline interchange (Pixar).
- [QOI (Quite OK Image Format)](https://qoiformat.org/). Lossless image format with PNG-like file sizes, 20x to 50x faster encoding and a one-page specification.
- [SPZ (Gaussian Splat Format)](https://github.com/nianticlabs/spz). Open file format and library for 3D Gaussian splats from Niantic, about 10x smaller than the equivalent PLY with little visible quality loss.<br><small class="see-also">See also: <a href="10-tools-pipeline-utilities.md#gaussian-splatting--nerf">Tools, Pipeline & Utilities → Gaussian Splatting & NeRF</a></small>
- [VFX Reference Platform](https://vfxplatform.com/). Annual spec of library versions (Python, Qt, OpenEXR, USD) that VFX apps build against for cross-tool compatibility.
- [VRM](https://vrm.dev/en/). glTF-based 3D humanoid avatar file format from the VRM Consortium, with UniVRM for Unity; used by VTuber and social VR apps.<br><small class="see-also">See also: <a href="07-game-development.md#xr-ar--vr-resources">Game Development → XR, AR & VR: Resources</a></small>

### Pipeline Overview

Industry-to-software quick reference.

- [Motion Graphics Pipeline](https://www.maxon.net/) <span class="lic-pill lic-paid">Paid</span>. Primary software. Cinema 4D, After Effects. Key considerations. Stylized looks, fast iteration.


<h3 id="mirror-viewers-file-utilities" data-mirror="1" tabindex="-1">Viewers &amp; File Utilities</h3>
<p class="mirror-provenance">Also in <a href="12-software-reference.md#viewers--file-utilities">Software Reference → Viewers &amp; File Utilities</a></p>

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [CHCNAV CoViewer](https://geospatial.chcnav.com/products/chcnav-coviewer) | Free Windows desktop viewer for 3D Gaussian Splatting models in PLY, 3D Tiles and CHCNAV HSC formats, built for review and offline presentation. | Free | Free | 3DGS Viewer |  |
| [Connecter](https://connecterapp.com/) | Free and visual creative assets management for 3d, AEC and design professionals. |  | Free |  |  |
| [DJV](https://github.com/grizzlypeak3d/DJV) | Free professional image sequence viewer. |  | Open source | Image Sequences · Film Pipeline | EXR/DPX playback, film pipeline |
| [EXR Converter](https://vfx.systems/exr-converter) | Desktop app and CLI for EXR-to-video and video-to-EXR conversion with OpenColorIO, slates, and camera RAW support. |  | Open source | OpenColorIO · EXR | VFX dailies and plate round-trips |
| [f3d](https://f3d.app/) | Fast 3D file viewer (glTF, STL, OBJ, USD, etc.). |  | Open source | 3D Preview · USD Support | Quick 3D file preview |
| [fre:ac](https://www.freac.org/) | Free, open-source batch audio converter. |  | Open source | Audio Batch · Open Source | Batch audio conversion |
| [glb.gallery](https://glb.gallery) | Interactive 3D model gallery builder from GLB files, embeddable. | Price not recorded | Free tier | Embeddable · GLB | 3D portfolio, model showcase |
| [HandBrake](https://handbrake.fr/) | Free, open-source H.265/AV1 video encoder. |  | Open source | H.265/AV1 · Open Source | Video encoding |
| [HDRView](https://github.com/wkjarosz/hdrview) | Research-oriented image viewer for examining and comparing high dynamic range images. | Free | Open source |  |  |
| [ImageViewer (kopaka1822)](https://github.com/kopaka1822/ImageViewer) | Image viewer and manipulator for HDR, PFM, DDS, KTX, EXR, PNG, JPG and BMP files. | Free | Open source |  |  |
| [Luminance HDR](https://qtpfsgui.sourceforge.net/) | HDR workflow. Merge brackets, tonemap, convert EXR/HDR/RGBE. |  | Open source | HDR Workflow · EXR | HDR workflow |
| [mrv2](https://mrv2.sourceforge.io/) | Flipbook and review player for EXR sequences, video and USD with annotations and OCIO. Successor to mrViewer. |  | Open source | Open Source · OCIO | Dailies and shot review |
| [mrViewer](https://mrviewer.sourceforge.io/) | Image sequence and EXR viewer. |  | Open source | EXR Viewer · VFX Pipeline | VFX pipeline review |
| [OpenEXR Viewer](https://github.com/AcademySoftwareFoundation/openexr) | Academy Software Foundation repository for OpenEXR, including the reference library and command-line EXR tools. |  | Open source | Official EXR · ASWF | EXR inspection |
| [OpenRV](https://github.com/AcademySoftwareFoundation/openrv) | Open-source media review and playback player. Foundation of Autodesk RV, donated to ASWF. |  | Open source | Review Player · ASWF | Sequence review, dailies playback |
| [Shutter Encoder](https://www.shutterencoder.com/) | FFmpeg GUI with professional presets. |  | Free | FFmpeg GUI · Pro Presets | Pro video encoding GUI |
| [Volum](https://volum.didac.dev/) | Desktop library that indexes local STL, 3MF, OBJ and STEP folders into searchable, thumbnailed projects without moving files. | Free | Open source | Asset Manager |  |
| [XnConvert](https://www.xnview.com/en/xnconvert/) | Batch image converter, 80+ actions. |  | Free | Batch · 80+ Actions | Batch image conversion |
| [XnView MP](https://www.xnview.com/en/xnviewmp/) | Free image viewer and converter (500+ formats). |  | Free | Batch Convert · 500+ Formats | Batch conversion, texture browsing |
| [xStudio](https://github.com/AcademySoftwareFoundation/xstudio) | Open-source playback and review tool by DNEG. Notes, sessions, and pipeline integration for dailies. |  | Open source | Review Player · ASWF | Dailies review, annotation |


<h3 id="mirror-pipeline-software" data-mirror="1" tabindex="-1">Pipeline &amp; Production Management Software</h3>
<p class="mirror-provenance">Also in <a href="12-software-reference.md#pipeline--production-management-software">Software Reference → Pipeline &amp; Production Management Software</a></p>

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [Anchorpoint](https://www.anchorpoint.app/) | Git/Perforce GUI built for artists. Handles large binary assets cleanly. | Free / from $14/mo | Free tier | Git/Perforce GUI · Artist VCS | Artist-friendly VCS frontend |
| [Articy:draft](https://www.articy.com/) | Professional narrative design middleware. | Price not recorded | Paid | Middleware · Pro | Professional narrative middleware |
| [Atoms Crowd](https://atoms.toolchefs.com/) | Crowd simulation and agent animation toolset from Toolchefs for film, episodic, games and synthetic data. | Price not recorded | Paid |  |  |
| [Autodesk Flow Capture](https://www.autodesk.com/products/flow-capture) | Live on-set dailies platform (formerly Moxion). | Price not recorded | Paid | On-Set Dailies · Was Moxion | On-set dailies |
| [AYON (Ynput)](https://ayon.app/) | Open-source VFX/animation pipeline platform; successor to OpenPype (archived). |  | Open source | Open Pipeline · VFX Studio | Open-source studio pipeline |
| [Cerebro](https://cerebrohq.com/) | Russian-origin production tracker with built-in messenger and review. | Price not recorded | Paid | Tracker + Chat · Studio Tool | Tracker + messenger combo |
| [CGAL](https://www.cgal.org/) | A software project that provides easy access to efficient and reliable geometric algorithms in the form of a C++ library. |  | Open source | Geometry Lib · Open Source | Computational geometry algorithms |
| [CGRU](https://cgru.info/) | CG tools pack that includes AFANASY, a free open-source render farm manager. |  | Open source | Render Farm · Open Source | Open-source render farm |
| [Cinesync](https://www.cinesync.online/) | Backlight synced remote review for distributed teams. | <span title="Pricing checked 2026-12-13">Essential $19/mo, Pro $50/mo per user, billed annually</span> | Paid | Backlight · Synced Review | Synced remote review |
| [Coalition](https://coalition.readthedocs.io/en/latest/) | Render-farm manager from Mercenaries Engineering (makers of Guerilla Render). |  | Open source | Render Farm · Guerilla-adjacent | Small-studio render farm |
| [Colorfront](https://colorfront.com/) | On-set dailies and transcode platform used on major features. | Price not recorded | Paid | On-Set Dailies · Feature Films | On-set dailies + transcode |
| [Deadline (AWS Thinkbox)](https://aws.amazon.com/thinkbox-deadline/) | Render farm manager. Free since v10.1.23. Deadline 10 in maintenance mode (Nov 2025); AWS pushing managed Deadline Cloud. |  | Free | Render Farm · Free | On-prem render farm management |
| [Diversion](https://www.diversion.dev/) | Cloud version control built for large binary art repositories. | Free tier / paid plans | Free tier | Cloud VCS · Large Binaries | Cloud binary VCS |
| [DoTracking](https://dotracking.kindreddo.com/) | Browser animation production tracker. Episodes, scenes, shot status, revisions. Files stay local. |  | Free | Tracking · Browser | Free animation production tracking |
| [Epic Online Services](https://dev.epicgames.com/en-US/services) | Free multiplayer, matchmaking, voice chat. |  | Free | Free EOS · Matchmaking/Voice | Free multiplayer services |
| [Filestage](https://filestage.io/) | Generic creative review and approval workflow. | Price not recorded | Paid | Review Workflow · Generic | Multi-format creative review |
| [FilmLight Daylight](https://www.filmlight.ltd.uk/products/daylight/) | Dailies and conform sibling of Baselight, from FilmLight. | Price not recorded | Paid | FilmLight · Dailies/Conform | Dailies + conform |
| [Flamenco (Blender render farm)](https://flamenco.blender.org/) | Blender Foundation's free render-farm manager. |  | Open source | Render Farm · Blender | Blender render farm |
| [Flow Production Tracking (Autodesk)](https://www.autodesk.com/products/flow-production-tracking) | Production tracking and review for film/TV/games. Renamed from ShotGrid in March 2024. | <span title="Pricing checked 2026-12-13">$50/mo or $390/yr per user</span> | Paid | Industry Standard · Production Tracking | Studio production tracking and review |
| [Foundry Katana](https://www.foundry.com/products/katana) | Look-development and lighting orchestration tool for film/episodic VFX, scaling to massive scenes via deferred evaluation. | Price not recorded | Paid | Industry Standard · Lookdev/Lighting | Film lookdev and lighting at scale |
| [Frame.io](https://frame.io/) | Adobe-owned review and collaboration platform for video and motion teams. | <span title="Pricing checked 2026-12-13">Free / from $15/mo</span> | Free tier | Adobe · Cloud Review | Cloud review/approval |
| [ftrack](https://www.ftrack.com/en/) | Production tracking and review software for managing tasks, schedules and media in VFX and animation studios. | <span title="Pricing checked 2026-12-13">Review $15/mo, Studio $30/mo per user</span> | Paid | Production Tracking · Pro | Production tracking |
| [Gaffer (GafferHQ compositing)](https://github.com/GafferHQ/gaffer) | Gaffer is a great toolbox, it's a VFX application that enables look developers, lighters, and compositors to easily build, tweak, iterate, and render scenes. |  | Open source | Look Dev · Open Source | Look dev / lighting / compositing |
| [Godot Game Tools](https://viniguerrero.itch.io/godot-game-tools) | Blender addon that eases Mixamo animation import into Godot. |  | Free |  | Mixamo-to-Godot animation import |
| [Golaem (Autodesk)](https://www.autodesk.com/solutions/golaem) | Crowd simulation for Maya. Now bundled into Autodesk Media &amp; Entertainment Collection; built into Maya 2026. | <span title="Pricing checked 2026-12-13">Bundled in Autodesk M&amp;E Collection ($345/mo or $2,790/yr)</span> | Paid | Crowd Sim · Maya | Maya crowd simulation |
| [Hansoft (Perforce)](https://www.perforce.com/products/p4/p4-plan) | Agile PM for games and VFX studios. | Price not recorded | Paid | Perforce · Agile PM | Agile PM for games/VFX |
| [Houdini Engine (SideFX product)](https://www.sidefx.com/products/houdini-engine/) | Procedural generation pipeline for Unreal/Unity/Godot. | <span title="Pricing checked 2026-12-13">$525/yr per workstation</span> | Paid | Procedural Pipeline · Multi-Engine | Procedural pipeline in-engine |
| [Kiosk Library](https://kiosk-library.com/) | Visual asset library that indexes texture, model and HDRI folders and exports assets with renderer-ready materials to Houdini, Blender, Maya, Cinema 4D and Unreal. | Free; Pro $56.20; Studio $147.95 (3 seats) | Free tier | Asset Manager |  |
| [Kitsu (CGWire)](https://www.cg-wire.com/kitsu) | Open-source production tracker from CGWire for managing animation and VFX tasks, assets and reviews. |  | Open source | Open Source · Tracking | Open-source production tracking |
| [Lore (Epic Games)](https://github.com/EpicGames/lore) | Open-source version control system from Epic, built for large binary game assets with chunked storage, sparse workspaces and fast branches; pre-1.0. | Free (MIT) | Open source | Version Control · Rust |  |
| [Massive](https://www.massivesoftware.com/) | AI-driven crowd simulation pioneered on Lord of the Rings; Massive Prime + plugins for Maya/Max. | Price not recorded | Paid | Industry Standard · Crowd Sim | Feature-film crowd simulation |
| [Medieval Fantasy City Generator](https://watabou.itch.io/medieval-fantasy-city-generator) | Browser tool that generates random medieval city map layouts. |  | Free |  | Procedural city map reference |
| [Nakama](https://heroiclabs.com/) | Open-source game server (social, matchmaking, leaderboards). |  | Open source | Social Server · Matchmaking | Social game server |
| [NIM](https://nim-labs.com/) | Studio management for shot tracking, scheduling, bidding, timecards and review. | Price not recorded | Paid | Paid · Production Tracking | Studio production tracking |
| [Open3D](https://www.open3d.org/) | Modern library for 3D data processing. Point clouds, meshes, voxels, reconstruction. |  | Open source | 3D Data Processing · Open Source | 3D data processing (Python/C++) |
| [OpenCue](https://docs.opencue.io/) | Open-source render farm management system, an Academy Software Foundation project. |  | Open source | Render Farm · Open Source | Render farm management |
| [OpenTimelineIO (site)](http://opentimeline.io) | Open-source API and file format from Pixar for exchanging editorial timelines between video and audio tools. |  | Open source | Editorial · Open Source | Editorial timeline interchange |
| [Ornatrix (Ephere)](https://ephere.com/) | Hair, fur, and feather plugin for 3ds Max, Maya, C4D, and Unreal. | Price not recorded | Paid | Grooming · Multi-Host | Cross-host grooming |
| [Pandora](https://prism-pipeline.com/pandora/) | Open-Source Renderfarm-Manager. |  | Open source | Render Farm · Open Source | Indie render farm management |
| [Perforce Helix Core](https://www.perforce.com/products/p4) | Industry standard for large assets (free ≤5 users). | <span title="Pricing checked 2026-12-13">Free for up to 5 users; Cloud $39/mo per user</span> | Free tier | Industry Standard · Free ≤5 users | Large-asset VCS |
| [Photon Engine](https://www.photonengine.com/) | Cloud multiplayer (PUN, Fusion, Quantum SDKs). | Price not recorded | Free tier | Cloud Multiplayer · Unity/Unreal | Cloud multiplayer |
| [Plastic SCM / Unity Version Control](https://unity.com/features/version-control) | Artist-friendly binary version control. | Price not recorded | Free tier | Artist-Friendly · Unity-Integrated | Artist-friendly VCS |
| [Prism Pipeline](https://prism-pipeline.com/) | Animation and VFX pipeline. | Price not recorded | Free tier | Pipeline · Free Core | Indie/small studio pipeline |
| [Qube!](https://www.pipelinefx.com/) | Render farm manager that queues and distributes jobs across Windows, Linux and macOS workers. | <span title="Pricing checked 2026-10-05">Supervisor $500/yr, worker $100/yr</span> | Paid | Paid · Render Farm | Render farm job queuing |
| [Royal Render](https://royalrender.de/) | Per-node render farm manager for VFX/animation pipelines. | Price not recorded | Paid | Render Farm · Studio | Studio render farm management |
| [RV (Autodesk/Tweak)](https://www.autodesk.com/products/flow-production-tracking/rv) | Standard playback and review tool, free for personal use; paid for studios. | Price not recorded | Free tier | Pro Playback · Tweak/Autodesk | Pro image-sequence review/playback |
| [SmartFoxServer 2X](https://docs2x.smartfoxserver.com/ExamplesUnity/introduction) | A SDK for rapidly developing multiplayer games and applications with Adobe Flash/Flex/Air, Unity, HTML5, iOS, Windows Phone 8, Android, Java, Windows 8, C++. | Price not recorded | Free tier |  |  |
| [Sohonet ClearView Flex](https://www.sohonet.com/product/clearview-flex) | Low-latency remote color/review streaming for distributed post. | Price not recorded | Paid | Remote Color · Streaming | Remote color/review streaming |
| [SyncSketch](https://syncsketch.com/) | Autodesk browser-based review and annotation for animation and VFX. | Free / from $17/mo | Free tier | Autodesk · Browser Review | Browser review/annotate |
| [TerraForge3D](https://jaysmito101.github.io/TerraForge3D/) | A procedural terrain generation and procedural modeling toolkit. |  | Open source |  |  |
| [Tik Manager](https://tik-manager.com) | Artist-friendly asset and pipeline manager. | <span title="Pricing checked 2026-12-13">Free (GPL-3.0); optional paid commercial license</span> | Open source | Pipeline · Open Source | Asset/pipeline management for small teams |
| [Tractor (Pixar)](https://renderman.pixar.com/tractor) | Pixar's render queue/dispatch system, bundled with RenderMan licensing. | <span title="Pricing checked 2026-12-13">$100 per license, or included with RenderMan ($595)</span> | Paid | RenderMan · Render Farm | RenderMan-centric farm dispatch |
| [TrueNAS Community Edition](https://www.truenas.com/truenas-community-edition/) | Free OpenZFS-based NAS operating system for building studio file servers with snapshots, replication and SMB shares on your own hardware. | Free | Free | NAS · ZFS |  |
| [Visual Studio (Windows)](https://visualstudio.microsoft.com/es/) | Official supported IDE for Unity in Windows platform. Mac version here. | Price not recorded | Free tier | unity-plugin |  |
| [Yeti (Peregrine Labs)](https://peregrinelabs.com/products/yeti) | Maya plugin for fur, feathers, and procedural instancing. | Price not recorded | Paid | Grooming · Maya Plugin | Hero grooms and procedural instancing in Maya |


<h3 id="mirror-misc-3d-utilities-software" data-mirror="1" tabindex="-1">Misc 3D Utilities Software</h3>
<p class="mirror-provenance">Also in <a href="12-software-reference.md#misc-3d-utilities-software">Software Reference → Misc 3D Utilities Software</a></p>

| Software | Description | Pricing | License | Tags | Best For |
|---|---|---|---|---|---|
| [ArtDeck](https://getartdeck.com/) | Reference boards for images, video, links, and notes. Study tools for value, color, composition, and motion. | $5.99 one-time | Paid | Apple-only · Study Tools | Reference boards and image study |
| [Blockbench](https://www.blockbench.net/) | Free low-poly/voxel 3D modeler. |  | Free | Low-poly · Voxel | Low-poly / voxel modeling |
| [darktable](https://www.darktable.org/) | Open-source RAW photo editor for reference/texture processing. |  | Open source | RAW Editor · Open Source | RAW processing |
| [Dust3D](https://dust3d.org/) | Open-source quick base mesh generation. |  | Open source | Base Meshes · Open Source | Base mesh generation |
| [Fabric](https://fabric.graphics/) | Node-based visual programming environment and renderer for creative coding on Apple platforms, built as a Quartz Composer successor. | Free | Open source | Node-Based · Quartz Alt |  |
| [Gaea](https://quadspinner.com/) | Terrain generation tool (free community edition). | <span title="Pricing checked 2026-12-13">Free Community edition; Indie $99, Professional $199 perpetual</span> | Free tier | Terrain Gen · Free Community | Terrain generation |
| [glChAoS.P](https://github.com/BrutPitt/glChAoS.P) | RealTime 3D Strange Attractors scout on GPU. |  | Open source | Strange Attractors · GPU |  |
| [HDR Light Studio](https://www.lightmap.co.uk/) | Interactive HDRI editing and relighting tool for 3D. Bridges to Maya, 3ds Max, Houdini, Cinema 4D, Modo, Blender. | Price not recorded | Paid | HDRI Editor · DCC Bridges | HDRI relighting in 3D |
| [Hesiod](https://github.com/ottolink-dev/Hesiod) | Free open-source node-based procedural terrain/heightmap generator. |  | Open source | Terrain Gen · Node-based | Procedural terrain |
| [IFS Renderer](https://ifsrenderer.z97.io/) | Free GPU-accelerated fractal renderer with HDR/EXR export. |  | Free | Fractals · HDR/EXR | Fractal rendering |
| [Instant Terra](https://www.wysilab.com/) | Node-based terrain generator with real-time preview, erosion and Unreal and Houdini plugins. | From $149 perpetual | Paid | Paid · Nodes | Node-based terrain |
| [Isadora](https://troikatronix.com/) | Node-based real-time media and show control software for live performance. | <span title="Pricing checked 2026-10-05">$199/yr or $725 perpetual</span> | Paid | Paid · Show Control | Live performance media |
| [JanusVR](https://janusvr.com/) | Webpages as collaborative 3D webspaces interconnected by portals. |  | Open source |  |  |
| [KodeLife](https://hexler.net/kodelife) | Real-time shader editor supporting GLSL, HLSL, and Metal, with a UI for creating and testing shaders. | <span title="Pricing checked 2026-12-13">One-time license; unrestricted trial download</span> | Paid |  |  |
| [MeshLab](https://www.meshlab.net/) | Open-source mesh processing, essential for photogrammetry cleanup. |  | Open source | Mesh Processing · Photogrammetry | Mesh processing |
| [NAP](https://nap-framework.tech/) | Open source C++ platform for real-time control and visualization, with a Vulkan renderer. Built for professional installations. |  | Open source | Framework · Vulkan |  |
| [OBS Studio](https://obsproject.com/) | Free screen recording/streaming. Essential for tutorials. |  | Open source | Recording · Streaming | Screen recording, streaming |
| [Photopea](https://www.photopea.com/) | Free browser-based Photoshop alternative with full PSD support. |  | Free | PSD · Browser | Quick PSD editing |
| [Pixie](https://github.com/blkdev2/pixie?tab=readme-ov-file) | Pixie is a photorealistic renderer that uses a Pixar's RenderMan-like interface. |  | Open source | RenderMan-like · Renderer |  |
| [Plasticity](https://www.plasticity.xyz/) | NURBS/CAD-style modeler tuned for artists and concept work; perpetual license w/ 12-month maintenance. | <span title="Pricing checked 2026-12-13">Indie $175, Studio $299 perpetual</span> | Paid | NURBS · Concept/Hard-Surface | Hard-surface concept, product design |
| [Polygonjs](https://polygonjs.com) | Node-based WebGL design tool, used for procedural geometry, particles, materials. | Price not recorded | Free tier |  |  |
| [Processing](https://processing.org/) | Open-source software sketchbook and Java-based language for coding in the visual arts, with built-in examples to run and modify. | Free | Open source | Java · Creative Coding |  |
| [PureRef](https://www.pureref.com/) | Floating reference canvas. Standard for artists. | Price not recorded | Free tier | Pay What You Want · Std Artist Tool | Reference canvas |
| [ShareX](https://getsharex.com/) | Free Windows screen capture with recording and annotation. |  | Open source | Screen Capture · Windows | Screen capture, annotation |
| [shoebot](https://shoebot.github.io/) | Python creative-coding environment for vector graphics and animation. |  | Open source | Creative Coding · Python |  |
| [Storm HydroFX](https://storm-vfx.com/) | Real-time liquid and fluid simulation tool. | Price not recorded | Paid | Fluids · FX | Fluid simulation |
| [Structure Synth](https://structuresynth.sourceforge.net/) | Generates 3D structures from a design grammar. |  | Open source | Generative · 3D Structures |  |
| [Synesthesia](https://synesthesia.live/) | Audio-reactive VJ software built on GLSL scenes. | <span title="Pricing checked 2026-10-05">From $199 perpetual</span> | Paid | Paid · VJ | Audio-reactive visuals |
| [Terragen](https://planetside.co.uk/) | Procedural terrain, atmosphere and cloud generator and renderer for photoreal landscapes. | <span title="Pricing checked 2026-10-05">Free non-commercial, Pro $199 perpetual</span> | Free tier | Freemium · Landscapes | Photoreal landscape renders |
| [tlRender](https://github.com/grizzlypeak3d/tlRender) | Timeline render, is an early stage project for rendering editorial timelines. |  | Open source | Timeline · Editorial |  |
| [VDMX6](https://vidvox.net/) | macOS app for live visuals and VJ performance, with a Plus edition that adds Vuo and TouchDesigner support. | $199.99; VDMX6 Plus $349 | Paid | VJ · Live Visuals |  |
| [VNyan](https://suvidriel.itch.io/vnyan) | Take your 3d VTubing to the next level. |  | Free | VTubing · Free | 3D VTubing |
| [Vuo](https://vuo.org/) | Real-time visual programming app for interactive installations, live performance visuals and digital media. | Community Edition free; Vuo Pro $299.99 | Free tier | Node-Based · VJ |  |
| [vvvv](https://vvvv.org/) | Visual live-programming environment on .NET for real-time graphics and installations. |  | Free, non-commercial | Non-Commercial · .NET | Real-time installations |
| [World Creator](https://www.bitethebytes.com/products/world-creator) | GPU terrain generator with erosion, water and snow simulation, scattering and a path tracer. | Individual $149 perpetual or $99/yr | Paid | Paid · GPU | Terrain generation |
| [Zdog](https://zzz.dog/) | Pseudo-3D engine for canvas and SVG. |  | Open source | Pseudo-3D · Canvas |  |

---

[← AI &amp; Machine Learning for CG](09-ai-ml-for-cg.md) · [All sections](../README.md#tools-pipeline--utilities) · [Learning, Community &amp; Industry →](11-learning-community-industry.md)
