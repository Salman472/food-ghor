"use client"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

const faqData = [
  {
    id: 1,
    question: "How can I place an order?",
    answer:
      "You can browse our menu, select your favorite items, add them to your cart, and proceed to checkout. You will receive a confirmation once your order is placed.",
  },
  {
    id: 2,
    question: "What are the payment methods available?",
    answer:
      "We accept cash on delivery, credit/debit cards, and mobile payment methods like bKash and Nagad for convenient checkout.",
  },
  {
    id: 3,
    question: "How long does delivery take?",
    answer:
      "Delivery usually takes between 30 to 60 minutes depending on your location and order volume. You will receive a tracking notification once your order is out for delivery.",
  },
  {
    id: 4,
    question: "Can I cancel or modify my order?",
    answer:
      "Orders can be cancelled or modified within 5 minutes of placing the order. Please contact our support team immediately for assistance.",
  },
  {
    id: 5,
    question: "Do you have vegetarian or special diet options?",
    answer:
      "Yes, we offer vegetarian, vegan, and gluten-free options. You can filter these options while browsing our menu.",
  },
]

const FAQ = () => {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section className="py-16 bg-orange-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>

        <div className="space-y-4">
          {faqData.map((faq) => (
            <div
              key={faq.id}
              className="border rounded-lg bg-white shadow-sm"
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full flex justify-between items-center px-6 py-4 text-left font-medium focus:outline-none"
              >
                <span>{faq.question}</span>
                {openId === faq.id ? (
                  <ChevronUp className="w-5 h-5 text-primary" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-primary" />
                )}
              </button>

              {openId === faq.id && (
                <div className="px-6 py-4 border-t text-gray-700">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
