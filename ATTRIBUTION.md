# Third-party assets

## F-16C Fighting Falcon high-detail model

- Project: **Multi-UAV Cooperative Target Tracking**
- Author: **huseyintutan**
- Source: <https://github.com/huseyintutan/Multi-UAV-Cooperative-Target-Tracking>
- License: GPLv3 (`vendor/F16_SOURCE_LICENSE.txt`)
- Upstream simulator framework: `harfang3d/dogfight-sandbox-hg2`
- Changes made for this project:
  - Parsed the HGFF geometry and Harfang scene graph
  - Rebuilt the F-16 scene in Blender 4.5
  - Excluded dummy markers, collision volumes, and hidden oversized interior parts
  - Converted Harfang PBR materials to glTF metallic/roughness materials
  - Repacked and slightly darkened the 2K aircraft albedo for display
  - Exported the 301,011-triangle GLB used by `fighter.html`

An earlier, lower-detail F-15 experiment was based on OpenGameArt's
“fighter jets” collection by Captain_Ahab_62 under CC0. It remains in the
repository history for comparison and is no longer used by the viewer.

## Interactive viewer

- Package: `@google/model-viewer` 4.4.0
- Source: <https://github.com/google/model-viewer>
- License: Apache-2.0
- The complete license text is included at `vendor/MODEL_VIEWER_LICENSE.txt`.

## Sculta WASM Lab

- Project: `wrong-nebula/sculta` 0.4.7
- Source: <https://github.com/wrong-nebula/sculta>
- License: GPL-3.0-or-later
- The complete license text is included at `LICENSE`.
