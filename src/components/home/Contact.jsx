import { MapPin, Mail, Phone } from "lucide-react"

const Contact = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">

        {/* Contact Info */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-primary">Contact Us</h2>
          <p className="text-gray-700">
            Have any questions or want to place an order? Reach out to us and we’ll get back to you as soon as possible.
          </p>

          {/* Location */}
          <div className="flex items-center gap-3">
            <MapPin className="w-6 h-6 text-primary" />
            <span>123 Food Street, Dhaka, Bangladesh</span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3">
            <Mail className="w-6 h-6 text-primary" />
            <span>support@foodghor.com</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <Phone className="w-6 h-6 text-primary" />
            <span>+880 1234 567890</span>
          </div>

          {/* Contact Form */}
          <form className="mt-6 flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
            ></textarea>
            <button
              type="submit"
              className="btn btn-primary w-full"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Google Map */}
        <div className="w-full h-96 rounded-lg overflow-hidden shadow">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.9028079504857!2d90.41251831543168!3d23.81033148458852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b0d05f91b1%3A0xc44eae3f02d5db5!2sDhaka!5e0!3m2!1sen!2sbd!4v1694374107316!5m2!1sen!2sbd"
            width="100%"
            height="100%"
            className="border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </div>
    </section>
  )
}

export default Contact
