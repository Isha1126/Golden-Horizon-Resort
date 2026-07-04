import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const servicesColumn1 = ['Free Wifi', 'Easy Booking', 'Restaurant', 'Swimming Pool'];
  const servicesColumn2 = ['Beauty & Health', '60" Flatscreen TV', 'Cold Aircondition', 'Help & Support'];
  const quickLinks = ['Home', 'About', 'Rooms', 'Resto & Bar'];

  return (
    <footer className="bg-[#141414] text-gray-400 font-sans pt-20 pb-10 px-6 md:px-12 lg:px-24">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
        
        {/* Brand / About Column */}
        <div className="space-y-6">
          <div>
            <h2 className="text-white text-2xl font-bold tracking-wide">Unwind</h2>
            <p className="text-[#a6a6a6] text-xs font-semibold tracking-widest uppercase mt-1">
              Hotel Booking
            </p>
          </div>
          <p className="text-[#939393] text-sm leading-relaxed max-w-sm">
            A small river named Duden flows by their place and supplies it with the necessary regelialia.
          </p>
          {/* Social Media Icons */}
          <div className="flex space-x-2 pt-2">
            {['twitter', 'facebook', 'instagram'].map((platform) => (
              <a
                key={platform}
                href="#"
                className="w-10 h-10 bg-[#1a1a1a] hover:bg-neutral-800 text-white flex items-center justify-center rounded transition-colors duration-300"
              >
                {platform === 'twitter' && (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                )}
                {platform === 'facebook' && (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                )}
                {platform === 'instagram' && (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Services Column */}
        <div className="lg:col-span-1">
          <h3 className="text-white text-lg font-semibold tracking-wide mb-6">Services</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {/* Left Side List */}
            <ul className="space-y-3">
              {servicesColumn1.map((service) => (
                <li key={service} className="flex items-center text-sm hover:text-white transition-colors duration-200">
                  <span className="text-white font-bold mr-2 text-xs">&gt;</span>
                  <a href="#">{service}</a>
                </li>
              ))}
            </ul>
            {/* Right Side List */}
            <ul className="space-y-3">
              {servicesColumn2.map((service) => (
                <li key={service} className="flex items-center text-sm hover:text-white transition-colors duration-200">
                  <span className="text-white font-bold mr-2 text-xs">&gt;</span>
                  <a href="#">{service}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-white text-lg font-semibold tracking-wide mb-6">Quick Links</h3>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link} className="flex items-center text-sm hover:text-white transition-colors duration-200">
                <span className="text-white font-bold mr-2 text-xs">&gt;</span>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Questions Column */}
        <div>
          <h3 className="text-white text-lg font-semibold tracking-wide mb-6">Have a Questions?</h3>
          <ul className="space-y-4 text-sm">
            {/* Address */}
            <li className="flex items-start space-x-3">
              <svg className="w-4 h-4 text-gray-500 mt-1 shrink-0 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span className="text-[#939393] leading-relaxed">
                203 Fake St. Mountain View, San Francisco, California, USA
              </span>
            </li>
            {/* Phone */}
            <li className="flex items-center space-x-3">
              <svg className="w-4 h-4 text-gray-500 shrink-0 fill-current" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <a href="tel:+23923929210" className="text-[#939393] hover:text-white transition-colors">
                +2 392 3929 210
              </a>
            </li>
            {/* Email */}
            <li className="flex items-center space-x-3">
              <svg className="w-4 h-4 text-gray-500 shrink-0 fill-current" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
              <a href="mailto:info@yourdomain.com" className="text-[#939393] hover:text-white transition-colors">
                info@yourdomain.com
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright Section */}
      <div className="max-w-7xl mx-auto border-t border-neutral-800 pt-8 text-center text-sm text-neutral-500">
        <p>
          Copyright ©{currentYear} All rights reserved | This template is made with{' '}
          <span className="text-neutral-500">🖤</span> by{' '}
          <a href="#" className="text-[#c49b63] hover:underline">
            Colorlib
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;