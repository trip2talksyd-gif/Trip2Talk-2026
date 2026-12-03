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
    const server = await vite.ssrLoadModule('/src/entry-server.tsx')
    const page = server.render('/learn/places', [])
    assert.match(page.html, /จุดหมาย/)

    const React = await vite.ssrLoadModule('react')
    const { renderToString } = await vite.ssrLoadModule('react-dom/server')
    const map = await vite.ssrLoadModule('/src/components/spots/SpotsMap.tsx')
    const html = renderToString(
      React.createElement(map.default, {
        spots: [],
        selectedId: null,
        onSelect: () => {},
      }),
    )
    assert.match(html, /data-map-placeholder/)
    assert.doesNotMatch(html, /leaflet/)
  } finally {
    await vite.close()
  }
})
