import { motion } from "framer-motion";
import { DEVELOPER_INFO } from "../constants";
import { User, Code2, Database } from "lucide-react";

export default function About() {
  const scrollRevealVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="about"
      className="py-24 bg-slate-50 dark:bg-neutral-950/40 border-t border-b border-slate-200 dark:border-neutral-900 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={scrollRevealVariants}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start"
        >
          {/* Left Column: Heading and Highlight */}
          <div className="md:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-neutral-900 text-xs font-semibold text-slate-800 dark:text-neutral-300">
              <User className="w-3.5 h-3.5 text-emerald-500" />
              Who Am I
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              A developer focused on build quality
            </h2>

            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Specialized in modern JavaScript environments
            </p>
          </div>

          {/* Right Column: Narrative */}
          <div className="md:col-span-8 space-y-6 text-slate-600 dark:text-neutral-450 text-base md:text-lg leading-relaxed font-normal">
            <p>{DEVELOPER_INFO.longBio}</p>

            <p>
              My stack revolves around **TypeScript**, **React**, and
              **Node.js**. I am drawn to the efficiency of using JavaScript
              end-to-end: keeping schemas aligned, sharing types, and creating
              unified architectures. I am deeply interested in writing code that
              is easy to maintain, performant, and accessible.
            </p>

            {/* Core Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  <Code2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950 dark:text-white text-sm">
                    Frontend Precision
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-neutral-500 mt-1">
                    Building pixel-perfect interfaces with semantic HTML,
                    standard CSS/Tailwind, and fast client-side rendering.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  <Database className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950 dark:text-white text-sm">
                    Robust API Architecture
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-neutral-500 mt-1">
                    Creating clean Express.js endpoints, designing schema
                    validations with MongoDB, and securing endpoints.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
