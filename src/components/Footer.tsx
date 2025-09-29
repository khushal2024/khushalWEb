import React from 'react';
import { Heart, Code, Github, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900/80 backdrop-blur-sm border-t border-gray-700">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
              Khushal
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Flutter Expert specializing in cross-platform mobile development with 4+ years of experience 
              delivering high-quality applications across diverse industries.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Made with</span>
              <Heart size={14} className="text-red-500" />
              <span>and</span>
              <Code size={14} className="text-blue-500" />
              <span>by Ahmed Khushal Khan</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: '#about', label: 'About Me' },
                { href: '#skills', label: 'Skills' },
                { href: '#experience', label: 'Experience' },
                { href: '#projects', label: 'Projects' },
                { href: '#education', label: 'Education' },
                { href: '#contact', label: 'Contact' }
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-blue-400 group-hover:w-4 transition-all duration-200"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Get In Touch</h3>
            <div className="space-y-3">
              <a
                href="mailto:ahmedkhushalkhan@gmail.com"
                className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors group"
              >
                <Mail size={18} className="group-hover:scale-110 transition-transform" />
                ahmedkhushalkhan@gmail.com
              </a>
              <a
                href="tel:+923331122934"
                className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition-colors group"
              >
                <Phone size={18} className="group-hover:scale-110 transition-transform" />
                +92 333 1122934
              </a>
              <a
                href="https://github.com/khushal2024"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-purple-400 transition-colors group"
              >
                <Github size={18} className="group-hover:scale-110 transition-transform" />
                github.com/khushal2024
              </a>
            </div>

            <div className="mt-6">
              <p className="text-sm text-gray-500 mb-2">Available for:</p>
              <div className="flex flex-wrap gap-2">
                {['Freelance Projects', 'Consulting', 'Full-time Opportunities'].map((item, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-800 text-gray-400 text-xs rounded-full border border-gray-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-500 text-sm">
              © {currentYear} Ahmed Khushal Khan. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                Available for new projects
              </span>
              {/* <span>Flutter • Firebase • Supabase</span> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;