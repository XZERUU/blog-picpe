import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, BookOpen, Users } from 'lucide-react';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Kahimtangan - Preserving Filipino Heritage</title>
        <meta
          name="description"
          content="Learn about our mission to preserve and share the rich cultural heritage and ancient beliefs of the Filipino people."
        />
      </Helmet>

      <div className="min-h-screen pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-6 text-center">
              About <span className="text-gradient">Kahimtangan</span>
            </h1>

            <p className="text-xl text-earth-700 leading-relaxed mb-12 text-center max-w-3xl mx-auto">
              Dedicated to preserving and sharing the rich tapestry of ancient Filipino beliefs, practices, and cultural traditions.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-lg p-6 shadow-md"
              >
                <div className="w-12 h-12 bg-terracotta-100 rounded-full flex items-center justify-center mb-4">
                  <Heart className="text-terracotta-600" size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-earth-900 mb-3">Our Mission</h3>
                <p className="text-earth-600 leading-relaxed">
                  To honor and preserve the spiritual wisdom and cultural practices of our ancestors for future generations.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white rounded-lg p-6 shadow-md"
              >
                <div className="w-12 h-12 bg-ochre-100 rounded-full flex items-center justify-center mb-4">
                  <BookOpen className="text-ochre-600" size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-earth-900 mb-3">Our Approach</h3>
                <p className="text-earth-600 leading-relaxed">
                  Combining scholarly research with traditional knowledge to present accurate, respectful content.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-white rounded-lg p-6 shadow-md"
              >
                <div className="w-12 h-12 bg-forestGreen-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="text-forestGreen-600" size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-earth-900 mb-3">Our Community</h3>
                <p className="text-earth-600 leading-relaxed">
                  Building a community of learners passionate about Filipino heritage and cultural preservation.
                </p>
              </motion.div>
            </div>

            <div className="bg-white rounded-xl p-8 md:p-12 shadow-lg mb-12">
              <h2 className="font-display text-3xl font-bold text-earth-900 mb-6">Our Story</h2>
              <p className="text-earth-700 leading-relaxed mb-4">
                Kahimtangan was born from a deep reverence for the wisdom of our ancestors and a recognition that much of our cultural heritage risks being lost to time. In an era of rapid modernization, we believe it is crucial to document, preserve, and share the beliefs and practices that shaped Filipino society for millennia.
              </p>
              <p className="text-earth-700 leading-relaxed mb-4">
                Our name, "Kahimtangan," represents the state of being—the essence of existence that our ancestors understood through their connection to the spiritual and natural worlds. Through this platform, we aim to honor that understanding and make it accessible to contemporary audiences.
              </p>
              <p className="text-earth-700 leading-relaxed">
                Every article, image, and piece of information shared here is carefully researched and presented with the utmost respect for the cultures and traditions they represent. We work with historians, cultural experts, and community elders to ensure accuracy and cultural sensitivity in all our content.
              </p>
            </div>

            <div className="bg-gold-50 border-l-4 border-gold-500 p-6 rounded-r-lg">
              <p className="text-earth-800 italic text-lg">
                "By understanding where we come from, we better understand who we are and where we're going. Our ancestors' wisdom offers timeless lessons about community, spirituality, and living in harmony with nature."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;