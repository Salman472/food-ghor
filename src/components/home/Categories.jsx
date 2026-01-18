"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Star } from "lucide-react"
import { getFoods } from "@/action/server/product"

const CategoriesDropdown = () => {
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [foods, setFoods] = useState([])

  // Fetch all foods & categories on mount
  useEffect(() => {
    const fetchData = async () => {
      const data = await getFoods()
      const uniqueCategories = Array.from(new Set(data.map((f) => f.category)))
      setCategories(["All", ...uniqueCategories])
      setFoods(data.slice(0, 8)) // show first 8 by default
    }
    fetchData()
  }, [])

  // Handle category selection
  const handleChange = (e) => {
    const category = e.target.value
    setSelectedCategory(category)

    getFoods().then((data) => {
      const filtered =
        category === "All"
          ? data.slice(0, 8)
          : data.filter((f) => f.category === category).slice(0, 8)
      setFoods(filtered)
    })
  }

  return (
    <section className="py-12 bg-orange-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl font-bold mb-6 text-center">Browse by Categories</h2>

        {/* Dropdown */}
        <div className="mb-8 flex justify-end">
          <select
            value={selectedCategory}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 shadow focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Foods Grid */}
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
                {/* Popular Badge */}
                {food.isPopular && (
                  <span className="absolute top-2 left-2 bg-yellow-400 text-white px-2 py-1 text-xs font-semibold rounded">
                    Popular
                  </span>
                )}
                {/* Discount Badge */}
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

export default CategoriesDropdown
