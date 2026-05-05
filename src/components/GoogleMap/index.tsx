import styles from './GoogleMap.module.scss'
import { useState, useCallback, useMemo } from 'react'
import { GoogleMap as GoogleMapReact, useLoadScript } from '@react-google-maps/api'

import Spinner from '../UI/Spinner'
import { MAP_OPTIONS, MAP_CONFIG } from './constants'
import { useMarkerManagement } from './hooks/useMarkerManagement'

type Location = {
  id: number
  lat: number
  lng: number
}

type GoogleMapProps = {
  locations: Location[]
  selectedId: number | null
  onMarkerClick: (id: number) => void
}

const GoogleMap = ({ locations, selectedId, onMarkerClick }: GoogleMapProps) => {
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: window.__env__?.REACT_APP_GOOGLE_MAPS_API_KEY || '',
    language: 'UK',
  })

  useMarkerManagement(map, locations, selectedId, onMarkerClick)

  const onLoad = useCallback((mapInstance: google.maps.Map) => {
    setMap(mapInstance)
  }, [])

  const mapComponent = useMemo(() => {
    return (
      <GoogleMapReact
        mapContainerClassName={styles.map}
        zoom={MAP_CONFIG.MIN_ZOOM}
        center={MAP_CONFIG.CENTER}
        options={MAP_OPTIONS}
        onLoad={onLoad}
      />
    )
  }, [onLoad])

  return !isLoaded ? <Spinner /> : mapComponent
}

export default GoogleMap
