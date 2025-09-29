import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const Map = ({ onLocationSelect }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [isMapReady, setIsMapReady] = useState(false);

  const destinations = [
    { name: "Ranchi", lng: 85.3094, lat: 23.3569, description: "Capital city" },
    { name: "Jamshedpur", lng: 86.1844, lat: 22.8046, description: "Steel City" },
    { name: "Deoghar", lng: 86.6972, lat: 24.4844, description: "Temple Town" },
    { name: "Netarhat", lng: 84.2615, lat: 23.4665, description: "Hill Station" },
    { name: "Betla National Park", lng: 84.1875, lat: 23.9167, description: "Wildlife Sanctuary" },
    { name: "Hazaribagh", lng: 85.3647, lat: 23.9929, description: "Lake City" },
    { name: "Bokaro", lng: 85.9647, lat: 23.6693, description: "Coal Mining Hub" },
    { name: "Dhanbad", lng: 86.4304, lat: 23.7957, description: "Coal Capital" }
  ];

  const initializeMap = () => {
    if (!mapContainer.current) return;

    map.current = L.map(mapContainer.current).setView([23.3569, 85.3094], 8);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map.current);

    const greenIcon = L.icon({
      iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });

    setIsMapReady(true);

    destinations.forEach((destination) => {
      const marker = L.marker([destination.lat, destination.lng], { icon: greenIcon })
        .addTo(map.current)
        .bindPopup(`
          <div style="padding: 0.5rem;">
            <h3 style="font-weight: 600; font-size: 0.875rem;">${destination.name}</h3>
            <p style="font-size: 0.75rem; color: #6b7280;">${destination.description}</p>
          </div>
        `);

      marker.on('click', () => {
        if (onLocationSelect) {
          onLocationSelect(destination.lng, destination.lat, destination.name);
        }
      });
    });
  };

  useEffect(() => {
    initializeMap();
    return () => {
      map.current?.remove();
    };
  }, []);

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden" style={{ boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <div ref={mapContainer} className="absolute inset-0" />
      {!isMapReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200/50 backdrop-blur-sm">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-500">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Map;
