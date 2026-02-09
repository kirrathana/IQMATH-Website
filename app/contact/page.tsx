import ContactForm from "@/app/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get in Touch
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to start your journey in data analytics? Book a free intro call with our team to discuss your goals and find the perfect program for you.
          </p>
        </div>

        <div className="flex justify-center">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
