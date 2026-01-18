import Image from "next/image"

const AboutUs = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
        
        {/* Text Content */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">About Food Ghor</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Food Ghor is an online food ordering platform that brings delicious meals from your favorite restaurants
            straight to your doorstep. We focus on freshness, quality ingredients, and quick delivery to ensure that
            you enjoy every bite.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our mission is to make ordering food online simple, fast, and enjoyable for everyone. With a wide range of
            cuisines, daily deals, and popular favorites, Food Ghor is the perfect solution for your cravings anytime,
            anywhere.
          </p>
        </div>

        {/* Image */}
        <div className="md:w-1/2">
          <Image
            src="/logo.png" // replace with your image path
            alt="About Food Ghor"
            width={600}
            height={400}
            className="rounded-lg shadow-lg object-cover w-full h-full"
          />
        </div>

      </div>
    </section>
  )
}

export default AboutUs
