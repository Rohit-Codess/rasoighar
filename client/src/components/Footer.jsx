import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-brown-800 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold text-orange-400 mb-4">Rasoighar</h3>
            <p className="text-brown-200 mb-6 max-w-md">
              Authentic traditional sweets made with love and the finest ingredients. 
              Bringing you the taste of home, delivered fresh to your doorstep.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-brown-200 hover:text-orange-400 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.624 5.367 11.99 11.988 11.99s11.987-5.366 11.987-11.99C24.004 5.367 18.641.001 12.017.001zm5.624 18.696c-.35.604-.846 1.096-1.446 1.446-.776.453-1.64.681-2.577.681H7.582c-.937 0-1.8-.228-2.577-.681-.6-.35-1.096-.842-1.446-1.446-.453-.776-.681-1.64-.681-2.577V7.583c0-.937.228-1.8.681-2.577.35-.604.846-1.096 1.446-1.446.776-.453 1.64-.681 2.577-.681h6.036c.937 0 1.8.228 2.577.681.6.35 1.096.842 1.446 1.446.453.776.681 1.64.681 2.577v6.536c0 .937-.228 1.8-.681 2.577z"/>
                  <path d="M12.017 7.056c-2.72 0-4.931 2.211-4.931 4.931s2.211 4.931 4.931 4.931 4.931-2.211 4.931-4.931-2.211-4.931-4.931-4.931zm0 8.139c-1.769 0-3.208-1.439-3.208-3.208s1.439-3.208 3.208-3.208 3.208 1.439 3.208 3.208-1.439 3.208-3.208 3.208z"/>
                  <circle cx="17.156" cy="6.844" r="1.2"/>
                </svg>
              </a>
              <a
                href="#"
                className="text-brown-200 hover:text-orange-400 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-brown-200 hover:text-orange-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-brown-200 hover:text-orange-400 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#privacy" className="text-brown-200 hover:text-orange-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-brown-200 hover:text-orange-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-brown-200">
              <li>📧 hello@rasoighar.com</li>
              <li>📞 +91 98765 43210</li>
              <li>🕒 9 AM - 9 PM</li>
              <li>🚚 Free delivery above ₹299</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-brown-600 mt-12 pt-8 text-center">
          <p className="text-brown-200">
            © 2025 Rasoighar. All rights reserved. Made with ❤️ for sweet lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;