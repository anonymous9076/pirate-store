import React from 'react';
import { FaInstagram, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useFrontendCategories } from '../hooks/useCategories';

export default function Footer() {
  const { data: categoriesData } = useFrontendCategories();
  const categories = categoriesData?.data || [];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-6 mb-8">
          <a
            href="https://www.instagram.com/__tushar__4369/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-300"
          >
            <FaInstagram className="w-8 h-8" />
          </a>
          <a
            href="https://www.linkedin.com/in/mr-tushar-903636280/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-300"
          >
            <FaLinkedinIn className="w-8 h-8" />
          </a>
          <a
            href="https://github.com/anonymous9076"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-300"
          >
            <FaGithub className="w-8 h-8" />
          </a>
        </div>

        {/* Newsletter Subscription */}
        <div className="mb-12">
          <div className="max-w-md mx-auto">
            <p className="text-center text-lg font-semibold mb-4">
              Subscribe for latest updates
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Description */}
        <div className="text-center mb-12">
          <p className="text-gray-400 max-w-3xl mx-auto">
            Your One-Stop Destination for Exclusive Comic Merchandise. Dive into an adventure with our collection of authentic, high-quality products inspired by your favorite series.
          </p>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

          {/* Account Links */}
          <div>
            <h5 className="text-lg font-semibold mb-4 uppercase">Account</h5>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/login"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/signin"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  Sign Up
                </Link>
              </li>
              <li>
                <a
                  href="#!"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  Career
                </a>
              </li>
              <li>
                <a
                  href="#!"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  Become Seller
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h5 className="text-lg font-semibold mb-4 uppercase">Categories</h5>
            <ul className="space-y-2">
              {categories.slice(0, 5).map((category) => (
                <li key={category._id}>
                  <Link
                    to={`/sc?category=${category.slug}`}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Overview */}
          <div>
            <h5 className="text-lg font-semibold mb-4 uppercase">Overview</h5>
            <ul className="space-y-2">
              <li>
                <a
                  href="http://tushar1292.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  About
                </a>
              </li>
              <li>
                <Link
                  to="/chat"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  AI Chat
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  24/7 Support
                </Link>
              </li>
              <li>
                <Link
                  to="/help"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  Help Line
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h5 className="text-lg font-semibold mb-4 uppercase">Contact Us</h5>
            <ul className="space-y-2">
              <li>
                <a
                  href="tel:+918264829755"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  (+91) 8264829755
                </a>
              </li>
              <li>
                <a
                  href="mailto:tushar32234@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  tushar32234@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-black/20 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          © 2024 Copyright:{' '}
          <a
            href="https://piratestore.netlify.app/"
            className="text-white hover:text-primary-400 transition-colors duration-300"
          >
            comicstore.com
          </a>
        </div>
      </div>
    </footer>
  );
}