import styles from './GoogleMap.module.scss'
import { createCustomMarker, createCustomCluster } from './marker'
import { useState, useEffect, useCallback, useMemo } from 'react'
import { GoogleMap as GoogleMapReact, useLoadScript } from '@react-google-maps/api'
import { type Cluster, MarkerClusterer } from '@googlemaps/markerclusterer'

import markerIcon from '../../assets/icons/ic_marker.svg'
import markerHoverIcon from '../../assets/icons/ic_marker_hover.svg'
import Spinner from '../UI/Spinner'

// const MAP_RESTRICTION_BOUNDS_UA = { north: 52.72, south: 44, west: 22.05, east: 40.25 }
const MAP_CENTER = { lat: 48.84421678574725, lng: 31.253911335235795 };
const MIN_ZOOM = 6;
const MAX_ZOOM = 19;

type Location = {
  id: number;
  lat: number;
  lng: number;
};

type GoogleMapProps = {
  locations: Location[];
  selectedId: number | null;
  onMarkerClick: (id: number) => void;
};

const mapOptions = {
  streetViewControl: false,
  fullscreenControl: false,
  mapTypeControl: false,
  clickableIcons: false,
  maxZoom: MAX_ZOOM,
  minZoom: MIN_ZOOM,
};

const GoogleMap = ({ locations, selectedId, onMarkerClick }: GoogleMapProps) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [clusterer, setClusterer] = useState<MarkerClusterer | null>(null);
  const [markers, setMarkers] = useState<google.maps.Marker[] | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<google.maps.Marker | null>(null);
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: window.__env__?.REACT_APP_GOOGLE_MAPS_API_KEY || '',
    language: 'UK',
  });

  const handleMarkerClick = useCallback(
    (id: number, marker: google.maps.Marker) => {
      onMarkerClick(id);
      const position = marker.getPosition();
      if (position) panToMarker(position, true);
    },
    [onMarkerClick]
  );

  useEffect(() => {
    if (map) {
      const points: google.maps.Marker[] = [];
      locations.forEach((location) => {
        const marker = createCustomMarker(location.id, false, location.lat, location.lng);
        marker.addListener('click', () => handleMarkerClick(location.id, marker));
        points.push(marker);
      });

      setMarkers((current) => {
        current?.forEach((marker) => marker.setMap(null));
        return points;
      });

      const renderer = {
        render({ count, position }: { count: number; position: google.maps.LatLng }) {
          return createCustomCluster(count, position, map);
        },
      };

      const updatedClusterer = new MarkerClusterer({
        markers: points,
        map,
        renderer,
        onClusterClick: (_, cluster) => handleClusterClick(cluster),
      });

      setClusterer(updatedClusterer);
    }
  }, [handleMarkerClick, locations, map]);

  useEffect(() => {
    if (markers && map) {
      if (selectedId) {
        const point = markers.find((marker) => marker.get('id') === selectedId);
        if (point) {
          const position = point.getPosition();
          if (position) panToMarker(position);
          setSelectedMarker(point);
        }
      } else {
        map.setCenter(MAP_CENTER);
        map.setZoom(MIN_ZOOM);
        setSelectedMarker(null);
      }
    }
  }, [selectedId, map, markers]);

  const handleClusterClick = (cluster: Cluster) => {
    if (cluster.markers) {
      const bounds = new window.google.maps.LatLngBounds();
      for (const point of cluster.markers) {
        const pos = (point as google.maps.Marker).getPosition();
        if (pos) bounds.extend(pos);
      }
      map?.panTo(cluster.position);
      setTimeout(() => {
        map?.fitBounds(bounds);
      }, 100);
    }
  };

  const onLoad = useCallback((mapInstance: google.maps.Map) => {
    setMap(mapInstance);
  }, []);

  const panToMarker = (position: google.maps.LatLng, selected?: boolean) => {
    map?.panTo(position);
    setTimeout(() => {
      if (selected) map?.setZoom(MAX_ZOOM - 2);
      else {
        const zoom = map?.getZoom();
        if (zoom && zoom < 15) map?.setZoom(zoom + 4);
        else map?.setZoom(MAX_ZOOM);
      }
    }, 100);
  };

  const initializedMap = useMemo(() => {
    return (
      <GoogleMapReact
        mapContainerClassName={styles.map}
        zoom={MIN_ZOOM}
        center={MAP_CENTER}
        options={mapOptions}
        onLoad={onLoad}
      />
    );
  }, [onLoad]);

  return !isLoaded ? <Spinner /> : initializedMap;
};

export default GoogleMap
  
