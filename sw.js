// Tự sinh bởi vite.web.config.ts (T48 PWA). Không sửa tay.
const CACHE_PREFIX = "engrafy-precache-"
const CACHE_NAME = "engrafy-precache-8cae8da6a477"
const PRECACHE_URLS = [
  "./assets/DejaVuSans-Bold-D3XZ3B4H.ttf",
  "./assets/DejaVuSans-BoldOblique-DbcNr4hY.ttf",
  "./assets/DejaVuSans-CHjR2eXl.ttf",
  "./assets/DejaVuSans-Oblique-0Gknk7ff.ttf",
  "./assets/DejaVuSansMono-Bold-DvCRqGUw.ttf",
  "./assets/DejaVuSansMono-BpbqSJXz.ttf",
  "./assets/KaTeX_AMS-Regular-BQhdFMY1.woff2",
  "./assets/KaTeX_AMS-Regular-DMm9YOAa.woff",
  "./assets/KaTeX_AMS-Regular-DRggAlZN.ttf",
  "./assets/KaTeX_Caligraphic-Bold-ATXxdsX0.ttf",
  "./assets/KaTeX_Caligraphic-Bold-BEiXGLvX.woff",
  "./assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2",
  "./assets/KaTeX_Caligraphic-Regular-CTRA-rTL.woff",
  "./assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2",
  "./assets/KaTeX_Caligraphic-Regular-wX97UBjC.ttf",
  "./assets/KaTeX_Fraktur-Bold-BdnERNNW.ttf",
  "./assets/KaTeX_Fraktur-Bold-BsDP51OF.woff",
  "./assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2",
  "./assets/KaTeX_Fraktur-Regular-CB_wures.ttf",
  "./assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2",
  "./assets/KaTeX_Fraktur-Regular-Dxdc4cR9.woff",
  "./assets/KaTeX_Main-Bold-Cx986IdX.woff2",
  "./assets/KaTeX_Main-Bold-Jm3AIy58.woff",
  "./assets/KaTeX_Main-Bold-waoOVXN0.ttf",
  "./assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2",
  "./assets/KaTeX_Main-BoldItalic-DzxPMmG6.ttf",
  "./assets/KaTeX_Main-BoldItalic-SpSLRI95.woff",
  "./assets/KaTeX_Main-Italic-3WenGoN9.ttf",
  "./assets/KaTeX_Main-Italic-BMLOBm91.woff",
  "./assets/KaTeX_Main-Italic-NWA7e6Wa.woff2",
  "./assets/KaTeX_Main-Regular-B22Nviop.woff2",
  "./assets/KaTeX_Main-Regular-Dr94JaBh.woff",
  "./assets/KaTeX_Main-Regular-ypZvNtVU.ttf",
  "./assets/KaTeX_Math-BoldItalic-B3XSjfu4.ttf",
  "./assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2",
  "./assets/KaTeX_Math-BoldItalic-iY-2wyZ7.woff",
  "./assets/KaTeX_Math-Italic-DA0__PXp.woff",
  "./assets/KaTeX_Math-Italic-flOr_0UB.ttf",
  "./assets/KaTeX_Math-Italic-t53AETM-.woff2",
  "./assets/KaTeX_SansSerif-Bold-CFMepnvq.ttf",
  "./assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2",
  "./assets/KaTeX_SansSerif-Bold-DbIhKOiC.woff",
  "./assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2",
  "./assets/KaTeX_SansSerif-Italic-DN2j7dab.woff",
  "./assets/KaTeX_SansSerif-Italic-YYjJ1zSn.ttf",
  "./assets/KaTeX_SansSerif-Regular-BNo7hRIc.ttf",
  "./assets/KaTeX_SansSerif-Regular-CS6fqUqJ.woff",
  "./assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2",
  "./assets/KaTeX_Script-Regular-C5JkGWo-.ttf",
  "./assets/KaTeX_Script-Regular-D3wIWfF6.woff2",
  "./assets/KaTeX_Script-Regular-D5yQViql.woff",
  "./assets/KaTeX_Size1-Regular-C195tn64.woff",
  "./assets/KaTeX_Size1-Regular-Dbsnue_I.ttf",
  "./assets/KaTeX_Size1-Regular-mCD8mA8B.woff2",
  "./assets/KaTeX_Size2-Regular-B7gKUWhC.ttf",
  "./assets/KaTeX_Size2-Regular-Dy4dx90m.woff2",
  "./assets/KaTeX_Size2-Regular-oD1tc_U0.woff",
  "./assets/KaTeX_Size3-Regular-CTq5MqoE.woff",
  "./assets/KaTeX_Size3-Regular-DgpXs0kz.ttf",
  "./assets/KaTeX_Size4-Regular-BF-4gkZK.woff",
  "./assets/KaTeX_Size4-Regular-DWFBv043.ttf",
  "./assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2",
  "./assets/KaTeX_Typewriter-Regular-C0xS9mPB.woff",
  "./assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2",
  "./assets/KaTeX_Typewriter-Regular-D3Ib7_Hf.ttf",
  "./assets/MarkdownPane-B_q3N0Tn.js",
  "./assets/MindmapPane-BWI1UvNX.js",
  "./assets/PdfPane-D4T3Trio.css",
  "./assets/PdfPane-mOS8qixV.js",
  "./assets/_commonjs-dynamic-modules-TDtrdbi3.js",
  "./assets/_commonjsHelpers-BosuxZz1.js",
  "./assets/abnfDiagram-XWFEHMT6-DRBtI1vO.js",
  "./assets/architectureDiagram-CSQXQB3N-CkoEs4al.js",
  "./assets/blockDiagram-BEDRHYPZ-Wrh1F60-.js",
  "./assets/bpmnIcons-APHXDYXF-ByGoYv9M.js",
  "./assets/c4Diagram-M2UUVUY5-CRo_NhIY.js",
  "./assets/chunk-2Q5K7J3B-CQPJveTA.js",
  "./assets/chunk-3BJB4PZV-CkCGbZvS.js",
  "./assets/chunk-3GCGMST5-Bdva0RYj.js",
  "./assets/chunk-5VM5RSS4-C5kI-uLv.js",
  "./assets/chunk-7U7NFRK5-DbvPnCzB.js",
  "./assets/chunk-CNRTWJTD-SJhqVX-j.js",
  "./assets/chunk-D5HYT7QG-SpmlqDXg.js",
  "./assets/chunk-EBZ3SEQC-DIhboIFW.js",
  "./assets/chunk-JWPE2WC7-RiqlJqUR.js",
  "./assets/chunk-KTR4FSNJ-F5vBFdW9.js",
  "./assets/chunk-XXDRQBXY-D2jrvErr.js",
  "./assets/classDiagram-v2-IZLYA2OM-C2Q7o3UL.js",
  "./assets/cose-bilkent-JH36ORCC-DCl3CLKj.js",
  "./assets/cursor-editorTextHighlight-kG3uUOwL.svg",
  "./assets/cynefin-EF2NZ3EQ-BnRgbaaU.js",
  "./assets/cynefinDiagram-NJNITYFG-CX1enzlX.js",
  "./assets/cytoscape.esm-CPs7pXCR.js",
  "./assets/d3-scale-DlYbYB9H.js",
  "./assets/dagre-KIHZ2IZ3-BgAa6bON.js",
  "./assets/diagram-7YQZDPLS-1GWnfUiF.js",
  "./assets/diagram-QBROCOUO-CnfjlOVP.js",
  "./assets/diagram-RJJCUUZO-IZZwuUsp.js",
  "./assets/diagram-WERXNKYE-C-1DKVk8.js",
  "./assets/diagram-YHHI257C-Cve2gz2p.js",
  "./assets/diagram-YR4HJLHV-C3AW-ezg.js",
  "./assets/dist-BOdqQ3JH.js",
  "./assets/ebnfDiagram-N527522P-MXDSzeR5.js",
  "./assets/editor-D5Hmieyx.js",
  "./assets/elk-O5DQBFGD-COzhx3jq.js",
  "./assets/erDiagram-GT5GOJPG-CPCdsi-w.js",
  "./assets/flowDiagram-JAYNFW54-D3_OY0-d.js",
  "./assets/ganttDiagram-3PRQTZWP-DsvGxlEX.js",
  "./assets/gitGraphDiagram-VXDFKS5L-C5bePjw7.js",
  "./assets/graph-C65-1Ova.js",
  "./assets/grid-E2QIVN74-BziPHrc6.js",
  "./assets/index-C-5aAxwK.js",
  "./assets/infoDiagram-ATMJ4U3S-mOzcYve6.js",
  "./assets/ishikawaDiagram-S3EKX5GW-DrU1rE50.js",
  "./assets/journeyDiagram-POQNLL5X-CHu7vVy9.js",
  "./assets/kanban-definition-BH5XI6FM-DgqueHat.js",
  "./assets/katex-CNToK3c3.css",
  "./assets/katex-DLSO0Xi6.js",
  "./assets/katex-IejJBL89.js",
  "./assets/lc-BHwI1br-.js",
  "./assets/main-C1BCL81p.js",
  "./assets/main-DXb2j-c9.css",
  "./assets/mammoth.browser-rloGnMt1.js",
  "./assets/mermaid.core-DZC0vwyW.js",
  "./assets/mindmap-definition-WVAN44T4-DFcCRnxY.js",
  "./assets/pcm-worklet-DIRNCZVA.js",
  "./assets/pdf-ksa_hnld.js",
  "./assets/pdf.worker.min-yatZIOMy.mjs",
  "./assets/pegDiagram-D4NLKWP3-J_jPj5dk.js",
  "./assets/pieDiagram-36ENHN4W-C-eJM70d.js",
  "./assets/quadrantDiagram-ZQUDMS73-uN-x7p5Y.js",
  "./assets/railroadDiagram-JIZHGYPL-CC5NR_Tj.js",
  "./assets/render-VIF2ZAQL-DubNuSxl.js",
  "./assets/requirementDiagram-AXW2TVFA-CUXN24gZ.js",
  "./assets/runtime-Bm2vZ5Ia.js",
  "./assets/sankeyDiagram-FBCJTAIF-BdYF0xOC.js",
  "./assets/sequenceDiagram-3LA2ROMG-UCJFVgtm.js",
  "./assets/sizeCapture-2Q2CQKSF-BALQ1zUd.js",
  "./assets/sqlite3-k2cTanUO.wasm",
  "./assets/sqlite3-opfs-async-proxy-DeAec6oc.js",
  "./assets/sqlite3-worker1-vDdu2yxS.js",
  "./assets/stateDiagram-v2-XZFR63ZJ-BLF_U4cT.js",
  "./assets/swimlanes-YQL5WMAO-Bn8n8Qi0.js",
  "./assets/swimlanesDiagram-BA3ZWDFA-Be7pKnOu.js",
  "./assets/timeline-definition-7Z437IG3-BWkFjLQW.js",
  "./assets/usecaseDiagram-RDK6N6HP-Bx84MWOp.js",
  "./assets/vennDiagram-SHRQU5PJ-Q4gqJvvU.js",
  "./assets/wardleyDiagram-F3OXNVQS-Cr2qmJR7.js",
  "./assets/worker-DDA8yOk4.js",
  "./assets/xychartDiagram-GDYJKCDI-DQe1Nv5s.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512-maskable.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./index.html",
  "./manifest.webmanifest"
]
const CONCURRENCY = 8

