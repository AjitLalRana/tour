import React from "react";
import ProductCard from "../components/ProductCard";

const handicrafts = [
  {
    id: 1,
    name: "Tribal Bamboo Basket",
    category: "Handmade Basket",
    price: 450,
    rating: 4,
    reviews: 23,
    description:
      "Eco-friendly bamboo basket crafted by local artisans of Jharkhand.",
    image: '/handicraft-image/handicraft-1.jpg',
  },
  {
    id: 2,
    name: "Madhubani Painting",
    category: "Wall Art",
    price: 1200,
    rating: 5,
    reviews: 58,
    description: "Traditional Mithila art painting with natural colors.",
    image: '/handicraft-image/wall-art.jpeg',
  },
  {
    id: 3,
    name: "Dhokra Metal Craft",
    category: "Sculpture",
    price: 2500,
    rating: 5,
    reviews: 41,
    description:
      "Ancient Dhokra metal casting technique used by tribal artisans.",
    image: '/handicraft-image/handi-6.webp',
  },
  {
    id: 4,
    name: "Handwoven Cotton Shawl",
    category: "Textiles",
    price: 850,
    rating: 4,
    reviews: 12,
    description:
      "Soft cotton shawl with traditional tribal weaving patterns.",
    image: '/handicraft-image/art-1.jpg',
  },
  {
    id: 5,
    name: "Terracotta Pottery",
    category: "Pottery",
    price: 600,
    rating: 4,
    reviews: 19,
    description:
      "Beautifully hand-shaped terracotta pottery for home decoration.",
    image: '/handicraft-image/handi-5.webp',
  },
];

const HandicraftGrid = () => {
  return (
    <div id="handicrafts" className="pt-20 py-10 px-6 bg-[url('/handicraft-image/birsa.jpeg')] bg-cover bg-center min-h-screen">
      <h2 className="text-3xl md:text-5xl font-bold text-zinc-950 mb-6 text-center">
        Explore Local Handicrafts
      </h2>

      {/* Masonry Layout */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {handicrafts.map((product) => (
          <div key={product.id} className="break-inside-avoid">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HandicraftGrid;
