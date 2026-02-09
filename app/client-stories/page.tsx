export default function ClientStoriesPage() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Data Analyst, TechCorp",
      content: "The training at IQMath Technologies was transformative. The hands-on projects and real-world case studies helped me secure my dream job. The instructors are industry experts who genuinely care about student success."
    },
    {
      name: "Rahul Kumar",
      role: "Business Analyst, FinTech Solutions",
      content: "I came from a non-technical background, but IQMath's structured curriculum made data analytics accessible. The placement support was exceptional, and I landed a role at a leading fintech company within 3 months of completion."
    },
    {
      name: "Anjali Patel",
      role: "Data Engineer, CloudScale",
      content: "The data engineering program exceeded my expectations. From ETL pipelines to big data technologies, every concept was taught with practical applications. The mentorship and career guidance were invaluable."
    },
    {
      name: "Vikram Singh",
      role: "Fullstack Developer, StartupHub",
      content: "IQMath's fullstack program gave me the complete picture - from frontend to backend to deployment. The project-based learning approach helped me build a strong portfolio that impressed employers."
    },
    {
      name: "Meera Nair",
      role: "Business Intelligence Analyst, DataCorp",
      content: "The business analytics course perfectly aligned with industry needs. The focus on dashboarding, KPI interpretation, and decision-making models gave me the confidence to tackle complex business challenges."
    },
    {
      name: "Arjun Reddy",
      role: "Data Scientist, AI Innovations",
      content: "The machine learning modules were comprehensive and up-to-date. The instructors' industry experience provided insights that textbooks can't offer. I'm now working on cutting-edge AI projects."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      {/* Header Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Client Stories
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Hear from our successful alumni who have transformed their careers with IQMath Technologies.
            Their journeys inspire us to continue delivering excellence in data education.
          </p>
        </div>
      </div>

      {/* Testimonials Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:border-white/20 hover:shadow-xl hover:shadow-blue-500/10"
              >
                {/* Quote Icon */}
                <div className="text-blue-400 text-4xl mb-4">"</div>
                
                {/* Content */}
                <p className="text-gray-300 leading-relaxed mb-6 min-h-[120px]">
                  {testimonial.content}
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-semibold text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-blue-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-blue-500 mb-2">1000+</div>
              <div className="text-gray-400">Success Stories</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-500 mb-2">4.8/5</div>
              <div className="text-gray-400">Student Satisfaction</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-500 mb-2">100+</div>
              <div className="text-gray-400">Company Partners</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-500 mb-2">94%</div>
              <div className="text-gray-400">Career Growth</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Ready to Write Your Success Story?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Join our community of successful professionals and transform your career with IQMath Technologies.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-blue-600 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Start Your Journey
            </a>
            <a
              href="/about"
              className="px-8 py-4 border border-white/30 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Learn More About Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
