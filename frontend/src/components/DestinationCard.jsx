import React, { useState } from "react";
import { MapPin, Plus, Check } from "lucide-react";

const DestinationCard = ({ destination }) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleAddToTrip = () => {
    setIsSelected(!isSelected);
  };

  return (
    <div className=" rounded-2xl shadow-md overflow-hidden group cursor-pointer transition hover:shadow-xl hover:scale-[1.02]"
    style={{
    background: "radial-gradient(circle,rgba(222, 206, 212, 1) 0%, rgba(148, 187, 233, 1) 100%)"
  }}
    >
      <div className="relative overflow-hidden">
        <img
          src={destination?.image}
          alt={destination?.name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Location Badge */}
        <div className="absolute top-4 left-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
          <MapPin className="h-3 w-3 text-primary" />
          <span className="text-xs font-medium text-gray-700">
            {destination?.location}
          </span>
        </div>

        {/* Quick Action Button */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddToTrip();
            }}
            className={`rounded-full w-10 h-10 flex items-center justify-center shadow-md transition ${
              isSelected
                ? "bg-green-300 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
          {destination?.name}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
          {destination?.description}
        </p>

        <div className="flex items-center justify-between pt-4">
          <button
            onClick={handleAddToTrip}
            className={`flex items-center rounded-full px-4 py-2 text-sm font-medium transition ${
              isSelected
                ? "bg-primary text-white shadow-md"
                : "border border-gray-300 text-gray-700 hover:shadow-md"
            }`}
          >
            {isSelected ? (
              <>
                <Check className="mr-1 h-4 w-4 text-green-400" />
                <span className="text-black">Added</span>
              </>
            ) : (
              <>
                <Plus className="mr-1 h-4 w-4 text-black" />
                <span className="text-black">Add to trip</span>
                
              </>
            )}
          </button>

          <button className="text-primary text-sm font-medium hover:text-primary/80 transition">
            Explore
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
