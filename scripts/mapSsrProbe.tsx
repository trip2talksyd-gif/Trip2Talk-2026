import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import SpotsMap from '../src/components/spots/SpotsMap'
import { render } from '../src/entry-server'

export function placesHtml(): string {
  return render('/learn/places', []).html
}

export function mapHtml(): string {
  return renderToString(
    createElement(SpotsMap, {
      spots: [],
      selectedId: null,
      onSelect: () => {},
    }),
  )
}
