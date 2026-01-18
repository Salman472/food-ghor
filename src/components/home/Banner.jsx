import Image from "next/image"
import Link from "next/link"

const Banner = () => {
  return (
    <section className="bg-gradient-to-r from-orange-50 to-orange-100">
      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Delicious Food Delivered <br />
            <span className="text-primary">To Your Doorstep</span>
          </h1>

          <p className="text-gray-600 max-w-lg">
            Food Ghor brings you fresh, tasty, and hygienic meals from your
            favorite restaurants. Order online and enjoy fast delivery anytime,
            anywhere.
          </p>

          <div className="flex gap-4">
            <Link href="/foods" className="btn btn-primary">
              Order Now
            </Link>
            <Link href="/about" className="btn btn-outline">
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-4">
            <div>
              <h3 className="text-2xl font-bold text-primary">500+</h3>
              <p className="text-sm text-gray-500">Foods</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary">120+</h3>
              <p className="text-sm text-gray-500">Restaurants</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary">10k+</h3>
              <p className="text-sm text-gray-500">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <Image
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            alt="Delicious Food"
            width={500}
            height={500}
            priority
            className="rounded-2xl shadow-lg object-cover"
          />

          {/* Floating badge */}
          <div className="absolute -bottom-5 -left-5 bg-white px-4 py-3 rounded-xl shadow-md">
            <p className="text-sm font-medium">🔥 Fast Delivery</p>
            <p className="text-xs text-gray-500">Within 30 minutes</p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Banner
