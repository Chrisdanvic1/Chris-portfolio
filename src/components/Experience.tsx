import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../constants';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-white dark:bg-black transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-800 dark:text-neutral-300">
            Work Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Professional Timeline
          </h2>
          <p className="text-slate-500 dark:text-neutral-500 font-normal">
            My engineering experience, technical contributions, and team collaborations.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-3xl mx-auto border-l border-slate-200 dark:border-neutral-900 pl-6 sm:pl-8 ml-4 sm:ml-auto">
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative mb-12 last:mb-0"
            >
              {/* Bullet indicator */}
              <span className="absolute -left-[35px] sm:-left-[43px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300">
                <Briefcase className="w-3.5 h-3.5" />
              </span>

              {/* Experience Card */}
              <div className="p-6 rounded-xl border border-slate-200 dark:border-neutral-900 bg-white dark:bg-[#030712] hover:shadow-sm transition-all duration-300 space-y-4">
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-neutral-900 pb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col sm:items-end text-xs text-slate-555 dark:text-neutral-500 space-y-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Job Bullet Points */}
                <ul className="list-disc list-outside ml-4 text-sm text-slate-650 dark:text-neutral-400 space-y-2">
                  {exp.descriptionPoints.map((point, idx) => (
                    <li key={idx} className="leading-relaxed font-normal">
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                {exp.techUsed && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.techUsed.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-[10px] font-semibold text-emerald-800 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
