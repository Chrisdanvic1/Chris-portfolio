import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../constants';
import { CheckCircle2, Cpu, Terminal, Laptop } from 'lucide-react';

export default function TechStack() {
  const scrollRevealVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  const categoryIcons = (id: string) => {
    switch (id) {
      case 'frontend':
        return <Laptop className="w-5 h-5 text-emerald-500" />;
      case 'backend':
        return <Cpu className="w-5 h-5 text-emerald-500" />;
      case 'tools':
      default:
        return <Terminal className="w-5 h-5 text-emerald-500" />;
    }
  };

  return (
    <section
      id="tech-stack"
      className="py-24 bg-white dark:bg-black transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={scrollRevealVariants}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-800 dark:text-neutral-300">
            Technology Stack
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Core Toolkit
          </h2>
          
          <p className="text-slate-500 dark:text-neutral-500 font-normal">
            A specialized stack focused on clean full-stack JavaScript architectures.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-xl border border-slate-200 dark:border-neutral-900 bg-white dark:bg-[#030712] hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col h-full"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-neutral-900">
                {categoryIcons(category.id)}
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <ul className="space-y-3.5 flex-grow">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-2.5 text-sm text-slate-650 dark:text-neutral-400 group-hover:text-slate-900 dark:group-hover:text-neutral-250 transition-colors"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500/80 dark:text-emerald-500/60 flex-shrink-0" />
                    <span className="font-medium">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
