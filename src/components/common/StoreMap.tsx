import { useEffect, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { store } from '@/data/store';
import {
  distanceMeters,
  formatDistance,
  osmDirectionsLink,
  osmShopLink,
  type LatLng,
} from '@/utils/maps';

const SHOP: LatLng = { lat: store.location.lat, lng: store.location.lng };

/** Repère de la boutique : épingle sombre avec un cœur jaune (pas d'image externe) */
const shopIcon = L.divIcon({
  className: '',
  html: `<div style="position:relative;width:40px;height:52px">
    <svg viewBox="0 0 40 52" width="40" height="52" style="filter:drop-shadow(0 4px 4px rgba(0,0,0,.3))">
      <path d="M20 51C20 51 38 31.5 38 19A18 18 0 0 0 2 19C2 31.5 20 51 20 51Z" fill="#2B2A26"/>
      <circle cx="20" cy="19" r="8" fill="#FFD84D"/>
    </svg></div>`,
  iconSize: [40, 52],
  iconAnchor: [20, 51],
  popupAnchor: [0, -46],
});

/** Position du visiteur : point bleu */
const userIcon = L.divIcon({
  className: '',
  html: '<div style="width:18px;height:18px;border-radius:50%;background:#2F6FC4;border:3px solid #fff;box-shadow:0 0 0 2px rgba(47,111,196,.35)"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

type GeoState =
  | { status: 'idle' }
  | { status: 'locating' }
  | { status: 'found'; position: LatLng }
  | { status: 'error'; message: string };

const GEO_ERRORS: Record<number, string> = {
  1: 'Accès à votre position refusé. Autorisez la localisation dans votre navigateur pour calculer l’itinéraire.',
  2: 'Position introuvable pour le moment. Vérifiez que la localisation de votre appareil est activée.',
  3: 'La localisation a pris trop de temps. Réessayez.',
};

/** Recadre la carte pour montrer la boutique et le visiteur */
function FitToUser({ position }: { position: LatLng | null }) {
  const map = useMap();
  useEffect(() => {
    if (position)
      map.fitBounds(L.latLngBounds([SHOP, position]), { padding: [48, 48], maxZoom: 17 });
  }, [map, position]);
  return null;
}

export function StoreMap({ className = '' }: { className?: string }) {
  const [geo, setGeo] = useState<GeoState>({ status: 'idle' });
  const user = geo.status === 'found' ? geo.position : null;

  const locate = () => {
    if (!('geolocation' in navigator)) {
      setGeo({
        status: 'error',
        message: 'La géolocalisation n’est pas disponible sur cet appareil.',
      });
      return;
    }
    setGeo({ status: 'locating' });
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setGeo({
          status: 'found',
          position: { lat: pos.coords.latitude, lng: pos.coords.longitude },
        }),
      (err) =>
        setGeo({
          status: 'error',
          message: GEO_ERRORS[err.code] ?? 'Impossible de vous localiser.',
        }),
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 60_000 },
    );
  };

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10 ${className}`}
    >
      <div className="relative min-h-[340px] flex-1">
        <MapContainer
          center={SHOP}
          zoom={17}
          scrollWheelZoom={false}
          className="absolute inset-0 z-0 size-full"
          attributionControl
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            maxZoom={19}
          />
          <Marker position={SHOP} icon={shopIcon}>
            <Popup>
              <strong>{store.name}</strong>
              <br />
              {store.location.landmark}
              <br />
              {store.address}, {store.city}
            </Popup>
          </Marker>
          {user && <Marker position={user} icon={userIcon} title="Vous êtes ici" />}
          <FitToUser position={user} />
        </MapContainer>

        <button
          type="button"
          onClick={locate}
          disabled={geo.status === 'locating'}
          className="absolute top-3 right-3 z-[500] rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-md ring-1 ring-ink/10 transition-colors hover:bg-primary-100 disabled:opacity-70"
        >
          {geo.status === 'locating'
            ? 'Localisation…'
            : user
              ? 'Actualiser ma position'
              : 'Me localiser'}
        </button>
      </div>

      <div className="space-y-3 p-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-ink/50 uppercase">
              La boutique
            </p>
            <p className="font-semibold">
              {store.address}, {store.city}
            </p>
            <p className="text-sm text-ink/65">{store.location.landmark}</p>
          </div>
          <a
            href={osmDirectionsLink(user ?? undefined)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-primary-50 transition-colors hover:bg-flag-green"
          >
            {user ? 'Itinéraire depuis ma position' : 'Itinéraire'}
          </a>
        </div>

        {user && (
          <p className="rounded-xl bg-primary-100 px-4 py-2.5 text-sm" role="status">
            Vous êtes à environ <strong>{formatDistance(distanceMeters(user, SHOP))}</strong> de la
            boutique (à vol d’oiseau).
          </p>
        )}
        {geo.status === 'error' && (
          <p className="rounded-xl bg-[#CE1126]/10 px-4 py-2.5 text-sm text-[#CE1126]" role="alert">
            {geo.message}
          </p>
        )}
        <a
          href={osmShopLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center text-xs font-semibold text-ink/60 underline-offset-4 hover:text-ink hover:underline"
        >
          Ouvrir dans OpenStreetMap
        </a>
      </div>
    </div>
  );
}
