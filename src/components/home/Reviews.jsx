import Image from "next/image"
import { Star } from "lucide-react"

const testimonialsData = [
  {
    id: 1,
    name: "Rahim",
    role: "Food Lover",
    rating: 5,
    comment: "Delicious food and fast delivery. Highly recommend Food Ghor!",
    avatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?&w=64&h=64&fit=crop", // local image from /public folder
  },
  {
    id: 2,
    name: "Fatima",
    role: "Chef Enthusiast",
    rating: 4.5,
    comment: "The meals were fresh and tasty. Love the variety of dishes!",
    avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?&w=64&h=64&fit=crop",
  },
  {
    id: 3,
    name: "Kamal",
    role: "Student",
    rating: 4,
    comment: "Affordable and quick delivery. Food Ghor is my go-to app!",
    avatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?&w=64&h=64&fit=crop",
  },
]

const Reviews = () => {
  return (
    <section className="py-16 bg-orange-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">What Our Customers Say</h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((t) => (
            <div key={t.id} className="bg-white rounded-lg shadow hover:shadow-lg p-6 flex flex-col items-center text-center transition">
              
              {/* Avatar */}
              <div className="w-16 h-16 mb-4">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={64}
                  height={64}
                  className="rounded-full object-cover"
                />
              </div>

              {/* Comment */}
              <p className="text-gray-700 mb-4">{t.comment}</p>

              {/* Name & Role */}
              <h3 className="font-semibold">{t.name}</h3>
              <p className="text-xs text-gray-500 mb-2">{t.role}</p>

              {/* Rating */}
              <div className="flex items-center gap-1">
                {[...Array(Math.floor(t.rating))].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
                {t.rating % 1 !== 0 && (
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 opacity-50" />
                )}
                <span className="text-sm text-gray-500 ml-1">{t.rating}</span>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
