import { Mail, Linkedin, Github, MapPin, Phone } from "lucide-react";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-gray-50 py-20">
      <div className="w-full px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left Side - Company Info */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-gray-600 mb-8 max-w-md">
              Have questions about CodeTracker? We'd love to hear from you. Send
              us a message and we'll respond as soon as possible.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 shrink-0">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="font-medium text-gray-900">Email us</p>
                  <p className="text-gray-600">codetracker@ofzen.in</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 shrink-0">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="font-medium text-gray-900">Call us</p>
                  <p className="text-gray-600">+91 96527 66788</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 shrink-0">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="font-medium text-gray-900">Built for</p>
                  <p className="text-gray-600">
                    Engineering Excellence & modern campus
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-semibold mb-6">Send us a Message</h3>
            <ContactForm service="formspree" />
          </div>
        </div>
      </div>
    </section>
  );
}
