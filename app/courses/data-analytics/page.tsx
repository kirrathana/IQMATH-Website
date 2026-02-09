export default function DataAnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      {/* Header Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Data Analytics Course
            </h1>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              Master the art of data analysis and transform raw data into actionable insights that drive business decisions.
            </p>
          </div>
        </div>
      </div>

      {/* Course Description */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Course Overview</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Our Data Analytics program is designed to take you from beginner to professional analyst. 
                You'll learn to collect, clean, analyze, and visualize data using industry-standard tools and techniques. 
                This comprehensive program covers statistical analysis, data visualization, and practical applications 
                that prepare you for real-world challenges in the data-driven business landscape.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Through hands-on projects and case studies, you'll develop the skills to identify trends, 
                create compelling visualizations, and present data-driven recommendations that stakeholders can act upon. 
                The curriculum emphasizes practical experience with tools like Excel, SQL, Python, and various visualization platforms.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-semibold mb-4">What You'll Learn</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">▸</span>
                  Exploratory Data Analysis (EDA) techniques
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">▸</span>
                  Data Visualization with Matplotlib, Seaborn, and Plotly
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">▸</span>
                  Statistical Analysis and Hypothesis Testing
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">▸</span>
                  Advanced Excel for Business Analytics
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">▸</span>
                  SQL for Data Management and Querying
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">▸</span>
                  Python Programming with Pandas and NumPy
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">▸</span>
                  Real-world Project Building and Case Studies
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-blue-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Learning Outcomes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Data Proficiency</h3>
              <p className="text-gray-400">
                Master data collection, cleaning, and preparation techniques to ensure high-quality analysis.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Visualization Expert</h3>
              <p className="text-gray-400">
                Create compelling visualizations that communicate insights effectively to diverse audiences.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Strategic Thinking</h3>
              <p className="text-gray-400">
                Develop the ability to translate data findings into actionable business recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Course Advantages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Industry-Relevant Curriculum</h3>
              <p className="text-gray-300 leading-relaxed">
                Our curriculum is designed in collaboration with industry experts to ensure you learn the most 
                in-demand skills. We focus on practical applications rather than theoretical concepts, preparing 
                you for immediate workplace challenges.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Hands-On Experience</h3>
              <p className="text-gray-300 leading-relaxed">
                Work on real datasets from various industries including finance, healthcare, e-commerce, and more. 
                Build a portfolio of projects that demonstrate your analytical capabilities to potential employers.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Expert Mentorship</h3>
              <p className="text-gray-300 leading-relaxed">
                Learn from experienced data analysts who have worked with leading companies. Get personalized feedback 
                and guidance on your projects and career development.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Placement Support</h3>
              <p className="text-gray-300 leading-relaxed">
                Benefit from our strong industry connections and placement assistance. We help you prepare for interviews, 
                build your resume, and connect with hiring managers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Scope */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-blue-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Future Scope & Career Opportunities</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              The demand for data analysts continues to grow exponentially as businesses increasingly rely on data-driven 
              decision-making. According to industry reports, the data analytics market is expected to reach $103 billion by 2027, 
              creating numerous opportunities for skilled professionals.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-blue-400">Career Paths</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Data Analyst</li>
                  <li>• Business Intelligence Analyst</li>
                  <li>• Data Scientist</li>
                  <li>• Market Research Analyst</li>
                  <li>• Financial Analyst</li>
                  <li>• Operations Analyst</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-blue-400">Industry Applications</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Finance & Banking</li>
                  <li>• Healthcare & Pharma</li>
                  <li>• E-commerce & Retail</li>
                  <li>• Manufacturing</li>
                  <li>• Consulting</li>
                  <li>• Government & Public Sector</li>
                </ul>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              With the rise of AI and machine learning, data analysts who can bridge the gap between traditional analytics 
              and advanced technologies will be particularly valuable. Continuous learning and upskilling in areas like 
              predictive analytics, big data technologies, and cloud platforms will ensure long-term career growth.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Start Your Data Analytics Journey</h2>
          <p className="text-gray-400 text-lg mb-8">
            Join our comprehensive Data Analytics program and transform your career in the data-driven world.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-blue-600 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Enroll Now
            </a>
            <a
              href="/contact"
              className="px-8 py-4 border border-white/30 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
