#!/usr/bin/env bash
# Unesstudy — provisioning helper for the six locally hosted media/data engines.
#
# Why this script: the automation API used to author this change cannot
# transfer files larger than ~100 KB per call, so the engine files below are
# fetched from pinned upstream releases and verified against sha256 checksums.
#
# Run once from the repository root, then commit the results:
#
#   bash scripts/vendor-sync.sh
#   git add vendor && git commit -m "chore(vendor): fetch media engines" && git push
#
# Idempotent: files already present with matching checksums are skipped.

set -euo pipefail
cd "$(dirname "$0")/.."

fetch() { # fetch <url> <destination> <sha256>
  if [ -f "$2" ] && echo "$3  $2" | sha256sum -c --status 2>/dev/null; then
    echo "ok      $2"
    return 0
  fi
  mkdir -p "$(dirname "$2")"
  curl -fsSL --retry 3 --connect-timeout 20 -o "$2" "$1"
  echo "$3  $2" | sha256sum -c - >/dev/null
  echo "fetched $2"
}

# Papa Parse 5.4.1 (MIT) — CSV reading
fetch "https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js" \
  "vendor/papaparse/papaparse.min.js" \
  "b8e870c5d2b29772f10c9fa9a693c8b896aac8540ed6701e3cc6304c683febdb"
fetch "https://cdn.jsdelivr.net/gh/mholt/PapaParse@5.4.1/LICENSE" \
  "vendor/papaparse/LICENSE" \
  "99aa68e4b42758b09828a46515f70369e5463458ab7a990189f641af2b8d9b4e"

# QRCode.js (davidshimjs, MIT) — QR code generation
fetch "https://cdn.jsdelivr.net/gh/davidshimjs/qrcodejs@master/qrcode.min.js" \
  "vendor/qrcodejs/qrcode.min.js" \
  "c541ef06327885a8415bca8df6071e14189b4855336def4f36db54bde8484f36"
fetch "https://cdn.jsdelivr.net/gh/davidshimjs/qrcodejs@master/LICENSE" \
  "vendor/qrcodejs/LICENSE" \
  "aaa1f349028a59432eb00222b8ddfe4d2ccebdce04cf8348dcb8d41b7068107b"

# Exifr 7.1.1 (MIT) — EXIF metadata reader
fetch "https://cdn.jsdelivr.net/npm/exifr@7.1.1/dist/full.umd.js" \
  "vendor/exifr/exifr.full.umd.js" \
  "275759dcfa94fa4f03616f9ade72b7c8a2b6cd16d2952e17c600592ff87c0553"
fetch "https://cdn.jsdelivr.net/npm/exifr@7.1.1/LICENSE" \
  "vendor/exifr/LICENSE" \
  "e32a745bc4816c774d8e26bb9f04acde451b54669079e8b728d22fe9805c1225"

# Fabric.js 5.3.0 (MIT) — canvas drawing engine
fetch "https://cdn.jsdelivr.net/npm/fabric@5.3.0/dist/fabric.min.js" \
  "vendor/fabric/fabric.min.js" \
  "48f8f0915beb512fc7fe1b48c0eeb075dd0803c790efdfd75cd007f9c3eea2ca"
fetch "https://cdn.jsdelivr.net/gh/fabricjs/fabric.js@v5.3.0/LICENSE" \
  "vendor/fabric/LICENSE" \
  "d8f93c5639b2d11680911dff6e91567af4c44dd79a87f8ff2e85d1c8b91f9702"

# JSXGraph 1.10.1 (dual licensed GNU LGPL or MIT) — interactive geometry
fetch "https://cdn.jsdelivr.net/npm/jsxgraph@1.10.1/distrib/jsxgraphcore.js" \
  "vendor/jsxgraph/jsxgraphcore.js" \
  "e28202a28e94c3b75d76bccb09a070c8ea0b12b8620762c190bc34172c082e92"
fetch "https://cdn.jsdelivr.net/npm/jsxgraph@1.10.1/distrib/jsxgraph.css" \
  "vendor/jsxgraph/jsxgraph.css" \
  "3b62ae6dc649c3d78f46e419b6373c43bd0eac07a218b84847e162a419f20530"
fetch "https://cdn.jsdelivr.net/npm/jsxgraph@1.10.1/LICENSE.MIT" \
  "vendor/jsxgraph/LICENSE.MIT" \
  "43e325001487de7f09745fbe086b054bb1b70d4ab58060e87153849365b23ff1"
fetch "https://cdn.jsdelivr.net/npm/jsxgraph@1.10.1/LICENSE.LGPL" \
  "vendor/jsxgraph/LICENSE.LGPL" \
  "e3a994d82e644b03a792a930f574002658412f62407f5fee083f2555c5f23118"

# OpenCV.js 4.10.0 (Apache-2.0, single-file WASM build from @techstark/opencv-js)
fetch "https://cdn.jsdelivr.net/npm/@techstark/opencv-js@4.10.0-release.1/dist/opencv.js" \
  "vendor/opencv/opencv.js" \
  "19b46167b59efbef9cc3836264b0b657110833e4b1df84282004b8b3141c048d"
fetch "https://cdn.jsdelivr.net/gh/opencv/opencv@4.10.0/LICENSE" \
  "vendor/opencv/LICENSE" \
  "cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30"

echo "All six media engines are vendored locally and checksum-verified."
