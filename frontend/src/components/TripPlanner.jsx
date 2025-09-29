import React, { useState } from "react";
import { Calendar, MapPin, Plus, Search, Star, Users } from "lucide-react";
import Map from "./Map";

// ✅ Custom replacements for UI components
const Card = ({ children, className = "", style }) => (
  <div className={` rounded-xl p-4 shadow ${className}`} 
    style={{
    background: "radial-gradient(circle,rgba(222, 206, 212, 1) 0%, rgba(148, 187, 233, 1) 100%)"
  }}
  >
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`mb-2 ${className}`}>{children}</div>
);

const CardTitle = ({ children, className = "" }) => (
  <h2 className={`text-lg font-bold flex items-center gap-2 ${className}`}>
    {children}
  </h2>
);

const CardDescription = ({ children, className = "" }) => (
  <p className={`text-sm text-gray-500 ${className}`}>{children}</p>
);

const CardContent = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

const Badge = ({ children, className = "" }) => (
  <span
    className={`px-2 py-1 rounded-md text-xs bg-gray-200 text-gray-700 ${className}`}
  >
    {children}
  </span>
);

const Button = ({
  children,
  onClick,
  disabled,
  className = "",
  style,
  variant = "primary",
}) => {
  const base =
    "px-3 py-2 rounded-lg font-medium transition disabled:opacity-50";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
      style={style}
    >
      {children}
    </button>
  );
};

const Input = ({ value, onChange, placeholder, className = "" }) => (
  <input
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={`w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-300 ${className}`}
  />
);

// ✅ Main Component
const TripPlanner = ({ className = "" }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDestinations, setSelectedDestinations] = useState([]);
  const [mapCenter, setMapCenter] = useState([85.3094, 23.3569]);

  const destinations = [
    {
      id: 1,
      name: "Ranchi",
      description: "Capital city with beautiful waterfalls and lakes",
      category: "City",
      rating: 4.2,
      coordinates: [85.3094, 23.3569],
    },
    {
      id: 2,
      name: "Deoghar",
      description: "Famous temple town with Baidyanath Jyotirlinga",
      category: "Religious",
      rating: 4.5,
      coordinates: [86.6972, 24.4844],
    },
    {
      id: 3,
      name: "Netarhat",
      description: "Queen of Chotanagpur with stunning sunrise views",
      category: "Hill Station",
      rating: 4.3,
      coordinates: [84.2615, 23.4665],
    },
    {
      id: 4,
      name: "Betla National Park",
      description: "Wildlife sanctuary with tigers and elephants",
      category: "Wildlife",
      rating: 4.1,
      coordinates: [84.1875, 23.9167],
    },
    {
      id: 5,
      name: "Hundru Falls",
      description: "Spectacular waterfall near Ranchi",
      category: "Waterfall",
      rating: 4.4,
      coordinates: [85.5994, 23.4203],
    },
    {
      id: 6,
      name: "Jamshedpur",
      description: "Planned industrial city with parks and lakes",
      category: "City",
      rating: 4.0,
      coordinates: [86.1844, 22.8046],
    },
  ];

  const filteredDestinations = destinations.filter(
    (dest) =>
      dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToTrip = (destination) => {
    if (!selectedDestinations.find((d) => d.id === destination.id)) {
      setSelectedDestinations([...selectedDestinations, destination]);
    }
  };

  const removeFromTrip = (destinationId) => {
    setSelectedDestinations(
      selectedDestinations.filter((d) => d.id !== destinationId)
    );
  };

  const handleMapLocationSelect = (lng, lat, name) => {
    setMapCenter([lng, lat]);
  };

  return (
    <div
      className={`min-h-screen p-4 ${className}`}
      style={{
        background:
          "linear-gradient(90deg, rgba(13,18,18,1) 0%, rgba(87,125,115,1) 50%, rgba(56,56,5,1) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl text-shadow-xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            Explore Jharkhand
          </h1>
          <p className="text-lg text-white max-w-2xl mx-auto">
            Discover the beauty of the Land of Forests. Plan your perfect trip
            across Jharkhand's stunning landscapes, cultural heritage, and
            natural wonders.
          </p>
          <hr className="text-white py-5 my-5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel */}
          <div className="lg:col-span-1  px-2 space-y-6">
            {/* Search */}
            <Card>
              <CardHeader>
                <CardTitle>
                  <Search className="w-5 h-5" /> Find Destinations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Input
                    placeholder="Search places, categories..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </CardContent>
            </Card>

            {/* Destinations List */}
            <div className="space-y-3 max-h-[465px]  rounded-xl overflow-y-auto overflow-x-hidden ">
              {filteredDestinations.map((destination) => (
                <Card
                  key={destination.id}
                  className="cursor-pointer  hover:shadow-md transition-all duration-300 hover:scale-105"
                >
                  <CardContent className="">
                    <div className="flex items-start p-2 justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-blue-600" />
                          {destination.name}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {destination.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge>{destination.category}</Badge>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                            <span className="text-xs text-gray-500">
                              {destination.rating}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={() => addToTrip(destination)}
                        disabled={selectedDestinations.some(
                          (d) => d.id === destination.id
                        )}
                        className="ml-2"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Center Panel - Map */}
          <div className="lg:col-span-1">
            <Card className="h-[600px]">
              <CardHeader>
                <CardTitle>
                  <MapPin className="w-5 h-5 text-blue-600" />
                  Interactive Map
                </CardTitle>
                <CardDescription>
                  Click on markers to explore destinations
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[calc(100%-100px)]">
                <Map onLocationSelect={handleMapLocationSelect} />
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Trip Plan */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Your Trip Plan
                </CardTitle>
                <CardDescription>
                  {selectedDestinations.length} destinations selected
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedDestinations.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Users className="w-12 h-12 mx-auto mb-3" />
                    Start adding destinations to your trip!
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedDestinations.map((destination, index) => (
                      <div
                        key={destination.id}
                        className="flex items-center justify-between p-3 border rounded-lg bg-gradient-to-r from-gray-50 to-gray-100"
                      >
                        <div>
                          <div className="font-medium text-sm">
                            Day {index + 1}: {destination.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {destination.category}
                          </div>
                        </div>
                        <Button
                          variant="danger"
                          onClick={() => removeFromTrip(destination.id)}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                    <div className="pt-4 border-t">
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:opacity-90">
                        Plan Complete Trip
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripPlanner;
