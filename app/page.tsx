"use client";

import PremiumCarousel from "./components/PremiumCarousel";

import { useState, useEffect } from "react";

/**
 * Full page.tsx ready to paste.
 *
 * Instructions for you (after pasting):
 * - Put your logo file at: /public/iqmath-logo.png (optional for now; placeholder space is left)
 * - This version does NOT call any external APIs (no YouTube Data API) — safe for local dev
 * - Google Registration Form and Internship Form are included in their respective places
 * - Footer is full-width, professional, includes YouTube & LinkedIn links and Internship CTA
 *
 * Replace nothing else — paste this whole file into your page.tsx (app router) or equivalent.
 */

export default function Home() {
  // Course data: left list -> right details (Option A)
  const courses: Record<string, string[]> = {
    "Data Analytics": [
      "Exploratory Data Analysis (EDA)",
      "Data Visualization (Matplotlib / Seaborn / Plotly)",
      "Statistics for Data Analysis",
      "Excel for Analytics",
      "SQL for Data Handling",
      "Python for Data Analytics (Pandas, NumPy)",
      "Real-world Project Building & Case Studies",
    ],
    "Business Analytics": [
      "Descriptive Analytics",
      "Predictive Analytics (basic ML concepts)",
      "Prescriptive Analytics",
      "Business Decision-making Models",
      "Dashboarding & KPI Interpretation",
    ],
    "Data Engineering": [
      "ETL Concepts & Pipelines",
      "Data Modeling",
      "Hadoop Ecosystem basics",
      "Apache Spark Fundamentals",
      "Streaming & Batch Pipelines",
      "Data Warehousing Fundamentals",
    ],
    "Fullstack Engineering": [
      "Frontend Development (React / Next.js)",
      "Backend Development (Node / Express)",
      "RESTful APIs & Authentication",
      "Databases (SQL/NoSQL)",
      "Deployment & DevOps Basics",
      "Building & Shipping Full Products",
    ],
  };

  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  // Links (as requested)
  const registrationForm =
    "https://docs.google.com/forms/d/1y9mE_-HpnkCusiUc8LSSp3LNzC7meu0pWWbWBkPnqOA/viewform?edit_requested=true";
  const internshipForm = "https://forms.gle/mkwNCYhZYvm6h9v7A";
  const youtubeChannel = "https://www.youtube.com/@iqmathindia";
  const linkedIn = "https://www.linkedin.com/company/iqmath-technologies/";

  // Course-specific YouTube videos
  const courseVideos: Record<string, string[]> = {
    "Data Analytics": ["https://youtu.be/rGx1QNdYzvs?si=03awfvWfnR4mlF6-"],
    "Business Analytics": ["https://youtu.be/UBVzucVpG7k?si=fV4-yly5kDiqFyja"],
    "Data Engineering": [
      "https://youtu.be/rsOSrEbK7sU?si=QME1UM7bvI4FYcSI",
      "https://youtu.be/QPcvAM1OAlQ?si=lkYRMEhw5xh6-R9W"
    ],
    "Fullstack Engineering": [
      "https://youtu.be/7dSJubxFWv0?si=pXbKm-GtBep1kNBA",
      "https://youtu.be/F4zr1aMevB4?si=13u2PDsTsa6zeGcU",
      "https://youtu.be/ek7hmv5PVV8?si=ChGvbd59fgpuwYfc"
    ]
  };

  return (
    <div className="min-h-screen bg-[#0b0b0c] dark:bg-[#0b0b0c] light:bg-gray-50 text-white dark:text-white light:text-gray-900 transition-colors duration-300">
      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Empowering the Next Generation of <br /> Data Professionals.
            </h1>

            <p className="mt-6 text-gray-400 dark:text-gray-400 light:text-gray-600 text-lg max-w-xl">
              IQMath Technologies is a leading analytics training institute delivering
              high-quality programs in Data Analytics, Business Analytics, Data Science,
              Data Engineering, and Fullstack Engineering — built to help students and
              professionals upskill with speed and confidence.
            </p>

            {/* ✅ ONLY MODIFIED PART */}
            <div className="mt-8 flex flex-col md:flex-row gap-4">
              <a
                href={internshipForm}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-medium hover:bg-yellow-300"
              >
               Internship Apply →
              </a>

              <a
                href={registrationForm}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-green-600 rounded-lg font-medium hover:bg-green-700"
              >
                Register for More Details →
              </a>
            </div>
          </div>

          {/* Right-side - Premium Auto-Scrolling Carousel */}
          <div className="bg-white/5 dark:bg-white/5 light:bg-gray-200 rounded-xl h-80 border border-white/10 dark:border-white/10 light:border-gray-300 overflow-hidden">
            <PremiumCarousel />
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="mt-32">
          <h2 className="text-3xl font-bold text-center">About IQMath Technologies</h2>
          <p className="text-gray-400 dark:text-gray-400 light:text-gray-600 mt-6 max-w-4xl mx-auto text-center leading-relaxed">
            Founded in 2023 and headquartered in Chennai, IQMath Technologies has quickly
            become a trusted name in the analytics education sector. With 1000+ hours of
            training delivered, 4.8/5 average rating, and 100+ placements, we partner with
            universities and corporates to deliver impactful, industry-ready programs.
          </p>
        </section>

        {/* METRICS */}
        <section className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <div>
            <p className="text-4xl font-bold text-blue-500 dark:text-blue-500 light:text-blue-600">1000+</p>
            <p className="text-gray-400 dark:text-gray-400 light:text-gray-600">Training Hours</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-blue-500 dark:text-blue-500 light:text-blue-600">4.8 / 5</p>
            <p className="text-gray-400 dark:text-gray-400 light:text-gray-600">Average Rating</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-blue-500 dark:text-blue-500 light:text-blue-600">100+</p>
            <p className="text-gray-400 dark:text-gray-400 light:text-gray-600">Placements</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-blue-500 dark:text-blue-500 light:text-blue-600">94%</p>
            <p className="text-gray-400 dark:text-gray-400 light:text-gray-600">Placement Success</p>
          </div>
        </section>

        {/* COURSES SECTION */}
        <section id="courses" className="mt-32">
          <h2 className="text-3xl font-bold text-center">Courses Offered</h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div className="space-y-4">
              {Object.keys(courses).map((course) => (
                <button
                  key={course}
                  onClick={() => setSelectedCourse(course)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors ${
                    selectedCourse === course
                      ? "bg-blue-600 border-blue-500 text-white"
                      : "bg-white/5 dark:bg-white/5 light:bg-gray-200 border-white/10 dark:border-white/10 light:border-gray-300 text-gray-200 dark:text-gray-200 light:text-gray-700 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-gray-300"
                  }`}
                >
                  <p className="text-lg font-semibold">{course}</p>
                </button>
              ))}
            </div>

            <div className="bg-white/5 dark:bg-white/5 light:bg-gray-200 p-6 rounded-xl border border-white/10 dark:border-white/10 light:border-gray-300 min-h-[250px]">
              {selectedCourse ? (
                <>
                  <h3 className="text-xl font-semibold">{selectedCourse}</h3>

                  {/* Course-specific YouTube videos */}
                  <div className="mt-4 space-y-3">
                    {courseVideos[selectedCourse]?.map((videoUrl, index) => (
                      <div key={index} className="rounded-lg overflow-hidden">
                        <iframe
                          width="100%"
                          height="200"
                          src={videoUrl.replace("youtu.be/", "www.youtube.com/embed/").split("?")[0]}
                          title={`${selectedCourse} Video ${index + 1}`}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="rounded-lg border border-white/10"
                        />
                      </div>
                    ))}
                  </div>

                  <ul className="list-disc list-inside mt-4 text-gray-300 dark:text-gray-300 light:text-gray-600 space-y-2">
                    {courses[selectedCourse].map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <div className="mt-4 flex gap-4 items-center">
                    <a
                      href={youtubeChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline"
                    >
                      Visit YouTube Channel →
                    </a>

                    <a
                      href={registrationForm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto px-4 py-2 bg-green-600 rounded-md text-black font-medium"
                    >
                      Register for Course
                    </a>
                  </div>
                </>
              ) : (
                <p className="text-gray-400 dark:text-gray-400 light:text-gray-600 text-lg">
                  Select a course from the left to view details.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER — UNCHANGED */}
      {/* FOOTER */}
<footer className="mt-32 bg-[#070708] dark:bg-[#070708] light:bg-gray-100 text-gray-300 dark:text-gray-300 light:text-gray-600 border-t border-white/10 dark:border-white/10 light:border-gray-200">
  <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

    <div>
      <h3 className="text-lg font-semibold text-white dark:text-white light:text-gray-900">IQMath Technologies</h3>
      <p className="mt-4 text-gray-400 dark:text-gray-400 light:text-gray-600 text-sm">
        Empowering students and professionals with industry-ready analytics
        and engineering skills.
      </p>
    </div>

    <div>
      <h4 className="font-semibold text-white dark:text-white light:text-gray-900">Company</h4>
      <ul className="mt-4 space-y-2 text-sm text-gray-400 dark:text-gray-400 light:text-gray-600">
        <li><a href="/about" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">About</a></li>
        <li><a href="/#courses" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">Courses</a></li>
        <li><a href="/client-stories" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">Client Stories</a></li>
        <li><a href="/contact" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">Contact</a></li>
      </ul>
    </div>

    <div>
      <h4 className="font-semibold text-white dark:text-white light:text-gray-900">Resources</h4>
      <ul className="mt-4 space-y-2 text-sm text-gray-400 dark:text-gray-400 light:text-gray-600">
        <li>
          <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">
            YouTube Channel
          </a>
        </li>
        <li>
          <a href={linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-white dark:hover:text-white light:hover:text-gray-900 transition-colors">
            LinkedIn
          </a>
        </li>
      </ul>
    </div>

    <div>
      <h4 className="font-semibold text-white dark:text-white light:text-gray-900">Opportunities</h4>
      <a
        href={internshipForm}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-4 px-4 py-2 bg-yellow-400 text-black rounded-md font-medium hover:bg-yellow-300"
      >
        🚀 Apply for Internship
      </a>
    </div>
  </div>

  <div className="text-center text-sm text-gray-500 dark:text-gray-500 light:text-gray-500 py-6 border-t border-white/10 dark:border-white/10 light:border-gray-200">
    © {new Date().getFullYear()} IQMath Technologies. All rights reserved.
  </div>
</footer>

    </div>
  );
}
