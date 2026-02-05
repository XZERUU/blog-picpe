import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';

const BlogPostCard = ({ post, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link to={post.path} className="block">
        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col">
          <div className="relative overflow-hidden aspect-[16/10]">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute top-4 left-4">
              <span className="inline-block px-4 py-1.5 bg-terracotta-600 text-white text-xs font-semibold rounded-full">
                {post.category}
              </span>
            </div>
          </div>
          
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="font-display text-xl md:text-2xl font-bold text-earth-900 mb-3 group-hover:text-terracotta-600 transition-colors">
              {post.title}
            </h3>
            
            <p className="text-earth-600 text-sm md:text-base leading-relaxed mb-4 flex-1">
              {post.excerpt}
            </p>
            
            <div className="flex items-center justify-between pt-4 border-t border-earth-200">
              <div className="flex items-center text-earth-500 text-xs md:text-sm">
                <Clock size={16} className="mr-2" />
                <span>{post.readTime}</span>
              </div>
              
              <span className="flex items-center text-terracotta-600 font-semibold text-sm group-hover:gap-2 transition-all">
                Read More
                <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default BlogPostCard;