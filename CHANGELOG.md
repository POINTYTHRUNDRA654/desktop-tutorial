# MOSSY.SPACE Changelog

## [6.0.19] — 2026-12-15

### Fixed

- Brain B updates no longer stop with "EPERM, Permission denied" after the download. The updater deleted the old Brain B folder the moment it asked Brain B to close, while Windows still held its files. It now waits for Brain B to exit (and also stops a Brain B left running from the install folder), retries the delete while Windows releases the files, and starts Brain B again afterwards, whether the update worked or not. A failed update had left Brain B stopped until Mossy was restarted.

## [6.0.18] — 2026-12-15

### Added

- Bundled Blender add-on 5.7.0: sidebar in working order (11 numbered stages, compact view, merged same-job buttons, nothing removed), guided tutorial, Inspect Mesh, wind and collision chosen from the mesh type, gentler wind on solid 3D plants (0.08, tested in game), Large Mushroom collision type, single-plant LODs stay 3D, Rigid Sway on the selected mesh, install buttons in the AI panels, UModel found on any drive.
- Brain B 1.2.14 (7 verified entries): consolidated Fallout 4 Blender asset sources, export and collision modes, game mesh presets and procedural skeletons; keeping textures fitted during repeated decimation and resetting the saved source; inspecting plant geometry and choosing wind (solid 3D plants 0.08); the 5.7 numbered sidebar, tutorial and case report; Collision Auto and the Large Mushroom type.

### Fixed

- Local builds (build-nvidia.ps1) now fetch the latest Blender add-on before packaging; they had kept shipping add-on 5.1.0.

## [6.0.17] — 2026-12-11

### Added
- **Brain B 1.2.13: 40 new checked answers**, listed below.
- Brain B guidance on measuring local triangle compression and area loss in posed Fallout 4 creatures.
- Brain B guidance on comparing Fallout 4 plant NIF root flags, shader flags and vertex wind after a Blender export.
- Brain B guidance on comparing UV drift and tangent handedness after reducing an embedded Fallout 4 tree.
- Brain B guidance on fixing doubled DDS suffixes in Fallout 4 NIF texture sets and BGSMs.
- Brain B guidance on transferring all four Fallout 4 plant maps onto replacement UVs with tangent-space normal conversion.
- Brain B guidance on localized texture and glow retouches using existing Fallout 4 plant UVs.
- Brain B guidance on isolating Creation Kit static NIF preview crashes with a vanilla control in Model Data.
- Brain B guidance on verifying scoped Fallout 4 interior imports, reciprocal elevator links and installed dependencies.
- Brain B guidance on transferring GLB vertex color and detail normals to existing Fallout 4 wall UVs.
- Brain B guidance on using ground decal maps on solid wall prefabs without changing their UV layout.
- Brain B guidance on fitting a custom creature to the stock feral ghoul rig and verifying its jaw and eye weights.
- Brain B guidance on recovering Meshy surface detail after decimation and adding a custom feral ghoul alongside existing actors.
- Brain B guidance on adding exterior encounter spawns alongside a cell overhaul.
- Brain B guidance on diagnosing a model-load crash with conflicting NIF and BGSM cubemap settings.
- Brain B guidance on merging an actor and its skin and placements into an existing light Fallout 4 plugin.
- Brain B guidance on adjustable proportions with a stock skeleton and on correcting mushroom cap and stalk weights.
- Brain B guidance on validating a normal projection against actual loop triangles on a mixed-face UV atlas.
- Brain B guidance on making custom feral ghoul skins legendary only where the matching vanilla ghoul is (measured in Fallout4.esm).
- Brain B guidance on writing references into a light (ESL) plugin from an xEdit script.
- Brain B guidance on using a projected high-to-low normal bake at full strength.
- Brain B guidance on why Blender's Fill Holes fills every UV seam on a NIF-imported mesh.
- Brain B guidance on the mirrored, stacked arm and leg UVs of the stock feral ghoul body.
- Brain B guidance on fixing a shattered Meshy UV layout on an already rigged creature.
- Brain B guidance on the DDS formats Fallout 4's own textures use (BC5 normal and specular).
- Brain B guidance on judging normal map strength in game rather than in a Blender render.

### Changed
- **Bundled Blender add-on is 5.6.1.** One collision hull per loose piece (no invisible wall between separate pieces); stalk + leaf-blade plants get hulls on the stalk and blade roots only; new setting 'My models are built in metres' keeps models 20 m and larger at their real size; export removes empty switch nodes (Creation Kit crashed loading a plant that had one); one-hull-per-piece collision keeps the collision's Havok material instead of Plastic.

### Fixed
- Brain B knowledge build no longer stops on entries whose source-file list is empty (ChromaDB rejects empty list metadata).

## [6.0.16] — 2026-12-04

### Added
- **Brain B 1.2.12: 44 new checked answers**, listed below.
- Brain B guidance on painting wind on a tree whose trunk and fungus head are separate meshes.
- Brain B guidance on checking head-first forward plant collapses, rebound, and harvest-pocket occlusion in Blender.
- Brain B guidance on checking vine-tip attachment nodes and inherited scales in a flat Fallout 4 animation NIF.
- Brain B guidance on stationary Fallout 4 turret behavior and verifying HKX round trips.
- Brain B guidance on verifying a grounded plant death pose and separate harvest controls in Blender.
- Brain B guidance on checking Fallout 4 plant contact against a skinned, game-scale human reference.
- Brain B guidance on measuring first-person camera clearance, lip contact and crown-leaf penetration in Blender.
- Brain B guidance on checking plant animation arcs with Blender bone-tail motion paths and rendered contact sheets.
- Brain B guidance on measuring planted creature skin and root-tip travel and checking jaw closure at HitFrame.
- Brain B guidance on checking a solo Fallout 4 creature IDLE and sampling a scripted contact timeline from the skinned Blender mesh.
- Brain B guidance on pairing Fallout 4 lead and victim HKXs and checking creature reach in Blender.
- Brain B guidance on matching Fallout 4 creature HKX transition poses and verifying exported clip endpoints.
- Brain B guidance on preserving exact subframe HKX annotations during Fallout 4 creature animation export.
- Brain B guidance on direct Fallout 4 HKX round-trips in Blender and using clay renders and measured UVReady rebakes for low-poly detail, plus a tread-height check for reduced stair meshes and guidance for repairing rock-shell cuts and painting alpha gaps on fused leaf blades.
- Brain B guidance on checking roughness-derived gloss padding in Fallout 4 DDS mipmaps.
- Brain B guidance on comparing interior gaps in reduced organic meshes and building and verifying an open hollow mushroom cap within a triangle budget.
- Brain B guidance on baking a native 8K Cycles atlas in padded tiles when a single bake runs out of memory.

### Changed
- **Bundled Blender add-on is 5.6.0.** Rigid Sway (vanilla Idle loop) with Keep still; Build Game-Ready Hero organic / Keep openings; wind for trees whose trunk and head are separate meshes; a mesh with painted wind and Tree_Anim gets its own _Wind.bgsm (fixes half-missing leaf cards); BSX flags from file contents; _Wind.bgsm copies keep every setting; quote marks in texture paths; collision body index with older PyNifly.

## [6.0.15] — 2026-11-26

