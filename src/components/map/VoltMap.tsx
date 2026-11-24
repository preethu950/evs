'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Charger } from '@/lib/types';
import { useVoltStore } from '@/lib/store';
import { cn } from '@/lib/utils';

interface VoltMapProps {
  chargers: Charger[];
  center?: [number, number];
  zoom?: number;
  interactive?: boolean;
  className?: string;
  onChargerClick?: (charger: Charger) => void;
  flyToCoords?: [number, number] | null;
}

export const VoltMap: React.FC<VoltMapProps> = ({
  chargers,
  center = [12.95, 77.67], // Central Bangalore
  zoom = 12,
  interactive = true,
  className = 'w-full h-full min-h-[400px]',
  onChargerClick,
  flyToCoords,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const { isDarkMode, selectedChargerId, hoveredChargerId, setSelectedChargerId } = useVoltStore();

  // Initialize Leaflet map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapRef.current) return; // already initialized

    const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    const map = L.map(mapContainerRef.current, {
      center,
      zoom,
      zoomControl: interactive,
      dragging: interactive,
      touchZoom: interactive,
      scrollWheelZoom: interactive,
      attributionControl: false,
    });

    L.tileLayer(tileUrl, {
      maxZoom: 19,
      subdomains: 'abc',
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update tiles on dark mode toggle (handled cleanly via CSS filters)
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.invalidateSize();
  }, [isDarkMode]);

  // Handle flyTo when coordinates change
  useEffect(() => {
    if (!mapRef.current || !flyToCoords) return;
    mapRef.current.flyTo(flyToCoords, 14, {
      duration: 1.2,
      easeLinearity: 0.25,
    });
  }, [flyToCoords]);

  // Render & sync custom markers
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    // Clear previous markers not in list
    const currentIds = new Set(chargers.map((c) => c.id));
    Object.keys(markersRef.current).forEach((id) => {
      if (!currentIds.has(id)) {
        markersRef.current[id].remove();
        delete markersRef.current[id];
      }
    });

    // Add or update markers
    chargers.forEach((charger) => {
      const isSelected = selectedChargerId === charger.id;
      const isHovered = hoveredChargerId === charger.id;
      const activeState = isSelected || isHovered;

      const htmlContent = `
        <div class="relative group cursor-pointer transition-transform duration-200 ${
          activeState ? 'scale-125 z-50' : 'hover:scale-110 z-10'
        }">
          <!-- Soft pulse ripple -->
          <div class="absolute -inset-1.5 rounded-full bg-emerald-500/30 animate-pulse-ring pointer-events-none"></div>
          
          <!-- Marker Badge -->
          <div class="relative flex items-center gap-1 px-2 py-1 rounded-full shadow-md text-xs font-semibold tracking-tight transition-all ${
            activeState
              ? 'bg-charcoal text-white dark:bg-white dark:text-charcoal ring-2 ring-emerald-500'
              : 'bg-white text-charcoal dark:bg-charcoal-800 dark:text-white border border-gray-200 dark:border-gray-700'
          }">
            <span class="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
            <span>₹${charger.ratePerHour}</span>
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: htmlContent,
        className: 'custom-volt-marker',
        iconSize: [64, 28],
        iconAnchor: [32, 14],
      });

      if (markersRef.current[charger.id]) {
        // Update existing marker icon & position
        markersRef.current[charger.id].setIcon(customIcon);
        markersRef.current[charger.id].setLatLng(charger.coordinates);
      } else {
        // Create new marker
        const marker = L.marker(charger.coordinates, { icon: customIcon });

        marker.on('click', () => {
          setSelectedChargerId(charger.id);
          if (onChargerClick) {
            onChargerClick(charger);
          }
          map.flyTo(charger.coordinates, Math.max(map.getZoom(), 14), {
            duration: 0.8,
          });
        });

        marker.addTo(map);
        markersRef.current[charger.id] = marker;
      }
    });
  }, [chargers, selectedChargerId, hoveredChargerId, onChargerClick, setSelectedChargerId]);

  return (
    <div className={cn("relative isolate z-0 overflow-hidden", className)}>
      <div ref={mapContainerRef} className="w-full h-full rounded-inherit overflow-hidden" />
    </div>
  );
};
export default VoltMap;
