import { MapPin, Plus, Minus, Locate } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface Place {
  id: number;
  name: string;
  lat: number;
  lng: number;
  category: string;
  rating: number;
}

interface MapViewProps {
  places: Place[];
  highlightedPlaceId?: number | null;
  onPlaceClick: (placeId: number) => void;
}

export function MapView({ places, highlightedPlaceId, onPlaceClick }: MapViewProps) {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="relative w-full h-[calc(100vh-120px)] bg-gray-100 rounded-2xl overflow-hidden">
      {/* Mock Map Background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-green-100 via-blue-50 to-gray-100"
        style={{ transform: `scale(${zoom})` }}
      >
        {/* Grid pattern for map effect */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, #666 1px, transparent 1px),
              linear-gradient(to bottom, #666 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Place markers */}
        {places.map((place, index) => {
          const isHighlighted = highlightedPlaceId === place.id;
          const top = 20 + (index % 5) * 15;
          const left = 15 + (index % 7) * 12;

          return (
            <button
              key={place.id}
              onClick={() => onPlaceClick(place.id)}
              className="absolute group"
              style={{ top: `${top}%`, left: `${left}%` }}
            >
              <div
                className={`relative transition-all duration-300 ${
                  isHighlighted ? "scale-125" : "scale-100"
                }`}
              >
                <MapPin
                  className={`w-8 h-8 transition-colors ${
                    isHighlighted
                      ? "text-red-500 fill-red-500"
                      : "text-yellow-400 fill-yellow-400"
                  }`}
                />
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  <div className="bg-gray-900 text-white px-3 py-1.5 rounded-lg text-sm">
                    {place.name}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <Button
          variant="secondary"
          size="icon"
          className="rounded-full bg-white shadow-lg hover:bg-gray-100"
          onClick={() => setZoom((z) => Math.min(z + 0.2, 2))}
        >
          <Plus className="w-5 h-5" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          className="rounded-full bg-white shadow-lg hover:bg-gray-100"
          onClick={() => setZoom((z) => Math.max(z - 0.2, 0.5))}
        >
          <Minus className="w-5 h-5" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          className="rounded-full bg-white shadow-lg hover:bg-gray-100"
        >
          <Locate className="w-5 h-5" />
        </Button>
      </div>

      {/* Location indicator */}
      <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full shadow-lg">
        <span className="text-sm text-gray-700">📍 영남대학교 주변</span>
      </div>
    </div>
  );
}
