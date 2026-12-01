import { store } from '@/data/store';

export interface LatLng {
  lat: number;
  lng: number;
}

const shop = store.location;

/** La boutique sur openstreetmap.org (repère + zoom rue) */
export const osmShopLink = () =>
  `https://www.openstreetmap.org/?mlat=${shop.lat}&mlon=${shop.lng}#map=18/${shop.lat}/${shop.lng}`;

/** Itinéraire OpenStreetMap jusqu'à la boutique (depuis `from` si connu, sinon point de départ à choisir) */
export const osmDirectionsLink = (from?: LatLng) =>
  `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${
    from ? `${from.lat.toFixed(6)},${from.lng.toFixed(6)}` : ''
  }%3B${shop.lat},${shop.lng}`;

/** Distance à vol d'oiseau en mètres (formule de haversine) */
export function distanceMeters(a: LatLng, b: LatLng): number {
  const R = 6_371_000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** 850 → « 850 m », 3420 → « 3,4 km » */
export function formatDistance(meters: number): string {
  if (meters < 1000) return `${Math.round(meters / 10) * 10} m`;
  return `${(meters / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} km`;
}
