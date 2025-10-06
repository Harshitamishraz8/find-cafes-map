import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useCafeStore } from "./store";

export default function MapView() {
  const mapRef = useRef(null);
  const { cafes, selectedCafe } = useCafeStore();

  useEffect(() => {
    const map = L.map("map").setView([0, 0], 13);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        map.setView([latitude, longitude], 15);
        L.marker([latitude, longitude], {
          icon: L.icon({
            iconUrl: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
            iconSize: [35, 35],
            iconAnchor: [17, 34],
          }),
        })
          .addTo(map)
          .bindPopup("You are here")
          .openPopup();
      },
      () => {
        map.setView([28.6139, 77.209], 13);
      }
    );

    return () => map.remove();
  }, []);

  useEffect(() => {
    if (!mapRef.current || cafes.length === 0) return;

    cafes.forEach((cafe) => {
      const marker = L.marker([cafe.lat, cafe.lng], {
        icon: L.icon({
          iconUrl: "https://cdn-icons-png.flaticon.com/512/2935/2935402.png",
          iconSize: [30, 30],
          iconAnchor: [15, 30],
        }),
      })
        .addTo(mapRef.current)
        .bindPopup(`<b>${cafe.name}</b><br>${cafe.address}`);
      cafe.marker = marker;
    });
  }, [cafes]);

  useEffect(() => {
    if (selectedCafe && mapRef.current) {
      mapRef.current.flyTo([selectedCafe.lat, selectedCafe.lng], 16);
      selectedCafe.marker.openPopup();
    }
  }, [selectedCafe]);

  return <div id="map" className="map"></div>;
}
