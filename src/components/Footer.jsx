import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-earth-900 text-earth-50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <span className="font-display text-2xl font-bold text-gold-400">
              Kahimtangan
            </span>
            <p className="mt-4 text-earth-200 text-sm leading-relaxed">
              Preserving and sharing the rich heritage of ancient Filipino beliefs,
              practices, and cultural traditions.
            </p>
          </div>

          <div>
            <span className="font-display text-lg font-semibold text-gold-400 block mb-4">
              Quick Links
            </span>
            <nav className="space-y-2">
              <Link
                to="/"
                className="block text-earth-200 hover:text-gold-400 transition-colors text-sm"
              >
                Home
              </Link>
              <Link
                to="/blog"
                className="block text-earth-200 hover:text-gold-400 transition-colors text-sm"
              >
                Blog Posts
              </Link>
              <Link
                to="/about"
                className="block text-earth-200 hover:text-gold-400 transition-colors text-sm"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="block text-earth-200 hover:text-gold-400 transition-colors text-sm"
              >
                Contact
              </Link>
            </nav>
          </div>

          <div>
            <span className="font-display text-lg font-semibold text-gold-400 block mb-4">
              Connect With Us
            </span>
            <div className="flex space-x-4 mb-6">
              <a
                href="#"
                className="text-earth-200 hover:text-gold-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-earth-200 hover:text-gold-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-earth-200 hover:text-gold-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-earth-200 hover:text-gold-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-earth-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-earth-300 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Kahimtangan. All rights reserved.
            </p>
            <div className="text-earth-300 text-xs text-center md:text-right">
              <p className="mb-1">Sources:</p>
              <a
                href="https://philippine-history.org/early-filipinos.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-400 transition-colors block mb-1"
              >
                Philippine History: Early Filipinos
              </a>
              <a
                href="https://ncca.gov.ph/about-culture-and-arts/culture-profile/prehistory-of-the-philippines/the-ceramic-age-society/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-400 transition-colors block"
              >
                NCCA: The Ceramic Age Society
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;