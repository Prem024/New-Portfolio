import React from 'react';
import { ArrowUp, Github, Linkedin, Lock, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface FooterProps {
  onOpenMessages?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenMessages }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2E8F0] dark:border-white/[0.08] bg-[#F8FAFC] dark:bg-[#070708] py-10 sm:py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
        {/* Identity */}
        <div className="flex flex-col items-center lg:items-start">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-sm text-[#059669] dark:text-white">PN.</span>
            <span className="text-[#0F172A] dark:text-white font-semibold text-sm">{PERSONAL_INFO.name}</span>
          </div>
          <p className="text-xs text-[#475569] dark:text-zinc-400 mt-1">
            {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
          </p>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-6 text-xs font-mono text-[#475569] dark:text-zinc-400">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F172A] dark:hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Linkedin className="w-3.5 h-3.5 text-[#059669] dark:text-current" />
            LinkedIn
          </a>
          <span className="hidden sm:inline text-[#CBD5E1] dark:text-zinc-700">|</span>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F172A] dark:hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
          <span className="hidden sm:inline text-[#CBD5E1] dark:text-zinc-700">|</span>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-[#0F172A] dark:hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </a>
          <span className="hidden sm:inline text-[#CBD5E1] dark:text-zinc-700">|</span>
          <a
            href="/messages"
            onClick={(e) => {
              if (onOpenMessages) {
                e.preventDefault();
                onOpenMessages();
              }
            }}
            className="hover:text-[#059669] dark:hover:text-[#10b981] transition-colors flex items-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5" />
            Messages
          </a>
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-mono text-[#475569] dark:text-zinc-500">
          <span>&copy; 2026 {PERSONAL_INFO.name}. All rights reserved.</span>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2 rounded-lg bg-[#FFFFFF] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-[#475569] dark:text-zinc-400 hover:text-[#059669] dark:hover:text-white hover:border-[#059669]/40 dark:hover:bg-white/10 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
