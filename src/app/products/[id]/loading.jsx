import React from 'react';

const FoodSckelaton = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8 animate-pulse">
      
      {/* Image Skeleton */}
      <div className="w-full h-[500px] bg-gray-200 rounded-xl"></div>

      {/* Details Skeleton */}
      <div className="space-y-4">
        {/* Title */}
        <div className="h-8 w-3/4 bg-gray-200 rounded"></div>

        {/* Category */}
        <div className="h-4 w-1/3 bg-gray-200 rounded"></div>

        {/* Rating & Availability */}
        <div className="flex gap-4">
          <div className="h-5 w-20 bg-gray-200 rounded"></div>
          <div className="h-5 w-24 bg-gray-200 rounded"></div>
        </div>

        {/* Price */}
        <div className="h-8 w-32 bg-gray-200 rounded"></div>

        {/* Buttons */}
        <div className="flex gap-3">
          <div className="h-10 w-32 bg-gray-200 rounded"></div>
          <div className="h-10 w-32 bg-gray-200 rounded"></div>
        </div>

        {/* Description */}
        <div className="space-y-2 mt-6">
          <div className="h-4 w-full bg-gray-200 rounded"></div>
          <div className="h-4 w-full bg-gray-200 rounded"></div>
          <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
        </div>
      </div>

      {/* Related Products Skeleton */}
      <div className="col-span-full mt-10">
        <div className="h-6 w-64 bg-gray-200 rounded mb-4"></div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="border rounded-lg p-3 space-y-2"
            >
              <div className="h-36 bg-gray-200 rounded-md"></div>
              <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
              <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
    );
};

export default FoodSckelaton;