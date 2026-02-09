"use client";

import { useState } from "react";

export default function VisionMissionValue() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const cards = [
    {
      id: "vision",
      icon: "🤝",
      title: "Vision",
      description: "To be the leading provider of innovative and impactful data analytics and machine learning solutions, empowering organizations and individuals to make data-driven decisions and drive growth through excellence in technology and education."
    },
    {
      id: "mission", 
      icon: "🤲",
      title: "Mission",
      description: "Our mission is to deliver high-quality training and consulting in data analytics, business analytics, and data science, fostering skill development and strategic insights that enable our clients and partners to excel in the rapidly evolving data landscape."
    },
    {
      id: "values",
      icon: "❤️", 
      title: "Values",
      description: "Excellence: We strive for the highest standards in our training and solutions, ensuring exceptional quality and value in every engagement. Innovation: We embrace cutting-edge technologies and methodologies to deliver forward-thinking solutions and stay at the forefront of the analytics field."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.3) 0%, transparent 50%),
                          radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.2) 0%, transparent 50%)`
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-200 to-indigo-200 bg-clip-text text-transparent">
            VISION, MISSION & VALUES
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {cards.map((card) => (
            <div
              key={card.id}
              className="group relative"
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card */}
              <div className="relative h-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 transition-all duration-500 hover:bg-white/15 hover:border-white/30 hover:shadow-2xl hover:shadow-blue-500/20">
                
                {/* Glow Effect */}
                {hoveredCard === card.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-2xl -z-10 blur-xl"></div>
                )}

                {/* Icon */}
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full text-4xl shadow-lg transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    {card.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-center mb-6 text-blue-100">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-gray-200 leading-relaxed text-center">
                  {card.description}
                </p>

                {/* Decorative Element */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-60"></div>
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-indigo-400 rounded-full opacity-60"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Decorative Line */}
        <div className="mt-16 flex justify-center">
          <div className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent w-64"></div>
        </div>
      </div>
    </section>
  );
}
