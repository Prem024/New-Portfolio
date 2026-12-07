import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ChevronRight, Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] dark:bg-[#070708] border-t border-[#E2E8F0] dark:border-white/[0.06] overflow-x-clip transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#059669]/10 dark:bg-white/[0.04] border border-[#059669]/20 dark:border-white/[0.08] text-xs font-mono text-[#059669] dark:text-[#10b981] mb-3">
            <span>CAREER</span>
            <span className="text-[#94A3B8] dark:text-zinc-600">/</span>
            <span>TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            Professional Journey
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#475569] dark:text-zinc-400">
            Hands-on software engineering experience building real-world enterprise backends, financial workflows, and database architectures.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-[#CBD5E1] dark:border-white/10 space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              {/* Timeline Dot with Pulse */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#F8FAFC] dark:bg-[#070708] border-2 border-[#059669] dark:border-[#10b981] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669] dark:bg-[#10b981] animate-ping" />
              </div>

              {/* Experience Card */}
              <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0c0d11] border border-[#E2E8F0] dark:border-white/[0.08] p-6 sm:p-8 hover:border-[#CBD5E1] dark:hover:border-white/20 transition-all duration-300 shadow-sm dark:shadow-none">
                {/* Header Info */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-[#E2E8F0] dark:border-white/[0.06]">
                  <div>
                    <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#059669] dark:text-[#10b981] font-semibold mb-1">
                      {exp.company}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#475569] dark:text-zinc-400 mt-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#64748B] dark:text-zinc-400" />
                        {exp.location}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-[#64748B] dark:text-zinc-400" />
                        {exp.employmentType} Employment
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs px-3 py-1.5 rounded-full bg-[#059669]/10 dark:bg-emerald-500/10 border border-[#059669]/20 dark:border-emerald-500/20 text-[#059669] dark:text-emerald-400 flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="mt-6 text-sm sm:text-base text-[#475569] dark:text-zinc-300 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Responsibilities */}
                <div className="mt-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#475569] dark:text-zinc-400 mb-3">
                    Key Responsibilities &amp; Contributions:
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-3 text-xs sm:text-sm text-[#475569] dark:text-zinc-300"
                      >
                        <ChevronRight className="w-4 h-4 text-[#059669] dark:text-[#10b981] mt-0.5 shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                <div className="mt-8 pt-6 border-t border-[#E2E8F0] dark:border-white/[0.06]">
                  <span className="text-[11px] font-mono uppercase text-[#64748B] dark:text-zinc-400 block mb-2">
                    Technologies &amp; Ecosystem
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-[#F8FAFC] dark:bg-white/[0.04] text-[#0F172A] dark:text-zinc-300 border border-[#E2E8F0] dark:border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
