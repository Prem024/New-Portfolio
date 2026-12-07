import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Layout, Code2, Rocket } from 'lucide-react';
import { APPROACH_STEPS } from '../../data/portfolioData';

export const Approach: React.FC = () => {
  const getStepIcon = (num: string) => {
    switch (num) {
      case '01':
        return <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case '02':
        return <Layout className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      case '03':
        return <Code2 className="w-5 h-5 text-[#059669] dark:text-[#10b981]" />;
      case '04':
        return <Rocket className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="approach"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] dark:bg-[#070708] border-t border-[#E2E8F0] dark:border-white/[0.06] overflow-x-clip transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#059669]/10 dark:bg-white/[0.04] border border-[#059669]/20 dark:border-white/[0.08] text-xs font-mono text-[#059669] dark:text-[#10b981] mb-3">
            <span>PROCESS</span>
            <span className="text-[#94A3B8] dark:text-zinc-600">/</span>
            <span>METHODOLOGY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            My Development Approach
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#475569] dark:text-zinc-400">
            A disciplined, four-stage engineering methodology turning abstract requirements into robust, high-performance software.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {APPROACH_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl bg-[#FFFFFF] dark:bg-[#0c0d11] border border-[#E2E8F0] dark:border-white/[0.08] p-6 hover:border-[#CBD5E1] dark:hover:border-white/20 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md dark:shadow-none"
            >
              <div>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] dark:border-white/[0.06] mb-6">
                  <span className="text-3xl font-black font-mono text-[#CBD5E1] dark:text-zinc-500 group-hover:text-[#059669] dark:group-hover:text-white transition-colors">
                    {step.number}
                  </span>
                  <div className="p-2 rounded-lg bg-[#F8FAFC] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.06]">
                    {getStepIcon(step.number)}
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                  {step.title}
                </h3>
                <p className="text-xs font-mono text-[#059669] dark:text-[#10b981] font-medium mt-1 mb-4">
                  {step.tagline}
                </p>

                {/* Description */}
                <p className="text-sm text-[#475569] dark:text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Deliverables / Checklist */}
              <div className="mt-8 pt-4 border-t border-[#E2E8F0] dark:border-white/[0.04] space-y-1.5">
                {step.deliverables.map((item, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-2 text-xs font-mono text-[#475569] dark:text-zinc-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#059669]/60 dark:bg-zinc-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
