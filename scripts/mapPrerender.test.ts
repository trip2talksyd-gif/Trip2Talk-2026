import assert from 'node:assert/strict'
import test from 'node:test'
import { createServer, type ViteDevServer } from 'vite'

test('the places page and its map render without a window object', async () => {
  assert.equal(typeof globalThis.window, 'undefined')
  const vite: ViteDevServer = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  })
  try {
    const probe = await vite.ssrLoadModule('/scripts/mapSsrProbe.tsx')
    const page = probe.placesHtml()
    assert.match(page, /จุดหมาย/)
    const html = probe.mapHtml()
    assert.match(html, /data-map-placeholder/)
    assert.doesNotMatch(html, /leaflet/)
  } finally {
    await vite.close()
  }
})
