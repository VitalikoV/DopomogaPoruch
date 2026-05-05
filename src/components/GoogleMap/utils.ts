import { MAP_CONFIG } from './constants'
import { Cluster, MarkerClusterer } from '@googlemaps/markerclusterer'
import { createCustomMarker, createCustomCluster } from './marker'

type Location = {
  id: number
  lat: number
  lng: number
}

export const createMarkersFromLocations = (
  locations: Location[],
  onMarkerClick: (id: number, marker: google.maps.Marker) => void
): google.maps.Marker[] => {
  return locations.map((location) => {
    const marker = createCustomMarker(location.id, false, location.lat, location.lng)
    marker.addListener('click', () => onMarkerClick(location.id, marker))
    return marker
  })
}

export const clearPreviousMarkers = (markers: google.maps.Marker[] | null) => {
  markers?.forEach((marker) => marker.setMap(null))
}

export const setupClusterer = (
  markers: google.maps.Marker[],
  map: google.maps.Map,
  onClusterClick: (cluster: Cluster) => void
): MarkerClusterer => {
  const renderer = {
    render({ count, position }: { count: number; position: google.maps.LatLng }) {
      return createCustomCluster(count, position, map)
    },
  }

  return new MarkerClusterer({
    markers,
    map,
    renderer,
    onClusterClick: (_, cluster) => onClusterClick(cluster),
  })
}

export const panToMarker = (
  map: google.maps.Map,
  position: google.maps.LatLng,
  selected?: boolean
) => {
  map?.panTo(position)
  setTimeout(() => {
    if (selected) {
      map?.setZoom(MAP_CONFIG.MAX_ZOOM - 2)
    } else {
      const zoom = map?.getZoom()
      if (zoom && zoom < 15) {
        map?.setZoom(zoom + 4)
      } else {
        map?.setZoom(MAP_CONFIG.MAX_ZOOM)
      }
    }
  }, 100)
}

export const handleClusterClickLogic = (
  cluster: Cluster,
  map: google.maps.Map | null
) => {
  if (!cluster.markers || !map) return

  const bounds = new window.google.maps.LatLngBounds()
  cluster.markers.forEach((point) => {
    const pos = (point as google.maps.Marker).getPosition()
    if (pos) bounds.extend(pos)
  })

  map.panTo(cluster.position)
  setTimeout(() => {
    map.fitBounds(bounds)
  }, 100)
}

export const resetMapToCenter = (map: google.maps.Map) => {
  map.setCenter(MAP_CONFIG.CENTER)
  map.setZoom(MAP_CONFIG.MIN_ZOOM)
}
