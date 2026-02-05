import React from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, ArrowLeft } from "lucide-react";

const DailyLifePage = () => {
  return (
    <>
      <Helmet>
        <title>Daily Life and Traditions - Kahimtangan</title>
        <meta
          name="description"
          content="Step into the everyday world of ancient Filipinos and experience their customs, crafts, and community traditions."
        />
      </Helmet>

      <article className="min-h-screen pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            to="/blog"
            className="inline-flex items-center text-terracotta-600 hover:text-terracotta-700 mb-6 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Blog
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-terracotta-100 text-terracotta-700 text-sm font-semibold rounded-full mb-4">
              Daily Life
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-earth-900 mb-4">
              Daily Life and Traditions
            </h1>

            <div className="flex items-center text-earth-600 text-sm mb-8">
              <Calendar size={16} className="mr-2" />
              <span>January 30, 2026</span>
              <span className="mx-3">•</span>
              <span>9 min read</span>
            </div>

            <div className="relative overflow-hidden rounded-2xl mb-8 aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1578019448939-983948c86b20"
                alt="Traditional Filipino daily life and customs"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-earth-700 leading-relaxed mb-6">
                The daily lives of ancient Filipinos were governed by the rhythms
                of nature, bound by community traditions, and enriched by customs
                that celebrated both ordinary and extraordinary moments.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                The Daily Rhythm
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Life began before dawn. Families rose with the sun, offered
                simple prayers, prepared meals, and planned the day’s labor—
                farming, fishing, hunting, or crafting.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Food and Cuisine
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Rice formed the foundation of the diet, complemented by fish,
                shellfish, vegetables, and wild game. Cooking was done using
                bamboo tubes, open fires, and banana leaves.
              </p>

              <ul className="list-disc pl-6 text-earth-700 space-y-2 mb-6">
                <li><strong>Staples:</strong> Rice and root crops</li>
                <li><strong>Proteins:</strong> Fish, chicken, wild game</li>
                <li><strong>Fruits:</strong> Bananas, coconuts, mangoes</li>
              </ul>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Clothing and Adornment
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Clothing was light and practical. Men wore the bahag, while women
                wore wrap-around skirts and blouses. Jewelry and tattoos
                symbolized status and achievements.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Community Cooperation
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Bayanihan embodied unity and cooperation. Large tasks were
                accomplished collectively, strengthening social bonds and
                ensuring survival.
              </p>

              <div className="bg-terracotta-50 border-l-4 border-terracotta-600 p-6 my-8 rounded-r-lg">
                <p className="italic text-earth-800">
                  “The daily life of ancient Filipinos shows that community,
                  craftsmanship, and harmony with nature were central to a
                  meaningful existence.”
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 pt-8 border-t border-earth-200 flex justify-between items-center">
              <Link to="/blog/ceramic-age">
                <button className="flex items-center gap-2 px-4 py-2 border border-earth-300 rounded-lg hover:bg-earth-50 transition">
                  <ArrowLeft size={16} />
                  Previous Article
                </button>
              </Link>

              <Link to="/blog">
                <button className="px-4 py-2 border border-earth-300 rounded-lg hover:bg-earth-50 transition">
                  All Articles
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </article>
    </>
  );
};

export default DailyLifePage;
