import React from "react";

const MasonryItem = ({ item }) => {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block mb-4 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
    >
      <img
        src={item.img}
        alt={`Handicraft ${item.id}`}
        style={{ height: `${item.height}px` }}
        className="w-full object-cover hover:scale-105 transition-transform duration-300"
      />
    </a>
  );
};

export default MasonryItem;
