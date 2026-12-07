import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Wrench, Cloud, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number | null>(null);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Frontend Development':
        return <Code2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'Backend Development':
        return <Server className="w-4 h-4 text-[#059669] dark:text-[#10b981]" />;
      case 'Database Systems':
        return <Database className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'Development Tools & AI':
        return <Wrench className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
      case 'Deployment & DevOps':
        return <Cloud className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#475569] dark:text-zinc-400" />;
    }
  };

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] dark:bg-[#070708] border-t border-[#E2E8F0] dark:border-white/[0.06] overflow-x-clip transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#059669]/10 dark:bg-white/[0.04] border border-[#059669]/20 dark:border-white/[0.08] text-xs font-mono text-[#059669] dark:text-[#10b981] mb-3">
            <span>CAPABILITIES</span>
            <span className="text-[#94A3B8] dark:text-zinc-600">/</span>
            <span>STACK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            Technologies I Work With
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#475569] dark:text-zinc-400">
            A focused stack built around the MERN ecosystem, modern backend architecture, reliable databases, and AI-accelerated tooling.
          </p>
        </div>

        {/* Grid of Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`rounded-2xl bg-[#FFFFFF] dark:bg-[#0c0d11] border p-6 flex flex-col justify-between transition-all duration-300 shadow-sm dark:shadow-none ${
                activeCategoryIndex === idx
                  ? 'border-[#059669]/40 bg-[#F8FAFC] dark:border-white/30 dark:bg-[#121318] shadow-md'
                  : 'border-[#E2E8F0] dark:border-white/[0.08] hover:border-[#CBD5E1] dark:hover:border-white/20'
              }`}
              onMouseEnter={() => setActiveCategoryIndex(idx)}
              onMouseLeave={() => setActiveCategoryIndex(null)}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] dark:border-white/[0.06] mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/[0.08]">
                      {getCategoryIcon(cat.category)}
                    </div>
                    <h3 className="font-semibold text-[#0F172A] dark:text-white text-base">
                      {cat.category}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-[#64748B] dark:text-zinc-400">
                    0{idx + 1}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-[#475569] dark:text-zinc-400 mb-6 leading-relaxed">
                  {cat.description}
                </p>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg transition-all ${
                        skill.highlight
                          ? 'bg-[#059669]/10 dark:bg-white/[0.08] text-[#0F172A] dark:text-white border border-[#059669]/25 dark:border-white/20 font-medium'
                          : 'bg-[#F8FAFC] dark:bg-white/[0.02] text-[#475569] dark:text-zinc-400 border border-[#E2E8F0] dark:border-white/[0.05] hover:text-[#0F172A] dark:hover:text-zinc-200'
                      }`}
                    >
                      {skill.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#059669] dark:bg-[#10b981]" />
                      )}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Subtle Footer indicator */}
              <div className="mt-8 pt-4 border-t border-[#E2E8F0] dark:border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-[#64748B] dark:text-zinc-400">
                <span>{cat.skills.length} core competencies</span>
                <span className="text-[#059669] dark:text-[#10b981] font-medium">Production tested</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
