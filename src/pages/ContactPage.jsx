import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "🚧 Contact form not implemented yet.\n\nThis feature will be added in a future update."
    );

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Kahimtangan</title>
        <meta
          name="description"
          content="Get in touch with us to learn more about ancient Filipino heritage or contribute to cultural preservation."
        />
      </Helmet>

      <div className="min-h-screen pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-earth-900 mb-6 text-center">
              Get in <span className="text-terracotta-600">Touch</span>
            </h1>

            <p className="text-xl text-earth-700 mb-12 text-center max-w-3xl mx-auto">
              We'd love to hear from you! Feel free to reach out with questions,
              suggestions, or contributions.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="w-12 h-12 bg-terracotta-100 rounded-full flex items-center justify-center mb-4">
                  <Mail className="text-terracotta-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-earth-900 mb-2">
                  Email Us
                </h3>
                <a
                  href="mailto:info@kahimtangan.ph"
                  className="text-terracotta-600 font-semibold"
                >
                  info@kahimtangan.ph
                </a>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="w-12 h-12 bg-ochre-100 rounded-full flex items-center justify-center mb-4">
                  <MessageSquare className="text-ochre-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-earth-900 mb-2">
                  Contribute
                </h3>
                <a
                  href="mailto:contribute@kahimtangan.ph"
                  className="text-terracotta-600 font-semibold"
                >
                  contribute@kahimtangan.ph
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-earth-900 mb-6">
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                />

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                />

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-terracotta-600 hover:bg-terracotta-700 text-white font-semibold px-8 py-3 rounded-lg transition"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
