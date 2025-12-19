import { useEffect, useRef } from 'react';
import L, { type LayerGroup, type Map as LeafletMap } from 'leaflet';
import type { CityOffer, FullOffer } from '../../types/offer';

type MapProps = {
  className: string;
  city: CityOffer;
  offers: Array<Pick<FullOffer, 'id' | 'location'>>;
  selectedOfferId?: string | null;
};

const defaultCustomIcon = L.icon({
  iconUrl: '/img/ico-place.svg',
  iconSize: [18, 22],
  iconAnchor: [9, 22],
});

const currentCustomIcon = L.icon({
  iconUrl: '/img/pin-active.svg',
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

function Map({
  className,
  city,
  offers,
  selectedOfferId,
}: MapProps): React.JSX.Element {
  const mapRef = useRef<HTMLElement | null>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const markerLayerRef = useRef<LayerGroup | null>(null);

  useEffect(() => {
    if (mapRef.current === null) {
      return;
    }

    if (mapInstanceRef.current !== null) {
      return;
    }

    const mapInstance = L.map(mapRef.current).setView(
      [city.location.latitude, city.location.longitude],
      city.location.zoom,
    );

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(mapInstance);

    markerLayerRef.current = L.layerGroup().addTo(mapInstance);
    mapInstanceRef.current = mapInstance;

    mapInstance.invalidateSize();

    return () => {
      mapInstance.remove();
      mapInstanceRef.current = null;
      markerLayerRef.current = null;
    };
  }, [city.location.latitude, city.location.longitude, city.location.zoom]);

  useEffect(() => {
    const mapInstance = mapInstanceRef.current;
    if (mapInstance === null) {
      return;
    }

    mapInstance.setView(
      [city.location.latitude, city.location.longitude],
      city.location.zoom,
    );
  }, [city.location.latitude, city.location.longitude, city.location.zoom]);

  useEffect(() => {
    const markerLayer = markerLayerRef.current;
    if (markerLayer === null) {
      return;
    }

    markerLayer.clearLayers();

    offers.forEach((offer) => {
      L.marker([offer.location.latitude, offer.location.longitude], {
        icon: offer.id === selectedOfferId ? currentCustomIcon : defaultCustomIcon,
      }).addTo(markerLayer);
    });
  }, [offers, selectedOfferId]);

  return <section className={className} ref={mapRef}></section>;
}

export { Map };