const scoped = (rel) => new URL(rel, self.registration.scope).href

async function openPrevCaches() {
  const keys = await caches.keys()
  const prev = keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
  return Promise.all(prev.map((k) => caches.open(k)))
}

async function precacheAll() {
  const cache = await caches.open(CACHE_NAME)
  const prevCaches = await openPrevCaches()
  let idx = 0
  const worker = async () => {
    while (idx < PRECACHE_URLS.length) {
      const rel = PRECACHE_URLS[idx++]
      const url = scoped(rel)
      // Tài nguyên trong assets/ có mã băm nội dung do Vite sinh: tái dùng từ cache bản trước để cập nhật nhanh.
      if (rel.startsWith('./assets/')) {
        let reused = null
        for (const prev of prevCaches) {
          reused = await prev.match(url)
          if (reused) break
        }
        if (reused) {
          await cache.put(url, reused.clone())
          continue
        }
      }
      const res = await fetch(url, { cache: 'reload' })
      if (!res.ok) throw new Error('Precache failed: ' + rel + ' (' + res.status + ')')
      // Chuẩn hóa response bị redirect (vd Cloudflare Pages Pretty URLs 308 /index.html → /):
      // Fetch spec cấm trả response có redirected=true cho điều hướng (redirect: 'manual').
      let clean = res
      if (res.redirected) {
        const headers = new Headers(res.headers)
        headers.delete('content-encoding')
        headers.delete('content-length')
        clean = new Response(await res.arrayBuffer(), {
          status: res.status,
          statusText: res.statusText,
          headers,
        })
      }
      await cache.put(url, clean)
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, PRECACHE_URLS.length) }, worker))
}

self.addEventListener('install', (event) => {
  // Để bản mới đợi ở trạng thái waiting, giao diện hiện "Có bản mới · Tải lại".
  event.waitUntil(precacheAll())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') void self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  const scope = self.registration.scope
  if (url.origin !== self.location.origin || !url.href.startsWith(scope)) return
  if (url.href === scoped('./sw.js')) return

  if (req.mode === 'navigate') {
    const indexUrl = scoped('./index.html')
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => (await cache.match(indexUrl)) || fetch(req))
    )
    return
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const hit = (await cache.match(req)) || (await cache.match(url.origin + url.pathname))
      return hit || fetch(req)
    })
  )
})
