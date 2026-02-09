export default function FullstackEngineeringPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      {/* Header Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Fullstack Engineering Course
            </h1>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
              Master end-to-end web development and build complete, scalable applications from frontend to backend.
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
                Our Fullstack Engineering program provides comprehensive training in building modern web applications 
                from the ground up. You'll master both frontend and backend technologies, understand how they work 
                together, and learn to create seamless user experiences powered by robust server-side logic. This program 
                prepares you to handle the complete development lifecycle.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Through intensive project-based learning, you'll develop expertise in modern JavaScript frameworks, 
                database design, API development, and deployment strategies. The curriculum emphasizes practical skills 
                that employers demand, including version control, testing, and cloud deployment, ensuring you graduate 
                ready to build and ship production-ready applications.
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-600/20 to-red-600/20 rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-semibold mb-4">What You'll Learn</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">▸</span>
                  Frontend Development with React and Next.js
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">▸</span>
                  Backend Development with Node.js and Express
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">▸</span>
                  RESTful API Design and Implementation
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">▸</span>
                  Database Management (SQL and NoSQL)
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">▸</span>
                  Authentication and Security Best Practices
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">▸</span>
                  Deployment and DevOps Fundamentals
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">▸</span>
                  Building and Shipping Full Products
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-orange-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Learning Outcomes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Frontend Mastery</h3>
              <p className="text-gray-400">
                Build responsive, interactive user interfaces using modern React and Next.js frameworks.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚙️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Backend Expertise</h3>
              <p className="text-gray-400">
                Develop scalable server-side applications and RESTful APIs using Node.js and Express.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Full Product Delivery</h3>
              <p className="text-gray-400">
                Master the complete development lifecycle from concept to deployment and maintenance.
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
              <h3 className="text-xl font-semibold mb-4 text-orange-400">Complete Skill Set</h3>
              <p className="text-gray-300 leading-relaxed">
                Unlike specialized programs, our fullstack course gives you expertise across the entire 
                technology stack. You'll understand how frontend and backend systems integrate, making you 
                invaluable to development teams.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-orange-400">Portfolio Projects</h3>
              <p className="text-gray-300 leading-relaxed">
                Build multiple full-featured applications from scratch. Each project adds to your portfolio, 
                demonstrating your ability to create complete, production-ready applications.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-orange-400">Industry Tools</h3>
              <p className="text-gray-300 leading-relaxed">
                Work with the same tools and technologies used by leading tech companies. Learn Git, Docker, 
                CI/CD pipelines, and cloud deployment platforms that employers expect.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4 text-orange-400">Career Flexibility</h3>
              <p className="text-gray-300 leading-relaxed">
                Fullstack developers have diverse career opportunities, from startups to enterprises. 
                Your comprehensive skill set opens doors to various roles and industries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Scope */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-orange-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Future Scope & Career Opportunities</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Fullstack development remains one of the most sought-after skills in the tech industry. 
              The demand for versatile developers who can handle both frontend and backend continues to grow, 
              with the global fullstack development market expected to expand significantly through 2027.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-orange-400">Career Paths</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Fullstack Developer</li>
                  <li>• Senior Software Engineer</li>
                  <li>• Technical Lead</li>
                  <li>• Product Engineer</li>
                  <li>• Solutions Architect</li>
                  <li>• Engineering Manager</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-orange-400">Industry Applications</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Web Applications</li>
                  <li>• Mobile Development</li>
                  <li>• E-commerce Platforms</li>
                  <li>• SaaS Products</li>
                  <li>• Enterprise Software</li>
                  <li>• Startup Development</li>
                </ul>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              The future of fullstack development involves emerging technologies like serverless architecture, 
              progressive web apps, and AI-powered development tools. Developers who can integrate machine learning 
              models, work with edge computing, and build real-time collaborative applications will be particularly 
              valuable. The rise of low-code/no-code platforms creates opportunities for fullstack developers to 
              build tools and frameworks that democratize software development.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Build Complete Web Applications</h2>
          <p className="text-gray-400 text-lg mb-8">
            Master fullstack development and become a versatile software engineer.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-orange-600 rounded-lg font-medium hover:bg-orange-700 transition-colors"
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
