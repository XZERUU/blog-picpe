import React from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, ArrowLeft } from "lucide-react";

const AncientBeliefsPage = () => {
  return (
    <>
      <Helmet>
        <title>Ancient Beliefs: Spirits and Deities - Kahimtangan</title>
        <meta
          name="description"
          content="Explore the spiritual world of ancient Filipinos, from Bathala to nature spirits, and understand how our ancestors connected with the divine."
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
              Spiritual Beliefs
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-earth-900 mb-4">
              Ancient Beliefs: Spirits and Deities
            </h1>

            <div className="flex items-center text-earth-600 text-sm mb-8">
              <Calendar size={16} className="mr-2" />
              <span>January 15, 2026</span>
              <span className="mx-3">•</span>
              <span>8 min read</span>
            </div>

            <div className="relative overflow-hidden rounded-2xl mb-8 aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1696425578988-e1f121c8916e"
                alt="Ancient Filipino spiritual practices"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-earth-700 leading-relaxed mb-6">
                The spiritual world of ancient Filipinos was rich and complex,
                filled with deities, spirits, and supernatural beings that
                governed every aspect of life and nature.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Bathala: The Supreme Being
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                At the pinnacle of the ancient Filipino pantheon stood Bathala,
                the supreme deity and creator of all things. Known also as
                Maykapal in some regions, Bathala was revered as the all-powerful
                being who shaped the heavens, earth, and underworld.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                The Anito: Ancestral Spirits
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                The concept of anito was central to ancient Filipino spirituality.
                These were the spirits of deceased ancestors who continued to
                watch over their living descendants.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Nature Spirits and Elemental Beings
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Ancient Filipinos believed that nature was alive with spiritual
                presence. Every tree, river, and mountain was thought to house
                diwata or elemental beings.
              </p>

              <ul className="list-disc pl-6 text-earth-700 space-y-2 mb-6">
                <li>
                  <strong>Apolaki:</strong> God of the sun and war
                </li>
                <li>
                  <strong>Mayari:</strong> Goddess of the moon and beauty
                </li>
                <li>
                  <strong>Tala:</strong> Goddess of the stars
                </li>
                <li>
                  <strong>Amihan:</strong> Goddess of the northeast wind
                </li>
                <li>
                  <strong>Habagat:</strong> God of the southwest wind
                </li>
              </ul>

              <div className="bg-ochre-50 border-l-4 border-ochre-500 p-6 my-8 rounded-r-lg">
                <p className="italic text-earth-800">
                  “The spiritual beliefs of ancient Filipinos reflect a deep
                  respect for balance between humanity, nature, and the unseen
                  world.”
                </p>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="mt-12 pt-8 border-t border-earth-200 flex justify-between items-center">
              <Link to="/blog/practices">
                <button className="flex items-center gap-2 px-4 py-2 border border-earth-300 rounded-lg hover:bg-earth-50 transition">
                  <ArrowLeft size={16} />
                  Next Article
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

export default AncientBeliefsPage;