### Added
- **Brain B 1.2.11: 12 new checked answers.**
  - **Grass models that crash the game** when you get near a region (a bush or other nested object inside a grass NIF; what vanilla grass models look like).
  - **Collision in the wrong place** (hulls built from a shape's raw vertices instead of its world position) and collision copied from a bigger model.
  - **Dark texture bakes** of imported Fallout 4 meshes in Blender (PyNifly's material feeds the specular map into Metallic), and **merging several meshes into one texture** by baking.
  - **Which UV unwrap tool to use**, measured on a real mesh (UVReady, UVgami, Smart UV Project and the add-on's UV Kit).
  - **Texture paths in NIF vs BGSM files** (checked on every vanilla NIF), **raw NIF UV direction**, and **which NIF tangent field holds which direction** (checked on vanilla meshes).
  - **Single-triangle grass cards** that show cut-off or repeated plants.
  - The Blender add-on's **Build Game-Ready** and **Hunyuan3D Image to Mesh** (which picture to use, how long it takes, why only the front gets a texture), and Mossy's **AI Image Studio**.

### Changed
- **Bundled Blender add-on is 5.5.6.** Hunyuan3D Image to Mesh finishes with a texture and runs on your spare graphics card; optional MeshLab simplifier for LODs; re-exported NIFs keep their shader animations.

## [6.0.14] — 2026-11-20

### Added
- **AI Image Studio: two new local image engines.** Z-Image-Turbo (spells text right; posters, signs, concept art) and FLUX.2 [klein] 4B (most realistic surfaces), both Apache-2.0 and free for any use. Generate offers SDXL, Z-Image or FLUX.2 klein; the Models tab downloads their files.
- **Make Seamless:** turns a texture into one that tiles. Only the seams are repainted; every other pixel stays exactly yours. Shows the seam strength before and after and a 2x2 tiled preview.
- **Edit texture:** describe a material change (wetter, older, mossier) and FLUX.2 klein keeps the layout. "Keep real photo detail" puts the photo's own grain and scratches back at 2048 or full size.
- **My texture library:** add your texture folders (photo libraries, your own mods, the textures you unpacked from Fallout 4) and pick from them in Edit and Seamless, DDS included. Every texture is sorted by what may be shipped (CC0, your own work, Fallout 4 game files, check licence, unknown), with a warning on anything that is not safe to put in a released mod, and a "not for shipping" list you can save. Nothing in your folders is changed.

### Changed
- **Mossy no longer slows your PC down.** While idle, Mossy used to start dozens of small programs every minute (a PowerShell plus a C# compile every 5 seconds, tasklist and nvidia-smi checks). One helper that stays running now answers those questions in milliseconds, tool checks share one answer, the unused system-metrics poller only starts when something asks for it, and Brain B runs at below-normal priority.
- **Mod Organizer is now really detected as running** (the old check timed out before it answered).
- **Screen Awareness is off every time Mossy starts** and only runs after you press Turn on in Settings.
- **Bundled Blender add-on is 5.5.5** (Blender 5.3 fixes).

## [6.0.13] — 2026-11-19

### Added
- **Brain B 1.2.10: Mossy knows the Creation Kit editor itself.** Every main-menu command and its keyboard shortcut (File, Edit, View, World, NavMesh, Visibility, Character, Gameplay, Help), the Render Window keys and right-click menu, and the full list of windows, read from the Creation Kit program itself, plus 205 more Creation Kit wiki pages about the editor (Render Window, Object Window, Cell View, every record's editor window, Landscape Edit, navmesh, tutorials). Short checked how-tos: light master (ESL) conversion and compacting, collision view, precombines and previs, packing an archive, navmesh, layers, terrain, compiling scripts.
- **xEdit (FO4Edit):** loading plugins and reading the window, conflicts and the colour legend, building a patch by hand, Quick Auto Clean, Check for Errors and masters, FormIDs, ESL compacting and its dangers, merging, splitting and comparing plugins, ModGroups, every command-line switch, how scripts run and which script functions really exist (several are missing or wrong in the bundled xEditAPI.pas), and building a whole mod as one ESP from vanilla assets. Checked against xEdit 4.1.5f's own source and help, and tested by building a small mod with xEdit scripts.
- **Navmesh after terrain edits** (floating or buried navmesh, how to rebuild without deleting vanilla navmesh records, navmesh on river beds), **rigid idle-loop sway** for 3D plant parts that "breathe" in the wind, the Creation Kit crash **"Sequence already has an owner"**, and **Nexus Mods' AI disclosure** rules.
- **AI disclosure reminder:** when Mossy helps you make something with AI (AI meshes, textures, upscales, voices, or code and text written with her help), she reminds you once to list it on your mod page, explains the Nexus Mods labels (AI-Generated Content, AI Media, AI Assisted) and offers to draft the statement.

### Changed
- **Bundled Blender add-on is 5.5.4** (Build Game-Ready (Vanilla Style), tree-shape LODs, LOD and export fixes).

## [6.0.12] — 2026-11-17

### Added
- **Brain B 1.2.9: 30 new verified Blender and Fallout 4 entries** (2 more reworded). Wind on plants and trees: in the vanilla game 3D parts stay still and only flat leaves move (measured on all 325 vanilla wind models); thin 3D stalks may bend like the vanilla kelp; plants that go invisible or black after wind is added; a retextured vanilla bush whose pieces come apart in the wind gets the vanilla wind back; small pieces that "breathe". Collision: one hull per plant and never on leaves, mushroom stems and caps, collision on scaled nodes, hulls with missing sides, doubled collision after re-export, roots that block the path, AI skins over buildings with clear doorways, duplicate NavCut names. Also tree LODs like the pre-war trees, leaf cards, texture holes along painted edges, and the Blender add-on's Skin Builder, Tree Tools and Auto-Repair.

### Changed
- **Bundled Blender add-on is 5.5.3** (Skin Builder, Tree Tools, wind and collision fixes).

## [6.0.11] — 2026-11-12

### Changed
- **Web search only when you ask.** Searching the Fallout wikis, Wikipedia or DuckDuckGo sends your question to those sites, so Mossy now does it only when your message asks to go online (for example "search online", "look it up online", "check the web"). Before, she also searched on her own when the local AI said it could not go online, and the AI could call its search tools on any question. Now she answers from what she knows and offers: say "search online" and she checks. The AI's instructions were updated to match, and it is told never to claim it searched when it did not.

### Removed
- **Cloud Sync page.** It was a demo filled with invented collaborators, changes, conflicts and versions and an invite link that did not exist; nothing behind it worked.
- **Plugin Manager's invented parts.** The marketplace listed two plugins that do not exist (with made-up downloads and ratings), "installing" one only recorded it without downloading anything, "Update" only changed the version number, and a telemetry switch claimed to send usage analytics although nothing was ever sent. The marketplace tab, the update button, the marketplace sources and the telemetry switch are gone; installing a plugin from its folder, enabling, disabling and uninstalling work as before.

## [6.0.10] — 2026-11-12

### Fixed
- **Universal edition: the Blender add-on download works again.** The 6.0.9 Universal installer was built without the bundled add-on zip ("Blender add-on ZIP not found"). The Universal build now rebuilds the app after the add-on zip is made, the same way the NVIDIA build always did, so the zip is packed into the app itself.

## [6.0.9] — 2026-11-12

### Changed
- **Installers about 40% smaller** (NVIDIA 177 MB instead of 293 MB, Universal 172 MB instead of 290 MB; installed app 600 MB instead of 826 MB). Nothing Mossy uses was removed:
  - an unused 26.7 MB avatar picture that was packed three times, and an unused JPG copy;
  - the `public` folder, which was packed into the app a second time (the app reads its own built copy) and a third time beside it (the guide screenshots and avatars are no longer duplicated there; the knowledge files, icons and helper pages stay);
  - the raw packages of the interface (icons, 3D, charts, page router and others), which were shipped next to the interface code that already contains them, plus packages nothing in Mossy loads (browser automation, a database driver, web-server packages).
  - Checked by opening all 194 pages of the new build and of 6.0.8 with an empty profile: same content, no errors in either; the Blender add-on download, PDF reading, the guide screenshots and the ENB Specular Fix work the same.
- **Bundled Blender add-on is 5.5.2** (the in-app add-on download now gets the latest release).

### Fixed
- The installers' Windows file description said "Mossy Universal v6.0.0" (also on the NVIDIA installer); it no longer names a version or edition.

## [6.0.8] — 2026-11-12

### Added
- **ENB Specular Fix** (Textures & Materials). Older texture mods often saved their specular maps (_s) with a cut-out mask in the alpha channel. ENB Complex Parallax reads that alpha as a height map (only exactly 255 means off), so surfaces smear and stretch toward the camera. The new tab:
  - scans one mod, or every mod in a Mod Organizer mods folder, and lists every specular map that is not BC5;
  - re-saves them as BC5 like the vanilla game (shine and smoothness kept, no alpha), including the ones inside texture BA2 archives (only the specular maps are pulled out, with BSArch from xEdit);
  - writes the copies to a new folder "<mod> - ENB Specular Fix" next to each mod, with a log and install notes; the original mod is never changed;
  - checks every output (BC5, same size). Tested on a 3.9 GB texture archive from 2021: 952 of 952 maps in about 2 minutes, shine and smoothness changed by about 1/255.
- **Brain B 1.2.8: new verified entries**, each checked against the game files, real logs or real runs:
  - Particle effects (how vanilla systems are built, recipes for fire, smoke, sparks, steam, blood, dust and energy), the 72 cube maps and reflections, and effect records.
  - The animation system (race to behavior graph to clips), a creature reference (bones, speeds, attack events) and a checklist for custom animations.
  - Traps: how triggers and traps work, the model contract, and every vanilla trap type with its numbers.
  - Survival diseases: the risk pool, every source, the six diseases and their cures.
  - The wind format per plant type, game material and texture rules per slot, and the 0-byte NIF from a full drive.
  - Old texture mods: what to check, upscaling without damaging normal and specular maps, and fixing ENB parallax smearing by removing the specular alpha.
  - Trees whose leaves are part of the trunk mesh: vanilla-style collision (hulls on the trunk only) and wind (by distance from the trunk).
  - Blender export lessons: collision on plants inside a model that already has collision, collision landing beside the mesh, squeezed or lost UVs, decal fade edges, emissive colour with a BGSM, plants vanishing after adding wind, export dropping pieces, the glow texture path, loose LOD pieces and the cliff vanishing from LODs.
  - Brain B's check now passes 135 of 135.

### Fixed
- **Texture Guide**: vanilla normal (_n) and specular (_s) maps are BC5 (7,022 of 7,066 and 8,709 of 8,772 in the game plus DLC), not DXT5; ENB parallax height lives in the specular map's alpha, not in a separate _h file.

## [6.0.7] — 2026-11-09

### Added
- **Brain B 1.2.7: twelve new verified entries**, each checked against the game files, real logs or real runs:
  - Realistic NPCs: reading f4se.log to see which plugins really load (and "no version data"), which mods work on game 1.11.240, LooksMenu BodyGen templates and their syntax (including random slider ranges), Diverse Bodies Redux's requirements, tint sizes, and Mod Organizer priority.
  - LooksMenu tattoos: body tattoo packs versus face tattoos (and why a face-tattoo mod can override LooksMenu Customization Compendium), and adding a tattoo overlay to an NPC from Papyrus with the LooksMenu Overlays API.
  - The Creation Kit crashing at startup with "Bad inflate 4294967293" / "inflate ... -3" / "Not a NIF file": caused by Faster Archives' LZ4-repacked archives; untick "Faster Archives - Repacked" (not only Faster Archives) for the Creation Kit.
  - How Faster Archives works and how to read its log to see whether it speeds anything up; Faster Decompression standing down next to Addictol.
  - f4se.log "couldn't load plugin 1114" on many plugins at once (game closing on start): reinstall Address Library.
  - Plants that show only their top half (or a wireframe bottom) after adding wind: vertex alpha without the material's Tree flag and the NIF's Tree_Anim flag, with the vanilla flag survey and the NifSkope fix.
  - Fallout 4 object LODs: vanilla naming and folders, no wind or glow on LOD materials, one LOD set per model, and the Blender add-on's "LODs for Each Selected Mesh" / "One LOD for Selected (Merged Model)" buttons.
  - Brain B's check now passes 94 of 94 (the 79 earlier questions plus 15 new ones).

## [6.0.6] — 2026-11-05

### Added
- **Crash Log Analyzer reads CEF (Commonwealth Engine Fixes) crash logs** (CEF-Crash-<date>_<time>.log): game version, exception, crash location, thread and memory, flags crashes inside CEF's FCStruct2/FCShadow2 or in game functions CEF hooks (with how to test with it switched off), and warns when two crash loggers are loaded (CEF only steps aside for Buffout4.dll, not Addictol's crash logger). Format taken from CEF's published source; 5 unit tests.
- **Brain B 1.2.6: nineteen verified entries on Fallout 4 meshes, UVs, textures, console Creations and CEF.** Ten on meshes and UVs, from the Blender add-on 5.4.8 work and checked against the game files and real Blender runs:
  - Havok collision materials: the ID is a CRC32 of the MATT record name (Stone, Metal, Wood...), where it sits in the NIF, and why PyNifly exports sound like plastic.
  - Fallout 4 NIF basics that differ from Skyrim: header 20.2.0.7 / 12 / 130, NiNode root, BSXFlags 130 with collision, the 65,535-vertex limit per shape.
  - Normal maps are DirectX style (green down): fixing bumps that look like dents.
  - Hard edges that come out rounded in game (one normal per NIF vertex), and the SSF segment path that must be Data-relative.
  - Vanilla texel density per category (weapons 4,323 px/m down to rocks 358 px/m).
  - Turning AI-generated or high-detail meshes into game meshes, unwrapping with the fewest UV islands for repainting, re-baking after the UVs change, and QuadriFlow's script traps.
  - The add-on's new Mesh Shaper tools, and where to get RetopoFlow safely.
- **Eight verified entries on textures and console Creations:**
  - The 2026 console rules: PlayStation Creations accept custom .nif/.dds and archives since August 18, 2026; Xbox uploads up to 2 GB; Creations storage of about 15-16 GB on Xbox One, PS4 and PS5 and up to 100 GB on Xbox Series X|S (from Bethesda's patch notes).
  - Texture memory at 4K, 2K and 1K for BC1/BC5/BC7, and what vanilla uses (scan of all 48,852 vanilla DDS files).
  - Making 1K and 2K textures look close to 4K: texel density, BGSM tiling (UV scale and offset), trim sheets, BC5 normal and specular maps, downscaling and mipmaps.
  - Specular map channels: red is specular strength, green is gloss, blue and alpha unused, checked by disassembling the game's own shaders.
  - Good specular and gloss values per surface type (plants, creatures, rock, wood, metal, cloth), measured from vanilla _s maps.
  - texconv settings for Fallout 4 DDS: formats, full mipmaps, sRGB handling, and keeping alpha edges on cutout leaves.
  - The Blender add-on's Texture Helpers (5.4.9): upscaling and enhancing textures that exist only inside Blender, and the Real-ESRGAN "models" folder error and fix.
  - Making a mesh's texture photo-realistic in a chosen style with local AI (multi-view ComfyUI with ControlNet and IP-Adapter, projected back onto the UVs), and what does not work.
  - Commonwealth Engine Fixes (CEF): what its plugins do, the exact game version they patch, the F6/F7 toggles, what "unexpected bytes ... not installing" means, and using it with Addictol or Buffout 4 (from its source code).
  - Brain B's check now passes 79 of 79 (the 55 earlier questions plus 24 new ones, all answered confidently).

## [6.0.5] — 2026-11-04

### Added
- **Screen Awareness works locally.** Its vision check used to stop with "Vision recognition needs a cloud model". It now sends the screenshot to your own Ollama model that can read images: your chat model if it can, otherwise the best one installed (qwen3.5:9b first). Nothing leaves your PC. If Ollama is not running or no installed model can read images, the check says so and names the model to install.
  - The model is told which program is in front (for example "the Fallout 4 Creation Kit") instead of guessing. Every local model tested misnamed the Creation Kit at least once (as FOMOD or Mod Organizer 2) when asked to identify it.
  - Creation Kit screenshots come with a note that the flat coloured triangles over the ground are navmesh: no local model tested recognised navmesh on its own, even when told it was the Creation Kit.
- **Brain B 1.2.5:** a verified entry on running Papyrus code after a delay: StartTimer/OnTimer (and the game-time versions, and CancelTimer), with a working example. It also says that Skyrim's RegisterForSingleUpdate does not exist in Fallout 4. Checked against the game's own ScriptObject.psc and the real Papyrus compiler; Brain B's check passes 55 of 55 (the 53 earlier questions plus 2 timer questions).

### Changed
- **qwen3.5:9b is now the recommended and default local model** (new installs, the hardware check, and the order Mossy tries models), ahead of gemma4:12b. Tested on 2026-11-04 on a PC with two 8 GB RTX 2070s, thinking off as Mossy calls them:
  - Teaching with Brain B's facts (SEQ files, ESL limits, Papyrus timers): both 9 of 9.
  - Tool calls through Ollama: qwen3.5:9b 12 of 12, gemma4:12b 8 of 12 (asked for three actions at once, it did only the first).
  - Reading three real screenshots (Blender, the Creation Kit, Mossy's own hubs): qwen3.5:9b 17 of 22, gemma4:12b 14 of 22. Also tested and not chosen: Qwen3-VL 8B (13), Ministral 3 14B (15), GLM-4.6V-Flash (13), GUI-Owl 1.5 8B (11), NVIDIA Nemotron 3 Nano Omni (6; llama.cpp gives it too few image tokens to read on-screen text).
  - qwen3.5:9b is about 6.6 GB against about 12.5 GB, so one copy serves chat, Brain B and Screen Awareness without Ollama swapping models.
  - If you already use gemma4:12b, Mossy keeps using it until you change the Ollama chat model in Settings (`ollama pull qwen3.5:9b` first).

## [6.0.4] — 2026-11-03

### Added
- **Brain B 1.2.4: seven verified entries on Blender assets for Fallout 4**, from work on the Blender add-on (5.4.5) and checked against the game files, real exports and Creation Kit tests:
  - Distant LOD: how LOD meshes are named and stored, vanilla triangle budgets (measured across 900 vanilla LOD meshes), attaching them with Has Distant LOD, and why a copied vanilla LOD STAT shows an empty preview (Is Marker).
  - Why decimated LODs of many-piece plants and buildings fall apart, and the solid-shell method that keeps the shape.
  - texconv makes PNG/TGA textures darker when converting to DDS unless `-srgb` is used.
  - Leaf cards: alpha cutout and two-sided in the NIF, the .bgsm and Blender (PyNifly's material layout).
  - Two collision exports that crash the Creation Kit, and the fixes.
  - The add-on's start-up panel error, and recovering textures that older add-on versions unplugged.
  - Brain B's check now passes 53 of 53 (the 45 earlier questions plus 8 new ones).

## [6.0.3] — 2026-11-01

### Fixed
- **Brain B 1.2.3: two questions Mossy could not answer now have verified entries.** "How do I get the name of an actor or object in Papyrus?" and "How do I make an object disappear without deleting it?" failed in every retrieval test, including trials of a different embedding model (nomic-embed-text, tested and not adopted: it scored the same, 43 of 45) and the reranker, because the answers were never among the candidates.
  - Names: vanilla Fallout 4 Papyrus cannot return a name as text. GetName, SetName and GetDisplayName are F4SE additions (checked in the game's own script sources), so using them makes a mod require F4SE. Without F4SE, a name can be shown with an `<Alias=...>` tag in a Message whose owner quest has that alias, as 50 of the 51 vanilla messages that use alias tags do.
  - Disable(abFadeOut) and Enable(abFadeIn) hide and restore an object; IsDisabled() checks it; Delete() only flags a reference for deletion; DisableLinkChain/EnableLinkChain work on a linked set. From the vanilla ObjectReference script source.
  - Brain B's 45-question check now passes 45 of 45 (43 before).

## [6.0.2] — 2026-10-29

### Fixed
- **Mossy said CKPE was not installed when it was.** The Creation Kit environment check looked for CreationKitPlatformExtended.dll and .ini, which CKPE 0.6 and later no longer ship (they install ckpe_loader.exe, CKPE.dll, CKPE.Fallout4.dll and CreationKitPlatformExtended.toml), so a current CKPE showed as missing.
- **Corrected CKPE advice, checked against CKPE's own source code** (github.com/Perchik71/Creation-Kit-Platform-Extended):
  - One current CKPE build supports every Fallout 4 Creation Kit: 1.10.162 (OG), 1.10.943, 1.10.982 (NG), 1.11.137, 1.11.240 and 1.11.246. Mossy taught "0.3 for OG, 0.5 for NG, 0.7 for 1.11"; there is no 0.7.
  - CKPE has no navmesh crash fix and no "5-second save lag" fix. Its memory work replaces the Creation Kit's memory manager rather than "patching leaks".
  - Settings Mossy recommended that do not exist were removed: [Main] bLogFile, [Rendering] bFixRenderWindowCrash, [Papyrus] bExternalEditor and iMaxUmbraBakeThreads. "Ran out of Reference Handles" points to CKPE's real bBSPointerHandleExtremly setting instead.
  - The CKPE log is Fallout 4\Logs\CKPE\CreationKitPlatformExtended.log (and ckpe.log when enabled), not %LocalAppData%.

### Added
- **CKPE Setup in CK Tools Hub > CKPE Diagnostics.** Reads your installed CKPE: its version, your Creation Kit version (from CreationKit.exe), whether CKPE's address library for that version is in CKPEBins (without it CKPE cannot patch the CK), and every setting in CreationKitPlatformExtended.toml with what it does and its default. Problems are listed in plain words, for example a missing address library, CKPE's log file output being off, or the precombine patch being forced on (CKPE says it harms previs).
- When you ask Mossy about the Creation Kit, she now gets this setup as context and can answer about your own install.
- **Brain B 1.2.2**: 9 new verified entries on CKPE (installing it, which version, the address library, logs and crash dumps, precombines and previs, saving .esm masters, faster loading, which crashes it fixes, the reference limit). Each records the CKPE source file it was checked against.

## [6.0.1] — 2026-10-27

### Fixed
- **Mossy stopped answering unless Lemonade Server was running.** Since 6.0.0 every chat is answered on your PC, and most messages give Mossy tools to use. Those messages could only be answered by Lemonade, so with Lemonade closed she replied "Lemonade Server isn't running" even when Ollama was running with suitable models installed. She now answers through Ollama too.
  - Order: Ollama with its best tutoring model first (gemma4:12b, then qwen3.5:9b), then Lemonade, then any other Ollama model that can use tools. If none of them is running, she says so and names both.
  - Mossy asks Ollama which installed models can use tools instead of assuming. Many popular models (for example gemma2 and llama3) cannot. Your own Ollama chat model is used when it can.
  - Thinking is switched off for these calls. Thinking models (gemma4, qwen3.5) otherwise spent Mossy's whole answer allowance on hidden reasoning and replied with nothing; with it off they always answer and still use tools when asked.
  - How the order was chosen: real beginner questions (ESL plugins, precombines and previs, quests on existing saves), each answered with Mossy's Brain B knowledge and checked against the correct answers, plus a plain question that must not trigger a tool and a request that must. **gemma4:12b** got the key ESL fact right (light plugins don't use one of the ~255 load-order slots) where qwen3.5:9b taught the opposite; both used tools correctly. Lemonade's Qwen3-4B was about twice as fast but confidently taught wrong facts. llama3.1:8b answered a plain question with a tool call and mistral:7b skipped a requested one, so both are last resorts.
  - No model tested got all three questions right, even with Brain B's knowledge (none mentioned the SEQ file a Start Game Enabled quest needs; Brain B's knowledge base has no entry for it yet). Without Brain B's knowledge every model got them wrong, so keep Brain B running for teaching.
- **Mossy's local models now actually receive her instructions and Brain B's knowledge.** Every message used to send the local model the full prompt built for large cloud models (180,000 to 390,000 characters). Ollama kept only the last ~4,000 tokens of it, so Mossy's teaching rules and most of the knowledge Brain B found for the question were cut off before the model saw them. Local models now get a compact prompt built for an 8,192-token context: who Mossy is and how she teaches, Brain B's knowledge for this question (never cut), live web and Blender scene data when present, and a short summary of your setup, memory and the recent conversation.
- **Mossy's game scan reaches her answers again.** The data from scanning your game (record and asset graphs, texture/mesh/sound catalogs, Papyrus analysis) was only ever given to the cloud chat path, so since 6.0.0 none of it reached an answer. For each question she now picks the matching lines from the scan (up to about 5,000 characters) and answers from them, e.g. "which perk shows the grenade arc" now returns DemolitionExpert02 and Entry Point #133 from your own game's records.
- **New verified Fallout 4 knowledge in Brain B**: 22 entries on plugin types and ESL limits, SEQ files, quest console commands, precombines and previs, BA2 archives, Papyrus files, load order, voice files, texture formats, loose files and INI settings, xEdit cleaning, record types, how quests and dialogue are built, NPCs and templates, workshop build menus, weapons and weapon mods, cells and navmesh, leveled lists, holotapes and terminals, sound formats and F4SE. Brain B's knowledge base had been almost entirely Creation Kit script reference, with nothing on these. Every entry was checked against real game files (plugin headers, BA2 contents, real SEQ files compared with their plugins' quests, and the Fallout4.exe, Creation Kit and xEdit programs), and each records how it was checked.
- **Corrected guide content.** The ESL limit is 4,095 new records (0x001-0xFFF) for plugins with header version 1.0, and 2,048 (0x800-0xFFF) only for the old 0.95 header; Bethesda's own light plugin uses 0x001-0xF3D. Mossy taught 2,048 everywhere, including FactGuard's automatic correction. SEQ files are made with xEdit's Create SEQ File or the Creation Kit's -GenerateSEQ switch (there is no Game > Create SEQ File menu). Vanilla specular maps are BC5, not BC3 or BC1. Compiled scripts go in Data\Scripts, not Data\Seq.
- **Read-aloud speaks words, not symbols.** Text chat's read-aloud sent answers to the voice unfiltered, so markdown and symbols were spoken. Every spoken answer is now filtered: headings, bullets, tables, emoji and check marks are dropped, links read as their text, placeholders like `<QuestEditorID>` read as the word, and "~" reads as "tilde".
- Removed the "main cloud service was unavailable, a local backup answered" notes from chat and voice replies. Since 6.0.0 local models are how Mossy always answers, so the note was wrong on every reply.
- Tip: set Mossy's Ollama chat model (Settings) to the same model she answers with (for example gemma4:12b). Brain B uses that setting too, and with two different models Ollama has to swap them in and out of memory on every message, which can add 20 to 40 seconds.

## [6.0.0] — 2026-10-26 — GitHub-only release

Mossy is now released only on GitHub. Everything in this release still runs on your own PC by default. The one automatic internet request is a daily read of the public GitHub Releases list for the update notice, which you can switch off; everything else waits for your click.

### Setup: your PC, your choices
- **"What your PC can run"** — a new first-run step (also in Settings > Your PC) measures your graphics card, video memory, RAM and free disk, and shows each AI feature as Ready, Needs setup, Limited or Not on this PC. The chat model is picked to fit your hardware.
- **Opt-in "download and set up for me"** for Ollama, Python, PhotoCraft, the starter memory and the Creative Director AI helpers. You choose the folder (so big downloads can go on another drive); every download is checked against its publisher's SHA-256, and Ollama and Python against their publisher's signature, before anything installs. Ollama models can go in their own folder.
- Things Mossy cannot verify and install itself (ComfyUI) get the official link and step-by-step setup text.
- New written guide: [INSTALL.md](INSTALL.md).

### New
- **Starter memory** — optional 7 MB download of Mossy's pre-built Fallout 4 knowledge (Bethesda data only, facts only, no game text), so she can answer with real game data without hours of scanning. Your own scans always take priority.
- **Vault-Tec Creative Director** is now included for everyone, with optional local **AI helpers** that draft quests, dialogue, NPC backstories and world briefs with your own model, plus lore search and Papyrus checks. Generated scripts are marked as unverified drafts.
- **Glowing Sea Studio** (Textures & Materials) — batch-enhance textures with the silhouette and alpha locked, plus the free PhotoCraft editor for hand edits and batch actions.
- **Claude / MCP bridge** (optional, off by default) — lets Claude Code or another MCP client use Mossy's tools on your PC. Local-only, per-launch token, refuses browser requests.
- **Update notice** — Mossy tells you when a new version is on GitHub (checks the public Releases list at most once a day; switch off or check now in Settings > Updates). It links to the release page; nothing is downloaded or installed for you.
- **Share with Mossy's learning** — Find Mods > Share with the Community now opens a ready-made GitHub issue on Mossy's repo (labelled for review) for your techniques, scripts and notes.
- **Your own AI service** (optional, off by default) — connect your own OpenAI, Groq, OpenRouter or other OpenAI-compatible account. Your key is encrypted on your PC and only sent to the service you chose.
- **Interface in 11 more languages** — buttons, labels, settings, messages and short help text across every platform are now translated into German, Spanish, French, Italian, Brazilian Portuguese, Polish, Russian, Turkish, Japanese, Korean and Simplified Chinese (about 6,200 phrases each). Pick the language in Settings. Long written guides and tutorials stay in English for now and follow in 6.1. Code, file paths, commands and Mossy's chat answers are not translated.

### Changed
- **Find Mods** replaces the Mod Browser's Nexus sign-in (which never had a working connection): searches open Nexus Mods in your browser, alongside the install guide and community sharing.

### Fixed
- Hardware detection used `wmic`, which current Windows 11 no longer has, and its video-memory field cannot report more than 4 GB. GPU, video memory, disk and motherboard detection now work on current Windows, and the INI Manager tunes for your dedicated graphics card instead of integrated graphics.
- Creative Director's design tabs called routes their helper never had, so they always fell back to templates; the helpers now answer them. The helpers listen only on 127.0.0.1 (they listened on every network interface).
- Creative Director's offline Papyrus check suggested `RegisterForSingleUpdate`, which does not exist in Fallout 4; it now flags it and points to `StartTimer` / `OnTimer`.
- Game scanners and fine-tune scripts no longer default to a developer's drive letter. The NPC Director's store now defaults to an F4AI folder in Mossy's data folder, and example paths in the interface no longer show a developer's own folders.
- The Ollama settings said "Auto" used Groq by default; Auto uses your local Ollama and no cloud service. The donation page no longer mentions Claude API costs.

### Removed
- Nexus-only build channel, Nexus sign-in and the Nexus release scripts.

## [5.6.0] — 2026-08-05

### Security Fix — Desktop Bridge Authentication (2026-08-14)

**Fixed (Critical): Desktop Bridge's local HTTP server had no authentication on any endpoint.** Any web page open in your browser while Mossy was running could talk to the Bridge directly with no credential — including, through an unsandboxed `type: "shell"` handler, running arbitrary commands on your machine via Node's `child_process.exec()`. Beyond shell execution, the same lack of authentication also exposed screen capture, clipboard access, file access, and hardware information. This didn't require doing anything wrong beyond having Mossy open in the background while browsing. We have no evidence this was ever exploited, but the bar to attempt it was low enough to disclose plainly rather than fix quietly — full public writeup at [GHSA-j6pr-83hv-46q5](https://github.com/POINTYTHRUNDRA654/desktop-tutorial/security/advisories/GHSA-j6pr-83hv-46q5).

**Removed: the unsandboxed shell-execution handler**, entirely — not sandboxed, not gated, deleted. Every remaining Desktop Bridge endpoint now requires a private `X-Mossy-Token` header, generated locally on first run and never transmitted anywhere, checked with a timing-safe comparison before any route executes; a missing or wrong token is rejected outright. `/health` stays open with no token required (matches every other liveness-check exemption in this app).

**Fixed: the companion Blender add-on's own token check was fail-open**, accepting connections with no password if you hadn't yet set one in Blender's Add-on preferences — the default state on a fresh install. Changed to fail-closed: no token set means no connection accepted, full stop.

### Brain B — AI Tutoring, New Optional Component

- New one-click-install AI tutoring feature: ask Mossy anything about FO4 modding and get an answer grounded in real, cited Creation Kit/F4SE/Papyrus documentation, with the question diagnosed before answering and a check-question afterward when Mossy's actually teaching a concept (not just answering a lookup)
- Fully automatic setup — no Python, no GPU, and no manual configuration required. A single consent screen shows exactly what gets installed, its approximate size, where it comes from, and under what license, before anything downloads
- Retrieval (hybrid keyword + semantic search over the bundled knowledge base) and the tutoring logic (what mode you're in, what you actually need, the follow-up check question) run entirely on your machine; answer generation is handled by Mossy's backend service — the same one AI Chat already uses — so there's no local GPU requirement and no separate API key to configure
- Knowledge base ships prebuilt and bundled — nothing needs to be indexed or downloaded from a wiki on your machine
- Everything under the hood is free, open-source, and license-clean: MIT-licensed embedding model, and the documentation content itself is CC BY-SA 2.5 with full UESP attribution

### Mossy Link — Blender Add-On (Runtime Hub → Desktop Bridge)

- New downloadable Blender add-on that gives Mossy a live connection into your Blender session — install it once via Blender's own Add-ons preferences, then Mossy can see your actual scene and run real FO4 pipeline operations directly, instead of guessing from a text description
- **Live scene awareness**: Mossy can read your active object, selection, mesh stats (vertex/triangle/UV/material counts), armature and animation state, units, FPS, and viewport settings in real time
- **Real FO4 export validation**, not generic advice — checks FPS against FO4's actual HKX (30) vs. studio-bake (60) conventions, unit system/scale mismatches, unapplied object scale, triangle count against FO4's hard limit, missing UV layers, armature bone counts against the recommended max, and missing pose markers on animations HKX needs them for
- **One-click FO4 automation presets**, runnable from Blender's own UI or triggered by Mossy directly: studio scene setup (metric/60fps/18mm FOV) and HKX-pipeline alignment (imperial/30fps) as two distinct presets for the two different stages of a real FO4 pipeline, transform application, mesh cleanup (remove doubles/delete loose/dissolve degenerate), rig prep, UV check, lightmap UV generation, LOD setup, and batch export to FBX/OBJ
- AI-proposed Python code blocks in chat get a real **Run Command** button when Blender is in scope, sending them straight to your running Blender session
- One-click **Download Mossy Link** button (ships bundled with the app, no separate download); step-by-step install instructions shown directly in the tab, plus a **Download Blender** link for anyone who doesn't have it yet
- **Check for Blender Add-on** does a live local connection check and flips to a clear "Using Installed Add-on" state once it detects the add-on running — no guessing whether it's actually connected
- The add-on's security token is **not an API key to any external service** — it's a random value generated locally on your machine the first time the add-on runs, used only so Mossy Desktop and your local Blender session can recognize each other. The connection itself never leaves your computer (127.0.0.1 only); nothing about this token or connection is sent anywhere, including to Mossy's own servers

### Mossy Link — Fixes (2026-08-15)

- Fixed the **Copy** button next to the Blender Link token in Desktop Bridge silently failing to actually reach the clipboard in some environments — it now writes via Electron's native clipboard instead of the browser Clipboard API, so pasting the token into Blender's Add-on preferences works reliably
- Fixed the Blender add-on's own connection check (`Quick Connect` / `check_bridge()`) getting rejected with 401 Unauthorized — the Bridge's `/health` liveness check no longer requires the internal auth token, matching what the add-on has always expected

### Brain B — Provider Refactor, Game-Data Retrieval, Conversational Fixes (2026-08-17)

**Removed: "Local Only (Brain B)" as a selectable AI provider.** Brain B was never actually a text-generation backend competing with cloud/Ollama — it's retrieval, question-classification, and tutoring that should wrap whichever backend generates the answer. Forcing a choice between "get scene-aware tutoring" and "use my preferred model" was a false choice. Now: if Brain B is installed and running, its enrichment (citations, live scene-awareness, check-questions) applies automatically to every turn no matter which provider is selected in AI Engine Settings; if it isn't, generation proceeds exactly as before with no enrichment. AI Chat now shows what actually happened on each turn — a "Read your Blender scene" badge, an out-of-date-add-on notice, an "enrichment unavailable" notice if Brain B itself was unreachable, and a disclosure when cloud generation failed over to a local backup model.

**Fixed: "hi" and other greetings returning "I don't have documentation covering this."** Brain B's abstention check now classifies whether a turn actually needs grounding before deciding to abstain — small talk and thanks no longer fall into the documentation-abstain path just because nothing was retrieved for them.

**Fixed: real scene/game-data answers wrongly hedged or blocked.** Replaced a growing list of one-off exemptions to the abstain gate with a single rule evaluated after every retrieval source (docs, live Blender scene, and the new game-data index) has run — this closes a recurring bug pattern where every new grounding source needed its own bolt-on exemption. Also fixed a well-grounded scene/game-data answer sometimes still getting prefixed with an unnecessary "take this with a grain of salt" hedge.

**New: Papyrus game-data retrieval.** Brain B now runs a real BM25 keyword search over the scanned FO4 Papyrus API index (functions/events/properties) and folds ranked results into its answers — previously scanned game data was captured on disk but never actually retrieved into a response. Fixed a related double-payload bug where a game-data question could receive both the new ranked results and the old, much larger full data dump in the same request.

**Fixed: raw code and markdown read aloud during voice chat.** Added a dedicated sanitizer applied only to the text sent to the speech engine — strips fenced code blocks, markdown emphasis/heading markers, collapses repeated punctuation, and replaces URLs/file paths with speakable placeholders. The on-screen written answer is untouched, code included. **Removed** the earlier, less effective fix: a system-prompt rule telling the model not to write code on voice turns, which degraded genuinely useful answers (like a real Papyrus function signature) without fully solving the read-aloud problem it targeted.

**Fixed: oversized system prompts (up to ~328K characters) degrading answer quality and causing timeouts.** Split Mossy's system prompt into a short, always-included core-identity block plus the full personality/technical content, with a "lean" mode (used for voice and local-model calls) that sends only the core block — cuts a typical voice/local turn from roughly 190K characters to a small fraction of that.

**New: AI Pipeline Preflight**, a "Step 0" panel in the Diagnostics Hub that live-checks Brain B, the Bridge connection, Blender link status, the active AI provider, and the actual system instruction being sent, plus a rolling trace of the last several turns — so a pipeline problem (wrong provider, no scene access, generic persona) can be confirmed from real state instead of guessed at.

**New: platform feature catalog.** A single source of truth for what every one of the 23 sidebar platforms actually does, folded into Mossy's own system prompt so her answers about "what can you do" / "where do I find X" are grounded in the real, current feature set. CI now fails if the catalog drifts out of sync with the app's real routes.

**Blender add-on packaging converged on the real published add-on.** The installer's bundled add-on ZIP is no longer built from a hand-maintained local copy — **removed** the locally duplicated add-on source, replaced with downloading the latest published release of the actual add-on repo at build time. Closes a divergence between the bundled copy and the real Nexus-distributed add-on that was the root cause of live scene context never working against the add-on real users actually have installed.

**Reliability fixes:** the Bridge connection cache no longer permanently wedges on a rejected promise after a single transient failure (main process not ready, a dropped IPC round-trip) — every later request used to keep returning the same dead promise instead of retrying. Added a CI job that runs Brain B's dev/shipped fork-parity check on every push, so the two hand-duplicated Brain B services (local dev build vs. the Nexus-distributed one) can no longer silently diverge without failing the build.

### Tool Permissions, Creation Kit Honesty, and Real CKPE Precombine Diagnosis (2026-08-18)

**Fixed: denying a tool during setup didn't reliably stick.** Re-running the system scan from Settings → System Monitor used to overwrite your entire approved-tools list, silently re-approving anything you'd previously denied — including tools the app's own error messages point you toward that scan to refresh. Rescans now merge: an existing denial is preserved, and only genuinely new tools default to approved.

**Fixed: a denied tool could still be launched.** Mossy's tool-launch fallback searched the full raw system scan instead of your approved-tools list, so a tool without one of its ~30 hardcoded settings-path mappings could be launched regardless of whether you'd approved it. It's now gated on the same approved list used everywhere else, with a clear message when something's been detected but isn't approved.

**New: Approved Tools panel (System Monitor).** The only previous moment to approve or deny a tool was the one-time setup wizard. Settings → System Monitor now has a permanent panel listing every detected tool with a real on/off toggle, so a decision made during setup can be changed anytime — including re-approving something you'd denied.

**Removed: Creation Kit "integration" that was fabricating results.** Several assistant actions (`ck_execute_command` and others) claimed to execute commands or check precombine/previs status inside Creation Kit, but Creation Kit has no scripting interface for anything to connect to — every one of them was returning a canned "success" string with no real check behind it, including a hardcoded "no conflicts detected" regardless of what was actually asked. They now say plainly that live Creation Kit control isn't possible.

**New: real precombine-ownership diagnosis, from your own CKPE log.** Investigated what Creation Kit actually exposes with no plugin required before building anything: CKPE (Creation Kit Platform Extended, a separate, widely-used community tool) already writes real per-cell precombine-ownership conflict data to a log file on every session. Mossy now reads it — a genuinely real answer to "did my precombines pass," with the exact cells, ref names, and owning plugin, not a guess. Detects honestly when CKPE isn't installed or its log output is disabled rather than assuming it's there, and degrades to "couldn't be parsed" instead of a wrong answer if a future CKPE update changes the log's format. Verified end-to-end against a real installed CKPE and a real modlist.

**Corrected: what "approved" tools actually get you.** Onboarding and the Approved Tools panel now describe three honest tiers instead of one vague "Mossy knows about it" — Blender: full live scene access and real script execution; xEdit: launches for a specific purpose (conflict detection, cleaning masters); everything else: detected and can be opened, nothing more.

### App-Wide Fabrication Sweep (2026-08-18)

Audited the rest of the app for the same failure shape as the Creation Kit fix above — a component claiming to control or check something external with a canned response and no real call behind it — across every external-tool integration panel (xEdit, ComfyUI, MO2, Upscayl, the Bridge itself). Everything else came back genuinely honest, including two components (ComfyUI and Upscayl image generation) that already show an explicit **"Simulation"** badge when their backend isn't connected rather than pretending an image was actually produced — now the documented standard for how every integration in this app should degrade.

**Removed: a dead tab that once fabricated results.** Asset Analysis Hub's "Advanced Analysis" tab displayed hardware, conflict, and memory analysis from engines that — by its own code comments — had already been found to fabricate their output (random scores, random hardware) and were replaced by the real Phase 2 Mining dashboard. The broken engines were deleted in that earlier fix, but the tab itself was left wired in as a live, selectable dead end sitting one click from its real replacement. Removed entirely — the component, its route, and its tab — rather than left as a trap for a future build or caching issue to make it look live again.

### Background Remover — New Texture Hub Tab

- Added AI-powered background removal with two backends: a standalone local install (BRIA AI RMBG-2.0, GPU-accelerated, runs entirely on your machine) or a ComfyUI-RMBG backend defaulting to the permissively-licensed BEN2/InSPyReNet/BEN models
- RMBG-2.0 is CC BY-NC 4.0 (non-commercial only) and gated on HuggingFace — you'll need to accept BRIA's license and provide your own access token; this can't be automated and the tab walks you through it step by step
- Both backends support batch processing (pick multiple images at once)

### AI Post-Processing Pipeline — New Texture Hub Tab

- Layer Effects: drop shadow, outer glow, and color matching (match a cut-out foreground's grading to a new background)
- Face Detailer: automatic face detection and detail restoration
- Relight: AI relighting for an already-isolated subject (IC-Light)
- Upscale: photo-realistic detail upscaling (SUPIR — custom non-commercial license, only available because MOSSY.SPACE stays free forever) or tiled upscaling with your own checkpoints (UltimateSDUpscale, no license restrictions)
- Every tool here talks to your own separately-installed, separately-running ComfyUI over HTTP — none of this is bundled into MOSSY.SPACE itself

### AI Image Studio — Transparency & Inpaint

- Added a "Generate with transparency" toggle (LayerDiffuse) — produces a real alpha channel directly from generation, no separate background-removal pass needed
- Added a new Inpaint mode: brush a mask directly over the loaded image, then regenerate just that region via a crop-and-stitch pipeline (Inpaint Crop & Stitch) for faster, higher-quality results than whole-image inpainting

### One-Click ComfyUI Custom Node Installer

- All seven of the ComfyUI-based tools above (plus LayerDiffuse and Inpaint Crop & Stitch) can now be installed with one click, straight from wherever they're used — downloads the node's real GitHub source, installs its Python dependencies via ComfyUI's own embedded Python, pulls any needed model files, and restarts ComfyUI to load it. Mirrors the same auto-download precedent already used elsewhere in the app (e.g. the KoboldCPP setup step) — nothing here is manually hunted down by the user
- New **AI Texture Tools Setup Wizard** runs automatically right after Voice Setup on first install, and any time you replay "Initial Install" from Settings → Tutorial & Onboarding — walks through every tool above with live install status and one-click fixes, fully skippable

### Texture Enhancer — AI Detail Synthesis

- New first pipeline stage: generates real new fine surface detail via your own ComfyUI install (img2img) before every classical stage runs — unlike the rest of the pipeline (Sharp-based sharpening/edge-detection, which can only amplify detail already present), this adds detail that wasn't there in the source texture, so the derived normal/roughness/AO/height maps come out richer too
- Prompted automatically from the Material Surface you already select (organic, metal, stone, wood, fabric, etc.), with a denoise/steps/CFG slider and optional manual prompt override
- Off by default — opt-in since it needs ComfyUI running and takes real generation time, unlike the instant classical stages

### SS2 "Reality Check" Self-Improvement — Real Closed Loop

- Practice → grade → regenerate loop for SS2 Plot/City Plan generation now actually closes: a graded script's real deficiencies (and the actual real property names/EditorID conventions from your reference mods) get fed back into the next attempt's prompt, instead of one-shot diagnosis-only grading
- New Continuous Practice Session mode: runs scenario after scenario automatically (generate, grade, refine up to 8 attempts, move to a new scenario) until you hit Stop — pulled from a combinatorial pool of 27 real vanilla FO4 settlements and real SS2 Type/Tier/Size axes instead of a small fixed list of canned prompts
- Fixed a real scoring bug where City Plan docs were penalized for lacking CK records/properties the system prompt itself says basic City Plans don't need
- Fixed the deterministic rubric's header-matching to tolerate real wording variation (e.g. "Kitbash" vs "Kit-Bash") instead of requiring an exact string match
- New "Build Fine-Tune Dataset from These Mods" button converts your mined reference-corpus data into a real Unsloth/ShareGPT `.jsonl` training set for actually fine-tuning a local model on real SS2 conventions

### ComfyUI Reliability Fixes

- Fixed AI Image Studio showing stale/empty models after a live server hiccup — model list and disk-scanned checkpoints now always refresh together
- Fixed "Start ComfyUI" silently swallowing errors — failures now show the real reason instead of nothing happening
- Added an in-context "Set ComfyUI path" editor directly in AI Image Studio's offline banner, instead of only being configurable from External Integrations Hub
- Fixed the launch console window closing before a crash reason could be read — output is now captured to a log file (via PowerShell `Tee-Object`) and surfaced directly in the app, with an early ~10s failure check instead of always waiting the full 120s timeout

### DeepSeek-V4-Flash-0731 — Opt-In Cloud Model

- Added as an optional Ollama Cloud backend in Ollama Settings — free-tier, 1M-token context, runs through your existing local Ollama connection (no separate API key needed in Mossy)

### Mossy's Brain — Reasoning, Tutoring, and Real Community Knowledge

- New tutoring-methodology knowledge module: Socratic questioning, adjustable scaffolding, and honest AI-not-human framing when Mossy is in an actual teaching moment — explicitly scoped so it doesn't override her existing direct navigation guidance for "let's start a mod"-style requests
- New reasoning-methodology module: structured problem decomposition, root-causing instead of patching symptoms, weighing real alternatives before committing to an approach
- New real, researched FO4 modding-community knowledge module: what actually drives mod adoption (ESL flagging, FOMOD quality, compatibility patches, endorsement-driven discovery) versus abandonment (dependency cascades, F4SE version-break ripples, save-file bloat, silent-abandonment trust erosion)
- Added a real deliberate-reasoning pass before substantive answers and a self-critique pass after — both existed as settings fields already read by the code but had no UI to ever turn them on; now real, on-by-default toggles in AI Engine Settings
- The deliberate-reasoning pass is no longer thrown away after use — a collapsible "Show reasoning" trace now appears under Mossy's answers so you can see her actual plan, not just the final response
- Fixed "let's start a mod"-style requests deterministically jumping straight to Mod Builder Hub → Project Creator every time — prompt-level guidance alone wasn't reliable enough (Mossy would sometimes still ask "what kind of mod?" first), so this is now a guaranteed code-level navigation instead of an AI judgment call

### Chat Backend Reliability Fixes

- Fixed a real regression where a very long opening message (no conversation history yet) could overflow the primary model's context window and show a raw API error as if it were Mossy's answer — now auto-falls back to a 262K-token model instead of erroring
- Fixed unhandled AI backend errors rendering as raw, confusing API text in chat — they now show a legible message and log the real cause for troubleshooting
- `/health` now reports the exact deployed commit, so a live deploy can be verified directly instead of only through the hosting dashboard

### Voice Tool-Calling — Native Foundation Rebuild (2026-08-22)

**New: real native tool-calling for Live Synapse (voice).** Replaced the old text-marker convention (Mossy's spoken response scanned for a special pattern to detect a tool call) with real native Groq tool-calling — the backend now sends actual `tools`/`tool_choice` parameters and reads real `tool_calls` back from the model, for both Groq and OpenAI providers.

**New: model-per-purpose routing.** When a tool call needs to be forced rather than left to the model's judgment, that turn now routes to `qwen/qwen3.6-27b` — confirmed via Groq's own documentation to support native tool-calling — while everything else stays on the default `openai/gpt-oss-120b`.

**Fixed:** a response that was purely a tool call, with no spoken text alongside it, was previously misreported as a failure.

### Voice Diagnostic Reporting (2026-08-22)

**New:** voice tool failures now log into Mossy's existing structured error reporter (previously used in exactly one place in the app) and to a real on-disk diagnostics log, tagged per turn. Since voice interactions have no transcript UI to look back at, Voice Chat now has a **Copy Diagnostic Report** button that builds a plain-text report from your own recent voice-tool failures — the actual way to capture what happened for a bug report, instead of guessing from memory.

### Screen Awareness — First Slice (Blender), Optional & Experimental (2026-08-22)

**New, opt-in only:** a Settings toggle next to Brain B lets Mossy watch for Blender being your focused window and, when she recognizes one of a small starting set of real known FO4 pipeline mistakes (wrong export scale, missing UV unwrap, wrong up-axis on export, un-triangulated n-gons, unrenamed collision mesh naming), speak the correction aloud through Live Synapse. Off by default; only polls/captures while Blender is actually the focused window.

Anything recognized that isn't already a known pattern is proposed for review rather than spoken as fact — Mossy won't guess out loud about a mistake she hasn't actually confirmed against a real, known pattern.

**Honest status, not fully live yet:** this is a first slice covering exactly one program and five starting patterns, not a general-purpose screen watcher. The backend routes this feature depends on for pattern-matching and proposing new ones are live in Mossy's own dev build but not yet carried over to the installable Brain B package most users get — until that lands, the toggle and capture loop work, but recognized mistakes won't be matched against known patterns for everyone.

### Brain B — Real Inbound Authentication (2026-08-22)

**Fixed: Brain B's local service (port 8766) had no authentication on any of its routes**, old and new alike — anything else running locally could call it directly with no credential. It now requires the same shared token Desktop Bridge already uses (generated locally the first time Mossy runs, never sent anywhere), checked with a timing-safe comparison before any route runs; a request with a missing or wrong token is rejected outright rather than silently allowed through. `/health` stays open with no token required, matching Desktop Bridge's own liveness-check exemption.

### Local Fallback — Lemonade + Qwen3-4B, Real Tool-Calling (2026-08-24)

**New: Brain B's local fallback can now actually use tools.** When the primary Groq/cloud path fails or is unreachable, the local fallback now calls Lemonade Server (if installed and running) running Qwen3-4B-Instruct-2507 over its OpenAI-compatible endpoint — the first local fallback in this app able to return real, structured tool calls instead of plain text. Chosen over Lemonade's Ollama- and Anthropic-compatible dialects (Lemonade genuinely supports all three unchanged) because the OpenAI dialect needed the least new client code: `src/electron/ml/openaiCompat.ts` already existed as a working, Electron-free OpenAI-compat client, and its tool-call argument shape already matches Groq's own convention (`src/backend/routes/chat.ts`'s `BackendToolCall`) exactly, so no new parsing logic was needed.

**Real, live-verified 2026-08-24** against Lemonade Server v11.7.0: the same 3-test protocol already proven against Groq/qwen3.6-27b (conversational/auto with no false tool call, forced single tool call, forced multi/parallel tool call) passed cleanly twice — once directly against Lemonade, and again end-to-end through the actual shipped fallback modules (`src/electron/ml/lemonade.ts` and the extended `openaiCompat.ts`, unmodified, driven exactly the way `LocalAIEngine.ts`'s `attemptLocalFallback()` calls them) — across 13+ repeated runs including a 4-tool stress test, zero HTTP 500s, zero backend crashes. Separately confirmed GitHub issue #1562 ("llama.cpp backend crashes on parallel tool calls from small models") did not reproduce here and is still open upstream, not fixed — an already-closed, unrelated grammar/JSON-schema bug (#2691) was initially mistaken for it before checking the issue tracker directly.

**Honest degradation:** a fast health probe against Lemonade's real `/health` endpoint (1.5s cap, measured ~26ms against a closed port) runs before any chat call, so a genuinely-not-running Lemonade fails immediately with a real error instead of the request waiting out a full chat-completion timeout on top of the Groq failure that already happened. On a tool-calling turn specifically, if Lemonade is down there is nowhere else for the request to go — the older generic local-provider path (Ollama/LM Studio/Cosmos) is plain single-prompt text with no tool support at all — so it now says so plainly ("Mossy's local fallback isn't available right now — Lemonade Server ... isn't running or isn't reachable") rather than silently returning prose that never does what was asked, or hanging. Plain conversational fallback turns (no tools requested) still try Lemonade first, then fall through to the existing Ollama/Cosmos/LM Studio path unchanged as a second-tier fallback.

**What's tested vs. not yet covered:** the request/response modules were verified end-to-end against the real running server by importing the actual unmodified production code, not a reimplementation. The renderer-side wiring in `LocalAIEngine.ts`'s `attemptLocalFallback()` — which assembles the real system prompt and conversation history into the messages sent to Lemonade, and is only reachable through Electron's IPC bridge — was reviewed and type-checked but **not** re-exercised through a full running Electron app this session; that's the one gap between "the plumbing is proven correct" (confirmed) and "a real failed Groq call in the live app visibly recovers through Lemonade" (not yet independently re-confirmed that way). Also not yet covered: Lemonade isn't a first-class configured provider in Settings the way Ollama/LM Studio are — no UI exists yet for a `lemonadeBaseUrl`/`lemonadeModel` override, though the backend already honors one if a future settings field sets it. Also found, while investigating the wiring: `IPC_CHANNELS` was independently duplicated in three places (`src/electron/types.ts`, `src/shared/types.ts`, and inlined directly in `preload.ts`, which doesn't import from either) — all three needed the new channel names added by hand to avoid a silent divergence matching this project's known forked-file failure pattern.

### Glowing Sea Texture Pipeline — GPU-Detection Health Check (2026-08-24)

**Fixed: `enhance.py`'s ComfyUI health check couldn't have caught the CPU-only-torch bug that already happened once.** `check_comfyui()` called ComfyUI's `/system_stats` endpoint but only checked `r.ok`, discarding the response body — the exact `devices[].type` field that would have flagged a CPU-only torch install was already being fetched and thrown away. It now parses that field and fails loudly, with a specific message, if no GPU-class device is reported, instead of silently letting the pipeline proceed (and run 20+ minutes slower) on CPU. Verified both directions for real: against an actual GPU-backed ComfyUI instance (real RTX 2070 SUPER reported, passes silently) and against 7 simulated `/system_stats` payloads via a local mock server driving the real unmodified function (CPU-only, empty devices, mixed CPU+GPU, HTTP 500, malformed JSON, connection refused — each producing the correct pass/fail and a distinct, actionable message rather than one generic "not reachable" string for every failure mode). This was evaluated against adopting SwarmUI first — SwarmUI's own backend-status model turned out to have no device dimension either (confirmed against its real source), so it wouldn't have closed this gap automatically; this direct fix does, at a fraction of the integration cost. See project memory for the full SwarmUI comparison.

### Texture Enhancer — Gemini / "Nano Banana" Cloud Backend (2026-09-02)

**New: AI Detail Synthesis can now call Google's Gemini image models directly** ("Nano Banana"/Nano Banana 2), as a cloud alternative to the existing local ComfyUI backend, for texture restyle quality that matches what Krea/AI Studio produce. Requires your own Gemini API key (get one at [aistudio.google.com/apikey](https://aistudio.google.com/apikey)), stored using the same encrypted-secret pattern as every other provider key in this app. The original ComfyUI backend is unchanged and still selectable — this is an added option, not a replacement.
- Output is force-resized back to the source texture's exact original resolution afterward, so it still maps onto the existing mesh UVs even though Gemini itself doesn't guarantee returning the same pixel dimensions it was given.

### AI Detail Synthesis — Automatic Background Removal (2026-09-02)

**New: "Remove background after generation" toggle**, running after either AI Detail Synthesis backend (Gemini or ComfyUI). Reuses the existing ComfyUI-RMBG integration (BEN2/InSPyReNet/BEN, same permissively-licensed models the standalone Background Remover panel already uses) so a texture restyle can come out with a true transparent-alpha cutout in one pass instead of a separate manual step afterward.

### AI Detail Synthesis — One-Click SDXL Checkpoint + Tile ControlNet Download (2026-09-02)

**New: one-click model downloads for the local ComfyUI backend.** Previously, choosing the ComfyUI backend with no checkpoint installed was a dead end ("No checkpoints found") with no way forward from inside the app. Now offers a one-click download of RealVisXL V5.0 (OpenRAIL++, ~6.9GB) as a starter photoreal checkpoint, generalizing the existing model-download machinery already used by AI Image Studio's model library.
- **New: "Lock UV layout with ControlNet Tile" toggle**, with its own one-click download for a Tile ControlNet model (Apache-2.0, ~2.5GB) purpose-built for "keep the same structure, change the surface" workflows — gives real enforcement of a texture restyle's layout staying fixed during generation, beyond what a low denoise value alone provides. Routes through core ComfyUI's own ControlNetLoader/ControlNetApplyAdvanced nodes, so it works without any extra custom node installed.

### AI Post-Processing Pipeline — Image to 3D (2026-09-02)

**New: "Image to 3D" tab**, free and fully local — single-image-to-mesh reconstruction via stabilityai/TripoSR (MIT-licensed), installed the same one-click way as this pipeline's other tools. Chosen over higher-quality options (Hunyuan3D, TRELLIS) specifically because it runs on a much wider range of GPUs (~6GB VRAM vs. their 16-29GB requirements). Automatically uses an uploaded image's alpha channel as a subject-isolation mask when present, so an already-background-removed cutout reconstructs more cleanly than one still on a background. Output is a vertex-colored `.obj` mesh, not a UV-textured PBR material — positioned honestly in the UI as a fast base-mesh/concept tool rather than a drop-in game-ready asset.

## [5.5.0] — 2026-07-28

### Localization — 12 Languages (In Progress)

- Added full UI translation infrastructure and real (non-placeholder) translations across English, Spanish, French, German, Russian, Simplified Chinese, Brazilian Portuguese, Japanese, Korean, Italian, Polish, and Turkish
- Fully localized: Home Dashboard, FO4 Mod Journey Hub, FO4 System & Diagnostics Hub, FO4 Knowledge Hub, FO4 What's New, FO4 Mod Builder Hub, FO4 Runtime Hub, FO4 Packaging & Release Hub, FO4 Automation Orchestrator, FO4 Setup Wizards Hub, FO4 External Integrations Hub, and the remaining un-translated Settings sections (AnythingLLM, Support, Credits)
- Larger platforms (AI Chat, Textures & Materials, Creation Kit Hub, and others) are not yet localized — this is an ongoing pass, not complete

### Texture Enhancer — Real Output, Not Placeholders

- Fixed weak/under-detailed normal map generation: replaced a single flat gradient tap with real per-method 3×3 kernels (Sobel/Prewitt/Scharr), configurable strength/smoothing, and fine-detail high-pass injection
- Added genuine specular map generation — the pipeline had a UI toggle for it but no actual implementation existed
- Fixed .bgsm material export: the specular texture slot was being filled from the metallic map instead of the real specular map; the greyscale-palette field was incorrectly populated from the roughness map; wired real height→displacement mapping; a .bgsm is no longer written at all if there's no real specular/metallic data to put in it
- Added a persistent, per-surface-preset learning loop — rating or discarding an enhancement result now measurably shifts future defaults for that surface type

### New Tool Integrations

- Added Sniff (NIF Batch Patcher, by zilav) as an auto-detected External Tools Hub integration, plus deep how-to-use coverage in Mossy's knowledge base for 17 additional professional tools (MO2, Vortex, LOOT, Wrye Bash, BethINI, BAE, GIMP, Photopea, PhotoDemon, NVIDIA Texture Tools, NifSkope, UnWrap3, NifUtilsSuite, Spin3D, UModel, Autodesk FBX Converter, iClone)
- Added Cathedral Assets Optimizer as a recognized External Tools Hub integration. BA2 packing failures caused by Archive2's real duplicate-filename limitation (same-named files across different subfolders — common in any mod past a trivial size) now surface a clear explanation and point to CAO, which handles this correctly
- Added a "Create a blank dummy plugin…" option to CK Tools Hub → Previsbines & PRP — saves a fresh copy of a minimal blank .esp for use as the active file during precombine/previs generation, so previs data lands in a clean patch instead of your real plugin

### Reliability Fixes

- Fixed a process leak in CK Crash Prevention's Live Monitor: its 3-second polling loop had no protection against overlapping calls, so a single slow poll (e.g. intercepted by antivirus) could cause dozens of orphaned processes to pile up and drive CPU to 100%. Polls are now deduplicated with a hard timeout
- Fixed Full Mod Scan (CK Crash Prevention) hanging indefinitely on real-world mods with thousands of files: the scan previously ran fully synchronously with no yielding, blocking the entire app for its whole duration. It now yields periodically and reports live progress instead of a static spinner — verified against a real 2,566-file mod that never completed in 10 minutes before the fix and now finishes in under a minute
- Fixed the ESP/plugin parser (Asset Analysis Hub → Mining Dashboard) failing on essentially any real Fallout 4 plugin: it had no handling for GRUP record groups — the structure virtually every real record is actually organized under — or for zlib-compressed records, causing it to misread the file and crash. Rewrote the group/record walker with correct GRUP semantics, added compressed-record decompression, and added defensive realignment so one malformed record can no longer cascade into failing the rest of the file. Verified against a real mod's plugin that previously failed 100% of the time

### Vault-Tec Creative Director (local-only, dev tooling)

- Fixed the Handoff panel: queued projects were never rendered as interactive cards, making the entire queue workflow unreachable
- Fixed VR Lab "send to lab" to also search the pending queue, not just completed projects
- Added stalled-request detection (pending 2+ hours with no report) with a clear warning and re-submit option in the UI
- Built out the previously-missing "Personal R&D Network" REST backend (port 8767) with real LLM-generated, sandboxed analysis scripts, closing a gap where the panel showed "Offline Mode" even though the client already expected this service to exist

### Onboarding & Tutorial — Full Accuracy Overhaul

- Fixed a first-run bug where Voice Setup could never appear: its visibility check ran at mount time before onboarding had completed, so it always evaluated false. Voice Setup now correctly re-triggers right after onboarding finishes (if not already completed).
- Fixed an onboarding-completion tracking bug: two different localStorage flags (`mossy_onboarding_complete` and `mossy_onboarding_completed`) were set inconsistently, causing First Run and Voice Setup to disagree about whether onboarding had finished. Both flags are now always set together.
- Rewrote the First Run onboarding step list to match real tools: replaced a fictional "The Organizer" step with the real FO4 Plugin & Load Order Hub (drag-and-drop load order editing, MO2/Vortex import/export, FormID conflict detection), and corrected "The Auditor" to describe its real location as the Crash Prevention & Audit tab inside the FO4 Creation Kit Hub rather than a standalone tool
- Fixed the Install Wizard's guide-hub link text, which undercounted the tutorial platform list (22 → the real 23)
- Deleted a dead, stale image-mapping system (56 old screenshots under an out-of-date naming scheme, plus its generator script) that could never actually be reached by the current 23-page tutorial — the real, current screenshot set is now the only one referenced anywhere
- Rebuilt the Fallout 4 Wiki tutorial entry: removed it from the 23-page guided tour (the standalone wiki page it described no longer exists) and added a real "Fallout Wiki" reference button directly in the FO4 Guides Hub instead
- Swapped Guided Tours into tutorial page 23 (it was previously mismatched with a Creative Director screenshot) and gave it full, accurate coverage of the real Welcome Tour / Feature Spotlight / Initial Install replay buttons
- Rewrote the Pip-Boy Mode tutorial entry to correctly describe it as a full app-wide visual theme (CRT green monospace UI, screen-reflection overlay), not just a lit button
- Audited every tutorial route against the app's real routing table and fixed 16 stale/broken routes across secondary contextual-help entries (Live Voice, Holodeck, Diagnostics, Desktop Bridge, Support, guide pages, Roadmap, First Success, Advanced Analysis, Capabilities, and more)
- Audited every multi-tab hub in the app against its real tab list and fixed 7 tutorial entries that undercounted real tabs: FO4 Textures & Materials (4→11 tabs documented), FO4 Plugin & Load Order Hub (4→6), FO4 Guides Hub (3→7), FO4 Creation Kit Hub (8→11, adding Plugin Inspector, Pre-Publish Checklist, INI Validator), FO4 Asset Analysis Hub (5→7, adding Phase 2 Mining, Crash Analyzer), FO4 Knowledge Hub (3→5, adding Vanilla Assets, RAG Search), FO4 Mod Builder Hub (4→5, adding Project Creator)

### Capability Gaps Closed

- Animation Editor can now load and save real NIF/HKX skeleton data through the Blender + PyNifly bridge, instead of only showing a demo skeleton
- Asset Optimizer now performs real mesh cleanup (via Blender + PyNifly) and real Papyrus script recompilation, instead of reporting "not implemented" for those operations
- Runtime Hub's live game monitor now reports real RAM and VRAM usage (via live process/GPU queries) instead of placeholder zeros; FPS, script timing, and console/variable inspection are honestly labeled "unavailable — requires an F4SE plugin" rather than showing fake data

### FO4 Asset Analysis / Plugin & Load Order Hub — Real ESP Mining

- New ESP Mining tab: pick any plugin from your load order and analyze its real FormID relationships, cell/worldspace data, and quest objectives, powered by a new binary GRUP/record-tree parser that handles zlib-compressed records
- New Mod Comparison Tool support: real side-by-side plugin diffing (shared FormIDs, shared asset paths, shared masters, ESL/ESM/ESP flags), plus ESL-flag detection in plugin headers

### Material & Texture Tooling — Real File Output

- BGSM Editor and Material Editor now write genuine binary Fallout 4 .bgsm v2 files (verified against the community Material-Editor format reference) instead of exporting JSON disguised as .bgsm; non-v2 saves now honestly export as .json with a clear "not a binary .bgsm" notice
- Material Editor: replaced the static preview sphere with a real live 3D preview, added working shader-graph node wiring/dragging, a functional material Validate check, and real texture baking
- Material Definitions: added a real "Browse Mod Folder" picker (previously always showed an empty list with no way to load a manifest), a working "Preview in Blender" button, and a working "Export Material" button
- Texture Generator: "download map" buttons now actually reveal the file on disk instead of just showing a toast; added a real cavity-map generator; gallery now persists between sessions

### Mining Engines — Removed Fabricated Data

- Replaced hardcoded fake hardware profiles ("Intel Core i7-10700K", "Mock CPU", "RTX 3070") with real CPU/GPU/RAM/storage detection
- ML Conflict Prediction no longer returns random conflict probabilities — it now checks real plugin files directly when both mods resolve to actual files, falling back to a transparent (explicitly non-ML) weighted-feature heuristic otherwise
- Unused Asset Detector now scans real record data for asset paths instead of matching against a hardcoded mock file list
- Cell/Worldspace mining's unknown-worldspace fallback fixed from Skyrim's "Tamriel" to Fallout 4's "Commonwealth"
- Longitudinal and pipeline-wide stability/FPS/performance metrics are now computed from real session data (or honestly left empty) instead of hardcoded placeholder numbers
- Deleted seven dead/fabricated-output mining engine files that either produced fake data or were unreachable from any UI

### App Lock & Privacy

- New password-protected App Lock: set a password in Settings → Privacy to require it for opening Settings, with a configurable auto-lock timer (1–240 minutes of inactivity)
- "Allow Clipboard Access" is now a real, enforced toggle — disabling it actually blocks clipboard read/write app-wide instead of only being cosmetic
- API keys in Settings now show their real age and are flagged when overdue for rotation

### AI Chat Interface

- Attached files are now actually read and sent to the AI — previously an attached file was invisible to the model and silently ignored
- "Stop Generation" now genuinely aborts the in-flight request instead of racing it against a "Stopped" message
- AI-proposed Python code blocks now get a real "Run Command" button when Blender is in scope
- Chat now injects FO4 knowledge base context automatically

### Editor & Tool Fixes

- Quest Editor: "Test Quest" now runs real structural validation (duplicate stages, unreachable stages, empty objectives, dangling connections) instead of just echoing a count; Conditions and Actions are now fully editable, matching Objectives
- Conflict Resolver: added a real deep-scan mode with per-field diffing, and wired up the previously-dead "Export Conflict Report" button
- Mod Browser: reviews now persist between sessions instead of resetting on every restart; fixed a bug where mod endorsements silently failed against Nexus's API
- Self-Improvement Engine's script generator now calls the real local AI model with your actual request instead of returning a static template with a fabricated confidence score
- Save Game Parser no longer shows fabricated example data on a parse failure — it now shows the real error
- Knowledge Search no longer mislabels indexing errors as "no internet access" (search is fully local/offline)
- System metrics feeding the AI's live hardware awareness are now real readings instead of simulated values
- Texture Detail Enhancer: added a true 1x "Enhance" mode (detail pass without upscaling); simulated jobs are now clearly labeled as such
- Voice Commands now runs through the app's real speech-recognition service instead of a non-functional stub
- Donation links now point to real, active accounts
- Updated to currently-available Groq model IDs

### Dead Code Removal

- Removed unreferenced legacy modules with no remaining call sites anywhere in the app: old mining/AI-assistant engines superseded by their consolidated replacements, and an unused Mining Hub component

---

## [5.4.69] — 2026-07-25

### FO4 Knowledge Base — Comprehensive Verified Expansion

- Audited and expanded `FO4KnowledgeBase.ts` from 1,294 to 1,858 lines (~254 KB serialized) — every AI surface (main chat, AI Mod Assistant, Creative Director) now injects substantially deeper, source-verified FO4 modding knowledge
- Verification method: each addition was checked against real shipped Papyrus source (`FollowersScript`, `CompanionActorScript`, `Quest`, `Faction`, `EncounterZone`, `Terminal`, `LeveledItem`/`LeveledActor`, `InputEnableLayer`, `LegendaryItemQuestScript`), xEdit's real record definitions (`wbDefinitionsFO4.pas`), or 35+ real, popular mods' own technical documentation — never guessed
- New standing practice: when web search turns up nothing on a mechanic, scan the actual installed game's Papyrus source and DLC archives before calling it unverifiable (now saved as durable project guidance)
- New sections added: `baseObjectSwapper`, `robCoPatcher`, `gardenOfEdenPapyrusExtender`, `animationFrameworkLandscape` (AAF vs. NAF vs. IAF), `scaleformUIModding` (Hydra, F4SE Menu Framework, PrismaUI, HUDFramework), `extensibleCustomSystemArchitecture`, `vegetationAndFoliageSystem` — completing full coverage of the config-driven, no-CK-editing patching ecosystem (SPID + Base Object Swapper + RobCo Patcher + SUP F4SE)
- Major corrections/expansions to existing sections: `companionSystem` (real `SetPlayerTeammate()` primitive, multi-companion architectures, alternative affinity models), `settlementSystem` (Workshop Framework's real per-workshop load/unload data architecture), `previsSystem` (LOD Clip Volumes, `bUseCombinedObjects`, missing-ground diagnostics), `leveledListSystem`, `spellPerkItemDistributorSPID`, `weatherSystem` (seasonal weather technique), `combatAISystem` (real hardcoded active-actor and interior-chase caps), `compatibilityPatching` (engine-bug-dependency cautionary case study), `looksMenuCustomization` (BodyGen per-plugin scoping), `f4sePluginDevelopment`
- Fixed pre-existing bugs found during the audit: fabricated code/console-command examples, a duplicate/incorrect version number, an unverifiable citation, a scope-mismatched conflict-pattern description

### Onboarding

- Updated first-run welcome screen "What's new" summary to reflect the knowledge base expansion above

## [5.4.68] — 2026-06-27

### Creative Director — Full Pipeline Restructure

- Replaced old multi-agent "write all sections" loop with a strict gated 5-agent pipeline: Mod Planner → Plan Reviewer → Game Data Analyst → USER APPROVAL GATE → Mod Builder → Build Verifier
- Approval gate: AI pipeline pauses after analysis and waits for user confirmation before any building starts
- Send Back with Feedback: user writes specific revision notes and sends the plan back to the Planner; reviewer and analyst re-run automatically
- Scope hard-capped at 1 quest (3–5 stages), 1–2 NPCs, 1 location, no custom assets — enforced by all agent system prompts
- Builder writes one section at a time (Quest & Stage Design → NPC Records → Scene & Placement → Build Instructions); Verifier checks each before advancing
- Phase progress bar in UI: Planning → Review → Analysis → Approval → Building → Verifying → Done
- Per-turn status badges: APPROVED / NEEDS REVISION / PASSED / FAILED shown on reviewer and verifier messages
- New IPC handlers: creative-director:approve-plan, creative-director:reject-plan
- New preload API: approvePlan(), rejectPlan(feedback)
- New agent color coding for all 5 pipeline roles (Planner cyan, Reviewer rose, Analyst violet, Builder emerald, Verifier orange)
- Build section progress tracker shown during building/verifying phases

### FO4 Game Data — Brain Neurons Added

- fo4-form-graph brain neuron (priority 91): injects FO4 record relationships, 554 perk chain texts, faction data, and KWDA keyword index into every AI prompt at startup
- fo4-asset-graph brain neuron (priority 90): injects 32,708 NIF model paths, 1,062 ARMA records with model paths, 3,976 OMOD records with parsed property data, and armor paint system details
- Both neurons loaded in the startup fast-scan sequence and included in scan:run-all tier 2

### FO4 Asset Graph Scanner (scripts/fo4_asset_graph.py)

- New script: extracts OMOD DATA binary (20-byte preamble + 24-byte property entries per property), ARMA model paths (MODL/MOD2/MOD3/MOD4), ARMO-to-ARMA addon links, armor paint FNAM filter keywords
- Outputs H:\Mossy Memory\fo4_asset_graph.json (9.4 MB): model_paths, arma_info, armo_addons, omod_data, keyword_omod, edid_index, type_index
- Parses 3,000+ OMODs with full property tables (valueType, funcType, propEnum, value, step, flags)
- Armor paint system documented: regular armor ap_armor_Paint KYWD (0x0024A0FA), Power Armor parent ARMO 0x0017DAA8

### FO4 Form Graph Scanner (scripts/fo4_form_graph.py)

- Added perk_chain_texts to JSON output: 554 pre-built text chains (PERK → SPEL → MGEF → Script) for all FO4 perks
- Graph JSON updated to 10.5 MB
- Fixed: perk chain texts were previously computed but not saved to JSON output

### FO4 Only — Skyrim Removed from Game Link

- CK Hub → Game Link tab: Skyrim dropdown removed, replaced with static Fallout 4 label
- GameIntegration.tsx: removed selectedGame state, setSelectedGame handler, Skyrim SelectItem, and unused Select component imports
- Mossy is strictly Fallout 4 — no other game references in UI components

### Tutorial & Documentation

- Updated Creative Director tutorial context: new pipeline description, 5-agent roles, approval gate guide, rejection feedback guide, updated common mistakes and suggested questions
- Created CHANGELOG.md (this file) at project root — parsed by What's New system

---

## [5.4.67] — 2026-06-17

### AnythingLLM RAG Engine Integration

- Integrated AnythingLLM as local RAG engine for FO4 knowledge queries
- AnythingLLMSearch.tsx and AnythingLLMSettings.tsx added to AI platforms
- Backend bridge connects Mossy AI Chat to AnythingLLM workspace documents
- Settings panel for workspace URL, API key, and workspace slug configuration

### FO4 NPC Catalogue and Export Tools

- NPC record catalogue with faction affiliations, race data, and voice type index
- Export tools for NPC records to JSON for AI context injection
- Integrated into asset graph scan pipeline

### Backend Environment and Auth Fixes

- Fixed backend .env loading order — project root takes precedence over packaged defaults
- Fixed auth token handling for Render-hosted backend connections
- Added connection health check with retry logic on startup

---

## [5.4.66] — 2026-06-10

### Creative Director — Initial Scaffolding

- Concept art generation pipeline with Stable Diffusion integration
- Scaffold mod structure from BUILD_GUIDE.md
- VR lab quest spec writer for Unity NavMesh testing
- xEdit Script Generator — Pascal FO4Edit script auto-wires selected records into ESP
- Lab Handoff panel with project queue management
