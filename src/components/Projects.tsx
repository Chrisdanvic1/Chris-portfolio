import { motion } from "framer-motion";
import { Github, ExternalLink, CheckCircle } from "lucide-react";
import { PROJECTS } from "../constants";

// Import local copied images
import taskFlowImg from "../assets/task-flow.jpg";
import aiChatImg from "../assets/blogapp4.netlify.app_dashboard.png";
import ledgerPulseImg from "../assets/auth-app9.netlify.app_.png";

const projectImages: Record<string, string> = {
  "todo-api": taskFlowImg,
  "blog-app": aiChatImg,
  "auth-system": ledgerPulseImg,
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-slate-50 dark:bg-neutral-950/40 border-t border-b border-slate-200 dark:border-neutral-900 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-800 dark:text-neutral-300">
            Featured Projects
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Built to Solve Real Problems
          </h2>
          <p className="text-slate-500 dark:text-neutral-500 font-normal">
            A showcase of full-stack web applications, demonstrating robust
            backend APIs and clean interactive UIs.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-24">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
              >
                {/* Screenshot Column */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-neutral-900 bg-slate-100 dark:bg-neutral-900 shadow-sm hover:shadow-md transition-all duration-300">
                    <img
                      src={projectImages[project.id]}
                      alt={project.imageAlt}
                      className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Content Column */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center space-y-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-slate-650 dark:text-neutral-450 text-base leading-relaxed font-normal">
                      {project.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-2">
                    {project.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-neutral-400"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center px-2.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-900 text-xs font-semibold text-slate-800 dark:text-neutral-300 border border-slate-200/50 dark:border-neutral-800/50"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-neutral-900">
                    <a
                      href={project.liveLink}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-slate-900 text-white dark:bg-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-sm"
                    >
                      Live Demo
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={project.githubLink}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold border border-slate-200 dark:border-neutral-800 bg-white dark:bg-black text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-900 hover:border-slate-300 dark:hover:border-neutral-700 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub Repo
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
