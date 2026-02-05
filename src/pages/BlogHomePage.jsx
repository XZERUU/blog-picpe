import React from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const BlogHomePage = () => {
  return (
    <>
      <Helmet>
        <title>Ancient Filipino Beliefs and Practices - Kahimtangan</title>
        <meta
          name="description"
          content="Explore the rich heritage of ancient Filipino spiritual beliefs, cultural practices, and traditional wisdom passed down through generations."
        />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1598895710150-cd52f7d616f4)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-earth-900/80 via-earth-900/70 to-earth-900/90"></div>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="inline-block px-4 py-2 bg-gold-500/20 backdrop-blur-sm border border-gold-500/30 rounded-full text-gold-300 text-sm font-semibold mb-6"
              >
                Discover Our Heritage
              </motion.span>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Ancient Filipino Beliefs
                <br />
                <span className="text-gold-400">and Practices</span>
              </h1>

              <p className="text-lg md:text-xl text-earth-100 mb-8 max-w-3xl mx-auto leading-relaxed">
                Journey through time to explore the spiritual wisdom, cultural
                traditions, and sacred practices of our ancestors. Discover how
                ancient Filipinos understood the world and honored the divine.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <Link to="/blog">
                  <button className="inline-flex items-center bg-terracotta-600 hover:bg-terracotta-700 text-white font-semibold px-8 py-4 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group">
                    Explore Blog Posts
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-white/60 text-sm"
            >
              Scroll to explore
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogHomePage;
