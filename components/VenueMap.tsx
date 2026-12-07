import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export type Venue = {
  name: string;
  address: string;
  lat: number;
  lng: number;
};

export function VenueMap({ venue }: { venue: Venue }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current).setView([venue.lat, venue.lng], 15);
    mapInstance.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>',
    }).addTo(map);

    const marker = L.marker([venue.lat, venue.lng]).addTo(map);
    marker
      .bindPopup(`<strong>${venue.name}</strong><br>${venue.address}`)
      .openPopup();

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, [venue]);

  return (
    <div className="relative mb-6">
      <div
        ref={mapRef}
        className="h-[400px] w-full rounded-lg border border-border"
      />
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue.address)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-0 right-0 z-[1000] rounded-br-lg rounded-tl-lg bg-hibiscus px-5 py-2.5 font-body text-sm tracking-[0.2em] uppercase text-white transition hover:brightness-110"
      >
        Get Directions
      </a>
    </div>
  );
}
