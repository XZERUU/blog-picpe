import React from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, ArrowLeft } from "lucide-react";

const CulturalPracticesPage = () => {
  return (
    <>
      <Helmet>
        <title>Cultural Practices and Sacred Rituals - Kahimtangan</title>
        <meta
          name="description"
          content="Discover the ceremonies, festivals, and rituals that shaped the daily lives and spiritual practices of ancient Filipinos."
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
              Cultural Practices
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-earth-900 mb-4">
              Cultural Practices and Sacred Rituals
            </h1>

            <div className="flex items-center text-earth-600 text-sm mb-8">
              <Calendar size={16} className="mr-2" />
              <span>January 20, 2026</span>
              <span className="mx-3">•</span>
              <span>10 min read</span>
            </div>

            <div className="relative overflow-hidden rounded-2xl mb-8 aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1696425371517-ef6f2054d98b"
                alt="Traditional Filipino rituals and ceremonies"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-earth-700 leading-relaxed mb-6">
                The cultural practices of ancient Filipinos were deeply
                intertwined with their spiritual beliefs, forming a rich
                tradition of rituals that marked every major stage of life.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Life Cycle Rituals
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                From birth to death, ceremonies guided individuals through life.
                Babaylan performed cleansing and protection rituals to safeguard
                infants and families.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Marriage Ceremonies
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Marriage united families and ancestral spirits. Rituals included
                offerings, gift exchanges, and communal feasts.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Agricultural Festivals
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Rice planting and harvest were celebrated through ceremonies
                honoring the spirits of the land and grain.
              </p>

              <ul className="list-disc pl-6 text-earth-700 space-y-2 mb-6">
                <li><strong>Pamuhat:</strong> Blessing of seeds</li>
                <li><strong>Pangamuyo:</strong> Growth prayers</li>
                <li><strong>Pahiyas:</strong> Harvest thanksgiving</li>
                <li><strong>Sayaw ng Palay:</strong> Rice honor dance</li>
              </ul>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Healing and Funerary Rituals
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Illness and death were treated as spiritual transitions.
                Healing ceremonies restored balance, while funerary rituals
                honored the journey to the afterlife.
              </p>

              <div className="bg-forestGreen-50 border-l-4 border-forestGreen-600 p-6 my-8 rounded-r-lg">
                <p className="italic text-earth-800">
                  “Rituals allowed ancient Filipinos to preserve harmony between
                  the human world, nature, and the spirit realm.”
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 pt-8 border-t border-earth-200 flex justify-between items-center">
              <Link to="/blog/beliefs">
                <button className="flex items-center gap-2 px-4 py-2 border border-earth-300 rounded-lg hover:bg-earth-50 transition">
                  <ArrowLeft size={16} />
                  Previous Article
                </button>
              </Link>

              <Link to="/blog/ceramic-age">
                <button className="px-4 py-2 border border-earth-300 rounded-lg hover:bg-earth-50 transition">
                  Next Article
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </article>
    </>
  );
};

export default CulturalPracticesPage;
