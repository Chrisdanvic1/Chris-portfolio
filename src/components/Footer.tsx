import { Github, Linkedin, Mail } from 'lucide-react';
import { DEVELOPER_INFO } from '../constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full bg-white dark:bg-black border-t border-slate-200 dark:border-neutral-900 py-12 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-slate-500 dark:text-neutral-500">
          Designed and Developed by{' '}
          <span className="font-semibold text-slate-900 dark:text-white">
            {DEVELOPER_INFO.name}
          </span>{' '}
          &copy; {currentYear}
        </p>

        <div className="flex items-center space-x-5">
          <a
            href={DEVELOPER_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={DEVELOPER_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${DEVELOPER_INFO.email}`}
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="Email Address"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
