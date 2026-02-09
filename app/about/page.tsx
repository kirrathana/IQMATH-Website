import VisionMissionValue from "@/app/components/VisionMissionValue";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      {/* Header Section */}
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About IQMath Technologies
          </h1>
          <p className="text-gray-400 text-lg max-w-4xl mx-auto leading-relaxed">
            Founded in 2023 and headquartered in Chennai, IQMath Technologies has quickly
            become a trusted name in the analytics education sector. With 1000+ hours of
            training delivered, 4.8/5 average rating, and 100+ placements, we partner with
            universities and corporates to deliver impactful, industry-ready programs.
          </p>
        </div>
      </div>

      {/* VISION, MISSION & VALUES SECTION */}
      <VisionMissionValue />

      {/* Additional About Content */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Journey</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                From our humble beginnings in 2023, IQMath Technologies has grown exponentially,
                establishing ourselves as a premier destination for data analytics education.
                Our commitment to excellence and innovation has helped us transform the careers
                of numerous students and professionals.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We believe in practical, hands-on learning that bridges the gap between academic
                knowledge and industry requirements. Our curriculum is designed and delivered by
                industry experts with years of real-world experience.
              </p>
            </div>

            {/* Right Content - Stats */}
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-500 mb-2">1000+</div>
                <div className="text-gray-400">Training Hours</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-500 mb-2">4.8/5</div>
                <div className="text-gray-400">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-500 mb-2">100+</div>
                <div className="text-gray-400">Placements</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-500 mb-2">94%</div>
                <div className="text-gray-400">Placement Success</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-blue-900/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Content */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">Industry-Driven Curriculum</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Our programs are designed in collaboration with industry experts to ensure you learn the most 
                relevant and in-demand skills. We continuously update our curriculum to reflect the latest 
                trends and technologies in the data analytics landscape.
              </p>
              
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">Hands-On Learning</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Theory alone is not enough. Our emphasis on practical, hands-on learning ensures you gain 
                real-world experience through projects, case studies, and internships. You'll work with actual 
                datasets and solve business problems faced by companies today.
              </p>
              
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">Expert Mentorship</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Learn from industry professionals with years of experience in data analytics, machine learning, 
                and business intelligence. Our mentors provide personalized guidance and share insights from 
                their professional journey.
              </p>
            </div>

            {/* Right Content */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">Career Transformation</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We don't just teach skills; we transform careers. Our comprehensive placement support includes 
                resume building, interview preparation, and direct connections to hiring partners. We've helped 
                hundreds of professionals transition into data roles.
              </p>
              
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">Flexible Learning Options</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Whether you're a student, working professional, or career switcher, we have flexible learning 
                options to fit your schedule. Choose from weekend batches, online classes, or self-paced learning 
                programs.
              </p>
              
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">Community & Network</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Join a thriving community of data professionals. Our alumni network spans across leading companies 
                and provides ongoing learning opportunities, networking events, and career support throughout 
                your professional journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Partners Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Trusted Partners</h2>
          <p className="text-gray-400 text-center max-w-3xl mx-auto mb-12">
            We're proud to collaborate with leading organizations and educational institutions to deliver 
            world-class analytics training and placement opportunities.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-blue-400">TCS</h3>
                <p className="text-sm text-gray-400 mt-1">Tata Consultancy Services</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-blue-400">Infosys</h3>
                <p className="text-sm text-gray-400 mt-1">Global IT Services</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-blue-400">Wipro</h3>
                <p className="text-sm text-gray-400 mt-1">Digital Solutions</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-blue-400">HCL</h3>
                <p className="text-sm text-gray-400 mt-1">Technology Services</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-blue-400">Capgemini</h3>
                <p className="text-sm text-gray-400 mt-1">Consulting Services</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-blue-400">IBM</h3>
                <p className="text-sm text-gray-400 mt-1">Technology Solutions</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center mt-8">
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-green-400">Accenture</h3>
                <p className="text-sm text-gray-400 mt-1">Global Consulting</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-green-400">Deloitte</h3>
                <p className="text-sm text-gray-400 mt-1">Professional Services</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-green-400">KPMG</h3>
                <p className="text-sm text-gray-400 mt-1">Advisory Services</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-green-400">EY</h3>
                <p className="text-sm text-gray-400 mt-1">Ernst & Young</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-green-400">PwC</h3>
                <p className="text-sm text-gray-400 mt-1">PricewaterhouseCoopers</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors">
                <h3 className="font-semibold text-green-400">Cognizant</h3>
                <p className="text-sm text-gray-400 mt-1">Digital Business</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Join thousands of students who have transformed their careers with IQMath Technologies.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="/book-intro"
              className="px-8 py-4 bg-blue-600 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Book Intro Call
            </a>
            <a
              href="/courses"
              className="px-8 py-4 border border-white/30 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Explore Courses
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
