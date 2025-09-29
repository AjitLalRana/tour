import React from "react";
import MasonryItem from "../components/MasornyItem";

const demoItems = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1612158607655-fcc07f5f9b2e",
    url: "https://example.com/product/1",
    height: 250,
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db2d",
    url: "https://example.com/product/2",
    height: 320,
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1616627989156-c2b44fdf95d4",
    url: "https://example.com/product/3",
    height: 280,
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1520962910309-6d954fcf9e3d",
    url: "https://example.com/product/4",
    height: 350,
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1607083206807-556d52f77456",
    url: "https://example.com/product/5",
    height: 300,
  },
];

const MasonryGrid = () => {
  return (
    <div className="p-6 bg-gray-50">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Local Handicrafts Gallery
      </h2>

      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
        {demoItems.map((item) => (
          <MasonryItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default MasonryGrid;
