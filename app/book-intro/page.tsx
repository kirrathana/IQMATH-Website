"use client";

import { useState } from "react";

export default function BookIntroPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    interestedCourse: "",
    currentStatus: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          type: "intro-call"
        }),
      });

      if (response.ok) {
        setSuccess("Your intro call request has been submitted! We'll contact you within 24 hours to confirm your appointment.");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          preferredDate: "",
          preferredTime: "",
          interestedCourse: "",
          currentStatus: "",
          message: ""
        });
      } else {
        const data = await response.json();
        setError(data.error || "Failed to submit request. Please try again.");
      }
    } catch (error) {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      {/* Booking Form Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Book Your Free Intro Call
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Take the first step towards your data career. Schedule a complimentary 30-minute consultation 
            with our experts to discuss your goals and find the perfect program for you.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left - What to Expect */}
            <div>
              <h2 className="text-3xl font-bold mb-8">What to Expect</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🎯</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Personalized Assessment</h3>
                    <p className="text-gray-400">
                      We'll evaluate your current skills, career goals, and learning preferences to recommend 
                      the best program for your needs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📚</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Program Overview</h3>
                    <p className="text-gray-400">
                      Get detailed insights into our courses, curriculum, and teaching methodology from our 
                      experienced counselors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">💼</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Career Guidance</h3>
                    <p className="text-gray-400">
                      Understand the job market, salary expectations, and career opportunities in data analytics 
                      and related fields.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">💰</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Pricing & Payment</h3>
                    <p className="text-gray-400">
                      Discuss flexible payment options, EMI plans, and scholarship opportunities available 
                      for our programs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-blue-600/20 border border-blue-500/50 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Call Details</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Duration: 30 minutes</li>
                  <li>• Format: Video call or Phone</li>
                  <li>• Cost: Completely Free</li>
                  <li>• Follow-up: Detailed email summary</li>
                </ul>
              </div>
            </div>

            {/* Right - Booking Form */}
            <div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Schedule Your Call</h2>
                
                {success && (
                  <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300 text-center">
                    {success}
                  </div>
                )}

                {error && (
                  <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-center">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Personal Information */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  {/* Scheduling Preferences */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Preferred Date *</label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Preferred Time *</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white"
                    >
                      <option value="">Select a time slot</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                      <option value="5:00 PM">5:00 PM</option>
                    </select>
                  </div>

                  {/* Course Interest */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Interested Course</label>
                    <select
                      name="interestedCourse"
                      value={formData.interestedCourse}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white"
                    >
                      <option value="">Select a course (optional)</option>
                      <option value="Data Analytics">Data Analytics</option>
                      <option value="Business Analytics">Business Analytics</option>
                      <option value="Data Engineering">Data Engineering</option>
                      <option value="Fullstack Engineering">Fullstack Engineering</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Current Status</label>
                    <select
                      name="currentStatus"
                      value={formData.currentStatus}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white"
                    >
                      <option value="">Select your status</option>
                      <option value="Student">Student</option>
                      <option value="Working Professional">Working Professional</option>
                      <option value="Career Switcher">Career Switcher</option>
                      <option value="Fresher">Fresher</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Additional Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                      placeholder="Tell us about your goals or any specific questions..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-blue-600 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? "Scheduling..." : "Schedule Free Call"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-blue-900/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3">Is the intro call really free?</h3>
              <p className="text-gray-400">
                Yes! The intro call is completely free with no obligations. We want to help you make an informed 
                decision about your career and education.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3">How long is the intro call?</h3>
              <p className="text-gray-400">
                The call typically lasts 30 minutes. This gives us enough time to understand your goals and 
                provide personalized recommendations.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3">What do I need to prepare for the call?</h3>
              <p className="text-gray-400">
                Just bring your questions! Think about your career goals, current skills, and what you hope to 
                achieve with our programs. No technical preparation needed.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3">Can I reschedule if needed?</h3>
              <p className="text-gray-400">
                Absolutely! If you need to reschedule, just reply to our confirmation email or contact us 
                at least 2 hours before your scheduled call.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
