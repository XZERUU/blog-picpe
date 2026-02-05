import React from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, ArrowLeft } from "lucide-react";

const CeramicAgePage = () => {
  return (
    <>
      <Helmet>
        <title>The Ceramic Age Society - Kahimtangan</title>
        <meta
          name="description"
          content="Learn about the sophisticated society that emerged during the Ceramic Age, their trade networks, and social structures."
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
              Historical Periods
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-earth-900 mb-4">
              The Ceramic Age Society
            </h1>

            <div className="flex items-center text-earth-600 text-sm mb-8">
              <Calendar size={16} className="mr-2" />
              <span>January 25, 2026</span>
              <span className="mx-3">•</span>
              <span>12 min read</span>
            </div>

            <div className="relative overflow-hidden rounded-2xl mb-8 aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1630084305900-b297cff3a608"
                alt="Ancient ceramic pottery from the Philippines"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-earth-700 leading-relaxed mb-6">
                The Ceramic Age, spanning from approximately 500 BCE to 1000 CE,
                marked a period of remarkable cultural and technological
                advancement in the Philippine archipelago.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                The Dawn of Pottery
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Pottery-making revolutionized daily life, allowing for improved
                cooking, storage, and ceremonial practices. Burial jars and
                decorative ceramics reflected both craftsmanship and belief in
                the afterlife.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Social Organization
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Society became more structured, led by the datu and supported by
                warriors, freemen, and dependent classes. Each group played a
                vital role in sustaining the barangay.
              </p>

              <ul className="list-disc pl-6 text-earth-700 space-y-2 mb-6">
                <li>Leadership under the datu</li>
                <li>Warriors and nobles (maharlika)</li>
                <li>Freemen (timawa)</li>
                <li>Dependent class (alipin)</li>
              </ul>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Maritime Trade Networks
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Skilled seafarers traded gold, pearls, and forest products with
                neighboring Asian civilizations, strengthening economic and
                cultural ties.
              </p>

              <h2 className="text-3xl font-bold text-earth-900 mt-12 mb-4">
                Technological Innovations
              </h2>
              <p className="text-earth-700 leading-relaxed mb-6">
                Advancements in metallurgy, weaving, and agriculture elevated
                production and supported population growth.
              </p>

              <div className="bg-gold-50 border-l-4 border-gold-500 p-6 my-8 rounded-r-lg">
                <p className="italic text-earth-800">
                  “The Ceramic Age stands as a testament to the ingenuity,
                  adaptability, and global awareness of ancient Filipino
                  societies.”
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 pt-8 border-t border-earth-200 flex justify-between items-center">
              <Link to="/blog/practices">
                <button className="flex items-center gap-2 px-4 py-2 border border-earth-300 rounded-lg hover:bg-earth-50 transition">
                  <ArrowLeft size={16} />
                  Previous Article
                </button>
              </Link>

              <Link to="/blog/daily-life">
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

export default CeramicAgePage;
