"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Star, ShoppingCart } from "lucide-react"
import { getPopularFood } from "@/action/server/product"

const PopularFoods = () => {
  const [foods, setFoods] = useState([])

  useEffect(() => {
    const fetchPopular = async () => {
      const data = await getPopularFood()
      setFoods(data)
    }
    fetchPopular()
  }, [])

  if (foods.length === 0) {
    return (
      <section className="py-12">
        <p className="text-center text-gray-500">No popular foods available.</p>
      </section>
    )
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Popular Foods</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {foods.map((food) => (
            <div
              key={food._id}
              className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden"
            >
              {/* Image */}
              <figure className="relative h-48">
                <Image
                  src={food.image || "/logo.png"}
                  alt={food.name}
                  width={300}
                  height={200}
                  className="object-cover w-full h-full"
                />
                {food.discount > 0 && (
                  <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
                    -{food.discount}%
                  </span>
                )}
              </figure>

              {/* Card Body */}
              <div className="card-body p-4 flex flex-col">
                {/* Title */}
                <h2 className="card-title text-base line-clamp-2">{food.name}</h2>

                {/* Rating & Sold */}
                <div className="flex items-center justify-between text-sm text-gray-500 mt-1">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{food.rating}</span>
                  </div>
                  <span className="text-xs">{food.sold || 0} sold</span>
                </div>

                {/* Price */}
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-sm font-semibold text-primary">
                    ৳{food.discount ? Math.round(food.price - (food.price * food.discount) / 100) : food.price}
                  </span>
                  {food.discount > 0 && (
                    <span className="text-gray-400 line-through text-xs">৳{food.price}</span>
                  )}
                </div>

                {/* Buttons */}
                <div className="mt-3 flex flex-col gap-2">
                  <Link
                    href="/add-to-cart"
                    className="btn btn-primary btn-sm flex items-center gap-2 w-full"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </Link>

                  <Link
                    href={`/products/${food._id}`}
                    className="btn btn-outline btn-sm w-full"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PopularFoods
