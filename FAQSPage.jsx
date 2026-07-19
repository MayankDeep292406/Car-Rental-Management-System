// src/pages/FAQsPage.jsx

import React, { useState } from "react";
import NavBar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";

import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  ShieldCheck,
  CarFront,
  Clock3,
  PhoneCall,
} from "lucide-react";

function FAQsPage() {
  const faqs = [
    {
      question: "What documents are required to rent a car?",
      answer:
        "You need a valid driving license, government-issued ID proof, and sometimes an international driving permit for foreign nationals.",
    },
    {
      question: "Is there a minimum age requirement?",
      answer:
        "Yes, the minimum age is usually 25 years. Some premium cars may require drivers to be at least 45 years old.",
    },
    {
      question: "Can I cancel or modify my booking?",
      answer:
        "Yes, you can modify or cancel your booking before the trip starts. Cancellation fees may apply depending on the timing.",
    },
    {
      question: "Is fuel included in the rental price?",
      answer:
        "No, fuel is not included. Cars are provided with a full tank and should be returned the same way.",
    },
    {
      question: "Do you offer long-term rentals?",
      answer:
        "Yes, we offer both short-term and long-term rentals with special discounts for extended bookings.",
    },
    {
      question: "Do you provide chauffeur services?",
      answer:
        "Yes, chauffeur-driven luxury cars are available for weddings, business trips, and VIP travel.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-[#050816] text-white overflow-hidden">
      {/* NAVBAR */}
      <NavBar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* BACKGROUND */}
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600&auto=format&fit=crop"
          alt="faq"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/80"></div>

        {/* BLUR EFFECTS */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

        {/* CONTENT */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-5 rounded-full shadow-2xl">
              <HelpCircle size={50} />
            </div>
          </div>

          <p className="uppercase tracking-[6px] text-cyan-400 mb-5">
            Frequently Asked Questions
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Answers To Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Common Questions
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 leading-8">
            Find everything you need to know about booking, renting, pricing,
            support, and our premium car rental services.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <ShieldCheck size={40} />,
              title: "Safe Booking",
              text: "Secure & trusted booking process.",
            },
            {
              icon: <CarFront size={40} />,
              title: "Luxury Cars",
              text: "Premium vehicles for every journey.",
            },
            {
              icon: <Clock3 size={40} />,
              title: "24/7 Support",
              text: "Dedicated support anytime you need.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-[30px] p-10 hover:bg-cyan-500/10 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-cyan-400 mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          
          {/* HEADING */}
          <div className="text-center mb-16">
            <p className="uppercase tracking-[5px] text-cyan-400 mb-3">
              FAQ Section
            </p>

            <h2 className="text-5xl font-black">
              Everything You Need To Know
            </h2>
          </div>

          {/* FAQ ITEMS */}
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[30px] overflow-hidden backdrop-blur-xl shadow-xl"
              >
                {/* QUESTION */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center p-7 text-left"
                >
                  <span className="text-lg md:text-xl font-semibold pr-5">
                    {faq.question}
                  </span>

                  <div className="bg-cyan-500/20 p-3 rounded-full text-cyan-400">
                    {openIndex === index ? (
                      <ChevronUp size={24} />
                    ) : (
                      <ChevronDown size={24} />
                    )}
                  </div>
                </button>

                {/* ANSWER */}
                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    openIndex === index
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-7 pb-7 text-gray-300 leading-8 border-t border-white/10">
                      <p className="pt-5">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT SECTION */}
      <section className="py-24 bg-[#0b1120] px-6">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* ICON */}
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-5 rounded-full shadow-2xl">
              <PhoneCall size={45} />
            </div>
          </div>

          <p className="uppercase tracking-[5px] text-cyan-400 mb-3">
            Need More Help?
          </p>

          <h2 className="text-5xl font-black mb-6">
            Contact Our Support Team
          </h2>

          <p className="text-lg text-gray-300 leading-8 max-w-3xl mx-auto mb-10">
            Still have questions? Our customer support team is available
            24/7 to assist you with bookings, payments, and rental services.
          </p>

          <button className="px-10 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-lg font-semibold hover:scale-105 transition duration-300 shadow-xl">
            Contact Support
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default FAQsPage;