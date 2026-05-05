const MAP_CENTER = { lat: 48.84421678574725, lng: 31.253911335235795 }
const MIN_ZOOM = 6
const MAX_ZOOM = 19

export const MAP_OPTIONS = {
  streetViewControl: false,
  fullscreenControl: false,
  mapTypeControl: false,
  clickableIcons: false,
  maxZoom: MAX_ZOOM,
  minZoom: MIN_ZOOM,
}

export const MAP_CONFIG = {
  CENTER: MAP_CENTER,
  MIN_ZOOM,
  MAX_ZOOM,
} as const
