import React from "react";
import { Star } from "lucide-react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl hover:scale-103 transition p-4 flex flex-col">
      {/* Product Image */}
      <div className="relative w-full h-48 rounded-xl overflow-hidden">
        <img
          src={product?.image}
          alt={product?.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between mt-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {product?.name}
          </h3>
          <p className="text-sm text-gray-500">{product?.category}</p>

          {/* Ratings */}
          <div className="flex items-center mt-2">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                className={`w-4 h-4 ${
                  index < product?.rating
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="ml-2 text-sm text-gray-600">
              ({product?.reviews} reviews)
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 mt-2 line-clamp-2">
            {product?.description}
          </p>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-green-600">
            ₹{product?.price}
          </span>
          <button className="bg-green-600 text-white text-sm px-4 py-2 rounded-xl hover:bg-green-700 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
