import { motion } from 'motion/react';
import { Truck, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageToggle from './LanguageToggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const navLinks = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.about, href: '/about' },
    { name: t.nav.services, href: '/services' },
    { name: t.nav.clients, href: '/clients' },
    { name: t.nav.contact, href: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-[#ff6321] p-2 rounded-lg">
              <Truck className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-[#1a2b4b] tracking-tight">
              ZEMEN <span className="text-[#ff6321]">EXPRESS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`font-medium transition-colors ${
                  location.pathname === link.href 
                    ? 'text-[#ff6321]' 
                    : 'text-[#1a2b4b] hover:text-[#ff6321]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-4 ml-4">
              <LanguageToggle />
              <Link to="/contact" className="bg-[#1a2b4b] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#ff6321] transition-all shadow-md">
                {t.tracking.button}
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <LanguageToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#1a2b4b]">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 px-4 py-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-lg font-medium ${
                location.pathname === link.href ? 'text-[#ff6321]' : 'text-[#1a2b4b]'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setIsOpen(false)} className="bg-[#ff6321] text-white px-6 py-3 rounded-xl font-semibold text-center">
            {t.tracking.button}
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
