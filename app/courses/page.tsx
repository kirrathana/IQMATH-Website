export default function CoursesPage() {
  const courses = [
    {
      title: "Data Analytics",
      description: "Master data analysis, visualization, and statistical techniques to transform raw data into actionable insights.",
      path: "/courses/data-analytics",
      color: "blue",
      icon: "📊",
      duration: "3 Months",
      level: "Beginner to Advanced"
    },
    {
      title: "Business Analytics",
      description: "Bridge data and business strategy with analytical techniques that drive organizational decision-making and growth.",
      path: "/courses/business-analytics",
      color: "green",
      icon: "💼",
      duration: "3 Months",
      level: "Intermediate"
    },
    {
      title: "Data Engineering",
      description: "Build robust data infrastructure and pipelines that power modern data-driven organizations with big data technologies.",
      path: "/courses/data-engineering",
      color: "purple",
      icon: "⚙️",
      duration: "4 Months",
      level: "Intermediate to Advanced"
    },
    {
      title: "Fullstack Engineering",
      description: "Master end-to-end web development and build complete, scalable applications from frontend to backend.",
      path: "/courses/fullstack-engineering",
      color: "orange",
      icon: "🚀",
      duration: "6 Months",
      level: "Beginner to Advanced"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; hover: string; text: string }> = {
      blue: { bg: "bg-blue-600", hover: "hover:bg-blue-700", text: "text-blue-400" },
      green: { bg: "bg-green-600", hover: "hover:bg-green-700", text: "text-green-400" },
      purple: { bg: "bg-purple-600", hover: "hover:bg-purple-700", text: "text-purple-400" },
      orange: { bg: "bg-orange-600", hover: "hover:bg-orange-700", text: "text-orange-400" }
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      {/* Header Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our Courses
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Choose from our comprehensive programs designed to transform your career in data analytics, 
            business analytics, data engineering, and fullstack development.
          </p>
        </div>
      </div>

      {/* Courses Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course) => {
              const colors = getColorClasses(course.color);
              return (
                <div
                  key={course.title}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:border-white/20 hover:shadow-xl hover:shadow-blue-500/10"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-16 h-16 ${colors.bg} rounded-full flex items-center justify-center text-2xl`}>
                        {course.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-1">{course.title}</h3>
                        <div className="flex gap-4 text-sm text-gray-400">
                          <span>⏱️ {course.duration}</span>
                          <span>📈 {course.level}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {course.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className={`font-semibold mb-3 ${colors.text}`}>What You'll Learn</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                      {course.title === "Data Analytics" && (
                        <>
                          <li>• Data Visualization & Statistical Analysis</li>
                          <li>• Excel, SQL, Python for Analytics</li>
                          <li>• Real-world Project Building</li>
                        </>
                      )}
                      {course.title === "Business Analytics" && (
                        <>
                          <li>• Descriptive, Predictive & Prescriptive Analytics</li>
                          <li>• Business Decision-Making Models</li>
                          <li>• Dashboarding & KPI Interpretation</li>
                        </>
                      )}
                      {course.title === "Data Engineering" && (
                        <>
                          <li>• ETL Pipelines & Data Modeling</li>
                          <li>• Hadoop & Apache Spark</li>
                          <li>• Streaming & Batch Processing</li>
                        </>
                      )}
                      {course.title === "Fullstack Engineering" && (
                        <>
                          <li>• React, Next.js & Modern Frontend</li>
                          <li>• Node.js, Express & Backend Development</li>
                          <li>• Deployment & DevOps Fundamentals</li>
                        </>
                      )}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <a
                    href={course.path}
                    className={`block w-full px-6 py-3 ${colors.bg} ${colors.hover} text-center rounded-lg font-medium transition-colors`}
                  >
                    Learn More →
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Our Courses */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-blue-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose IQMath Courses?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Industry-Focused</h3>
              <p className="text-gray-400">
                Our curriculum is designed with input from industry leaders to ensure relevance
                and practical applicability in the workplace.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Instructors</h3>
              <p className="text-gray-400">
                Learn from seasoned professionals with extensive experience in their respective fields.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Career Support</h3>
              <p className="text-gray-400">
                Comprehensive placement assistance and career guidance to help you achieve
                your professional goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Your Learning Journey?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Not sure which course is right for you? Book a free consultation with our career counselors.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-blue-600 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Book Free Consultation
            </a>
            <a
              href="/client-stories"
              className="px-8 py-4 border border-white/30 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              View Success Stories
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
