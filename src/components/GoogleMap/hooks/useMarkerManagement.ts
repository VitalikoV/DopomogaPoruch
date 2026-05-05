import { useState, useEffect, useCallback } from 'react'
import { Cluster } from '@googlemaps/markerclusterer'
import {
  createMarkersFromLocations,
  clearPreviousMarkers,
  setupClusterer,
  panToMarker,
  handleClusterClickLogic,
  resetMapToCenter,
} from '../utils'

type Location = {
  id: number
  lat: number
  lng: number
}

export const useMarkerManagement = (
  map: google.maps.Map | null,
  locations: Location[],
  selectedId: number | null,
  onMarkerClick: (id: number) => void
) => {
  const [markers, setMarkers] = useState<google.maps.Marker[] | null>(null)
  const [clusterer, setClusterer] = useState<any>(null)
  const [selectedMarker, setSelectedMarker] = useState<google.maps.Marker | null>(null)

  const handleMarkerClick = useCallback(
    (id: number, marker: google.maps.Marker) => {
      onMarkerClick(id)
      const position = marker.getPosition()
      if (position && map) {
        panToMarker(map, position, true)
      }
    },
    [map, onMarkerClick]
  )

  const handleClusterClick = useCallback(
    (cluster: Cluster) => {
      handleClusterClickLogic(cluster, map)
    },
    [map]
  )

  // Initialize markers and clusterer
  useEffect(() => {
    if (!map) return

    const newMarkers = createMarkersFromLocations(locations, handleMarkerClick)
    clearPreviousMarkers(markers)
    setMarkers(newMarkers)

    const newClusterer = setupClusterer(newMarkers, map, handleClusterClick)
    setClusterer(newClusterer)
  }, [locations, map, handleMarkerClick, handleClusterClick])

  // Handle selected marker navigation
  useEffect(() => {
    if (!markers || !map) return

    if (selectedId) {
      const point = markers.find((marker) => marker.get('id') === selectedId)
      if (point) {
        const position = point.getPosition()
        if (position) {
          panToMarker(map, position)
        }
        setSelectedMarker(point)
      }
    } else {
      resetMapToCenter(map)
      setSelectedMarker(null)
    }
  }, [selectedId, map, markers])

  return { markers, clusterer, selectedMarker }
}
