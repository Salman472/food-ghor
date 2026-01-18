import Image from "next/image";
import { Star, ShoppingCart } from "lucide-react";
import { getSingleFood } from "@/action/server/product";

// ✅ Dynamic metadata
export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getSingleFood(id);

  return {
    title: product?.name || "Food Details",
    description: product?.description?.slice(0, 150),
  };
}

const FoodDetails = async ({ params }) => {
  const { id } = await params;
  const product = await getSingleFood(id);

  if (!product) {
    return (
      <div className="text-center py-20 text-red-500">
        Product not found
      </div>
    );
  }

  const discountedPrice = product.discount
    ? Math.round(product.price - (product.price * product.discount) / 100)
    : product.price;

  return (
     <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
      
      {/* Product Image */}
      <div className="relative w-full">
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={500}
          className="rounded-xl shadow-lg object-cover"
        />
        {product.isPopular && (
          <span className="absolute top-2 left-2 bg-yellow-400 text-white px-3 py-1 rounded-full text-sm font-medium shadow">
            Popular
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{product.name}</h1>

        {/* Category */}
        <p className="text-gray-500 text-sm">Category: {product.category}</p>

        {/* Rating & Availability */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <span className="font-medium">{product.rating}</span>
          </div>
          <span
            className={`text-sm font-medium ${
              product.isAvailable ? "text-green-600" : "text-red-600"
            }`}
          >
            {product.isAvailable ? "Available" : "Out of Stock"}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-2xl font-semibold text-primary">
            ৳{discountedPrice}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            className={`btn btn-primary flex items-center gap-2 ${
              !product.isAvailable && "opacity-50 cursor-not-allowed"
            }`}
            disabled={!product.isAvailable}
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
          <button className="btn btn-outline">View More</button>
        </div>

        {/* Description */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Description</h3>
          <p className="text-gray-700 whitespace-pre-line">{product.description}</p>
        </div>
      </div>

      {/* Optional: Related Products or Category Products */}
      <div className="col-span-full mt-10">
        <h3 className="text-xl font-semibold mb-4">Other Beverages You May Like</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {/* Sample related items */}
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="border rounded-lg p-3 hover:shadow-lg transition">
              <Image
                src="https://images.unsplash.com/photo-1591073113125-e46713c829ed"
                alt="Related Item"
                width={200}
                height={150}
                className="rounded-md object-cover"
              />
              <h4 className="mt-2 font-medium">Mango Smoothie</h4>
              <p className="text-gray-500 text-sm">৳150</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
