import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Mail, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg' 
        : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Khushal
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-blue-400 transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
            <div className="flex items-center space-x-4 ml-6">
              <a href="https://github.com/khushal2024" target="_blank" rel="noopener noreferrer" 
                 className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                <Github size={20} />
              </a>
              <a href="mailto:ahmedkhushalkhan@gmail.com" 
                 className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                <Mail size={20} />
              </a>
              <a href="tel:+923331122934" 
                 className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-gray-900/95 backdrop-blur-sm border-t border-gray-700">
            <div className="px-6 py-4 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block py-2 hover:text-blue-400 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-700">
                <a href="https://github.com/khushal2024" target="_blank" rel="noopener noreferrer" 
                   className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                  <Github size={20} />
                </a>
                <a href="mailto:ahmedkhushalkhan@gmail.com" 
                   className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                  <Mail size={20} />
                </a>
                <a href="tel:+923331122934" 
                   className="p-2 hover:bg-gray-700 rounded-full transition-colors">
                  <Phone size={20} />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;