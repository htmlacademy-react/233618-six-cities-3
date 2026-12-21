import leaflet from 'leaflet';
import { useEffect, useRef, memo } from 'react';
import useMap from '../../hooks/use-map';
import type { City, Offer, FullOffer } from '../../types/offers';
import { SRC_MARKER_DEFAULT, SRC_MARKER_CURRENT } from '../../const';

type mapProps = {
  city: City;
  offers: (Offer | FullOffer)[];
  selectedOffer: Offer | FullOffer | Record<string, never>;
};

const defaultCustomIcon = leaflet.icon({
  iconUrl: SRC_MARKER_DEFAULT,
  iconSize: [27, 39],
  iconAnchor: [27, 39],
});

const currentCustomIcon = leaflet.icon({
  iconUrl: SRC_MARKER_CURRENT,
  iconSize: [27, 39],
  iconAnchor: [27, 39],
});

function MapComponent({ city, offers, selectedOffer }: mapProps) {
  const mapRef = useRef(null);
  const map = useMap(mapRef, city);
  const { latitude, longitude } = city.location;

  useEffect(() => {
    if (map) {
      map.panTo([latitude, longitude]);

      const markerLayer = leaflet.layerGroup().addTo(map);

      offers.forEach((offer) => {
        leaflet
          .marker(
            {
              lat: offer.location.latitude,
              lng: offer.location.longitude,
            },
            {
              icon:
                offer.id === selectedOffer.id
                  ? currentCustomIcon
                  : defaultCustomIcon,
            },
          )
          .addTo(markerLayer);
      });

      return () => {
        map.removeLayer(markerLayer);
      };
    }
  }, [map, offers, selectedOffer, latitude, longitude]);

  return <div style={{ height: '579px' }} ref={mapRef}></div>;
}

const Map = memo(MapComponent);

export default Map;
