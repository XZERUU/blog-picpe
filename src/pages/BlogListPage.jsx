import React, { useState, useMemo } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";
import BlogPostCard from "../components/BlogPostCard";

const BlogListPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const blogPosts = [
    {
      id: 1,
      title: "Ancient Beliefs: Spirits and Deities",
      category: "Spiritual Beliefs",
      excerpt:
        "Explore the spiritual world of ancient Filipinos, from Bathala to nature spirits, and understand how our ancestors connected with the divine.",
      image: "https://images.unsplash.com/photo-1696425578988-e1f121c8916e",
      path: "/blog/beliefs",
      readTime: "8 min read",
      date: "2026-01-15",
    },
    {
      id: 2,
      title: "Cultural Practices and Sacred Rituals",
      category: "Cultural Practices",
      excerpt:
        "Discover the ceremonies, festivals, and rituals that shaped the daily lives and spiritual practices of our ancestors.",
      image: "https://images.unsplash.com/photo-1696425371517-ef6f2054d98b",
      path: "/blog/practices",
      readTime: "10 min read",
      date: "2026-01-20",
    },
    {
      id: 3,
      title: "The Ceramic Age Society",
      category: "Historical Periods",
      excerpt:
        "Learn about the sophisticated society that emerged during the Ceramic Age, their trade networks, and social structures.",
      image: "https://images.unsplash.com/photo-1630084305900-b297cff3a608",
      path: "/blog/ceramic-age",
      readTime: "12 min read",
      date: "2026-01-25",
    },
    {
      id: 4,
      title: "Daily Life and Traditions",
      category: "Daily Life",
      excerpt:
        "Step into the everyday world of ancient Filipinos and experience their customs, crafts, and community traditions.",
      image: "https://images.unsplash.com/photo-1578019448939-983948c86b20",
      path: "/blog/daily-life",
      readTime: "9 min read",
      date: "2026-01-30",
    },
  ];

  const categories = ["All", ...new Set(blogPosts.map((post) => post.category))];

  const filteredPosts = useMemo(() => {
    let filtered = blogPosts;

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (post) => post.category === selectedCategory
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    filtered = [...filtered].sort((a, b) =>
      sortOrder === "newest"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );

    return filtered;
  }, [searchQuery, selectedCategory, sortOrder]);

  return (
    <>
      <Helmet>
        <title>Blog Posts - Ancient Filipino Heritage</title>
        <meta
          name="description"
          content="Browse articles about ancient Filipino beliefs, culture, and daily life."
        />
      </Helmet>

      <div className="min-h-screen pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-earth-900 mb-4">
              Explore Our <span className="text-terracotta-600">Heritage</span>
            </h1>
            <p className="text-lg text-earth-600 max-w-2xl mx-auto">
              Discover the rich culture and traditions of ancient Filipinos
            </p>
          </motion.div>

          {/* Search and Filter */}
          <div className="mb-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div className="relative max-w-md w-full">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-earth-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border rounded-lg"
              />
            </div>

            <div className="flex gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border rounded-lg"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="px-4 py-2 border rounded-lg"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <BlogPostCard key={post.id} post={post} index={index} />
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <p className="text-center text-earth-600 mt-12">
              No articles found.
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default BlogListPage;
