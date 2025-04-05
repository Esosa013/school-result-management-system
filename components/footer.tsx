import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'; // Correct import

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-700 pb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">About Us</h3>
            <p className="text-sm">
              We are committed to providing seamless solutions for students and staff, ensuring that fee-related processes are efficient, transparent, and secure.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="/" className="hover:text-red-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="/about" className="hover:text-red-400 transition-colors">About</a>
              </li>
              <li>
                <a href="/contact" className="hover:text-red-400 transition-colors">Contact</a>
              </li>
              <li>
                <a href="/faq" className="hover:text-red-400 transition-colors">FAQ</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Contact Us</h3>
            <p className="text-sm">
              <span className="block">Bingham University</span>
              <span className="block">Email: support@bingham.edu</span>
              <span className="block">Phone: +234-123-456-7890</span>
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">
                <Linkedin className="h-5 w-5" /> {/* Corrected component */}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Bingham University. All rights reserved.
          </p>
          <div className="text-sm text-gray-500 mt-4 md:mt-0">
            <a href="/terms" className="hover:text-red-400 transition-colors mx-2">Terms</a>
            <span>|</span>
            <a href="/privacy" className="hover:text-red-400 transition-colors mx-2">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
