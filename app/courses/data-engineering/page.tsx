export default function DataEngineeringPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      {/* Header Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Data Engineering Course
            </h1>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              Build robust data infrastructure and pipelines that power modern data-driven organizations.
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
                Our Data Engineering program prepares you to design, build, and maintain the data infrastructure 
                that enables organizations to process and analyze massive volumes of data. You'll learn to create 
                scalable data pipelines, implement data warehousing solutions, and work with cutting-edge big data 
                technologies that form the backbone of modern data architecture.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Through intensive hands-on projects, you'll master both batch and stream processing, data modeling, 
                and the principles of distributed computing. The curriculum covers the full spectrum of data engineering 
                from ETL processes to real-time data streaming, preparing you for the complex challenges of building 
                enterprise-grade data systems.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-semibold mb-4">What You'll Learn</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">▸</span>
                  ETL Concepts and Pipeline Development
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">▸</span>
                  Advanced Data Modeling Techniques
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">▸</span>
                  Hadoop Ecosystem and Big Data Fundamentals
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">▸</span>
                  Apache Spark for Distributed Processing
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">▸</span>
                  Streaming and Batch Pipeline Architecture
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-3">▸</span>
                  Data Warehousing Fundamentals
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-purple-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Learning Outcomes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚙️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Infrastructure Design</h3>
              <p className="text-gray-400">
                Master the design and implementation of scalable data infrastructure for enterprise needs.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔄</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Pipeline Architecture</h3>
              <p className="text-gray-400">
                Build robust data pipelines for both batch and real-time processing with optimal performance.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏗️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Big Data Expertise</h3>
              <p className="text-gray-400">
                Develop expertise in big data technologies and distributed computing frameworks.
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
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Technology Stack Mastery</h3>
              <p className="text-gray-300 leading-relaxed">
                Gain hands-on experience with industry-leading technologies including Apache Spark, Hadoop, Kafka, 
                and cloud platforms. Learn to choose the right tools for specific data engineering challenges.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Real-World Projects</h3>
              <p className="text-gray-300 leading-relaxed">
                Work on complex data engineering projects that mirror real enterprise challenges. Build a portfolio 
                of data pipelines and architectures that demonstrate your capabilities to employers.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Cloud Integration</h3>
              <p className="text-gray-300 leading-relaxed">
                Learn to implement data engineering solutions on major cloud platforms including AWS, Azure, and GCP. 
                Understand cloud-native data services and their integration patterns.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Industry Best Practices</h3>
              <p className="text-gray-300 leading-relaxed">
                Master data governance, security, and compliance best practices. Learn to implement monitoring, 
                testing, and documentation strategies for production data systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Scope */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-purple-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Future Scope & Career Opportunities</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Data Engineering has become one of the most critical roles in technology as organizations generate 
              unprecedented volumes of data. The data engineering market is expected to reach $128 billion by 2026, 
              with demand for skilled data engineers growing at over 30% annually.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-purple-400">Career Paths</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Data Engineer</li>
                  <li>• Big Data Engineer</li>
                  <li>• Data Architect</li>
                  <li>• Cloud Data Engineer</li>
                  <li>• Streaming Data Engineer</li>
                  <li>• Data Platform Engineer</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-purple-400">Industry Applications</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• E-commerce & Retail</li>
                  <li>• Financial Services</li>
                  <li>• Healthcare & Life Sciences</li>
                  <li>• Telecommunications</li>
                  <li>• Manufacturing & IoT</li>
                  <li>• Media & Entertainment</li>
                </ul>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              The future of data engineering lies in real-time processing, AI/ML integration, and serverless architectures. 
              Data engineers who can build streaming pipelines, implement ML operations (MLOps), and work with emerging 
              technologies like graph databases and blockchain will be in high demand. The rise of edge computing and 
              decentralized data processing will create new opportunities for innovative data engineering solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Build the Data Infrastructure of Tomorrow</h2>
          <p className="text-gray-400 text-lg mb-8">
            Master data engineering and become the architect of modern data systems.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-purple-600 rounded-lg font-medium hover:bg-purple-700 transition-colors"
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
