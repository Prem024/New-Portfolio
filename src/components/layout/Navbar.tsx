import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Download, Sun, Moon } from 'lucide-react';
import { NAV_LINKS } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'work', 'skills', 'experience', 'about', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#FFFFFF]/95 dark:bg-[#070708]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-white/[0.07] py-3 sm:py-3.5 shadow-sm dark:shadow-lg'
          : 'bg-transparent py-4 sm:py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center gap-2.5 focus:outline-none shrink-0"
          aria-label="Prem Nanda Home"
        >
          <div className="w-8 h-8 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900 border border-[#E2E8F0] dark:border-white/10 flex items-center justify-center font-mono font-bold text-xs text-[#0F172A] dark:text-white group-hover:border-[#059669]/40 dark:group-hover:border-white/30 transition-colors">
            PN.
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#0F172A] dark:text-white group-hover:text-[#059669] dark:group-hover:text-zinc-200 transition-colors">
              Prem Nanda
            </span>
            <span className="text-[10px] font-mono text-[#475569] dark:text-zinc-500 uppercase tracking-widest hidden sm:block">
              MERN Stack Dev
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#F8FAFC] dark:bg-zinc-900/40 p-1.5 rounded-full border border-[#E2E8F0] dark:border-white/[0.06]">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.label}
                href={link.href}
                className={`relative px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors rounded-full ${
                  isActive
                    ? 'text-[#059669] dark:text-white font-semibold'
                    : 'text-[#475569] dark:text-zinc-400 hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-[#FFFFFF] dark:bg-white/10 rounded-full border border-[#E2E8F0] dark:border-transparent shadow-sm dark:shadow-none"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Theme Toggle, Resume CTA & Let's Talk */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg bg-[#FFFFFF] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-[#475569] dark:text-zinc-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-white/10 hover:border-[#CBD5E1] dark:hover:border-white/20 transition-all"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-[#0F172A]" />
            )}
          </button>
          <a
            href="/Prem_Nanda_Resume.pdf"
            download="Prem_Nanda_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-mono text-[#0F172A] dark:text-zinc-300 hover:text-[#059669] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-white/10 hover:border-[#059669]/40 dark:hover:border-white/20 transition-all group"
          >
            <Download className="w-3.5 h-3.5 text-[#059669] dark:text-[#10b981] group-hover:translate-y-0.5 transition-transform" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 px-4 py-1.5 rounded-lg bg-[#059669] dark:bg-white text-white dark:text-black text-xs font-semibold hover:bg-[#047857] dark:hover:bg-zinc-200 transition-colors shadow-sm"
          >
            Let&apos;s Talk
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile & Tablet Controls: Theme Toggle + Menu Button */}
        <div className="flex items-center gap-2 lg:hidden shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-[#475569] dark:text-zinc-300 hover:text-[#0F172A] dark:hover:text-white transition-colors"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-[#0F172A]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            className="p-2 rounded-lg text-[#475569] dark:text-zinc-400 hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-white/5 border border-transparent hover:border-[#E2E8F0] dark:hover:border-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 z-30 bg-[#FFFFFF] dark:bg-[#0c0d10] border-b border-[#E2E8F0] dark:border-white/10 px-4 sm:px-6 py-5 lg:hidden shadow-xl dark:shadow-2xl max-h-[calc(100vh-64px)] overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto flex flex-col space-y-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 text-sm font-mono uppercase tracking-wider rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#059669]/10 dark:bg-white/10 text-[#059669] dark:text-white font-semibold'
                        : 'text-[#475569] dark:text-zinc-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-4 mt-2 border-t border-[#E2E8F0] dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href="/Prem_Nanda_Resume.pdf"
                  download="Prem_Nanda_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-mono text-[#0F172A] dark:text-zinc-200 hover:border-[#059669]/40 transition-colors"
                >
                  <Download className="w-4 h-4 text-[#059669] dark:text-[#10b981]" />
                  Download Resume (PDF)
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#059669] dark:bg-white text-white dark:text-black text-xs font-semibold hover:bg-[#047857] dark:hover:bg-zinc-200 transition-colors"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
