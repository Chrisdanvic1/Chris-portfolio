import { motion } from 'framer-motion';
import { GitBranch, Flame, Code2, Info } from 'lucide-react';

export default function GithubStats() {
  // Generate mock columns of contribution grid boxes (53 weeks * 7 days)
  // To avoid rendering 371 individual elements explicitly in code, we can generate a small structured representation.
  const cols = 28; // Render 28 columns for compact mobile/desktop viewports
  const rows = 7;
  
  // Seed random-like density for the contribution graph blocks (0=empty, 1=light, 2=medium, 3=full emerald)
  const getDensity = (col: number, row: number) => {
    const val = (col * 3 + row * 2) % 7;
    if (val === 0 || val === 4) return 0;
    if (val === 1 || val === 5) return 1;
    if (val === 2) return 2;
    return 3;
  };

  const getBgClass = (density: number) => {
    switch (density) {
      case 3: return 'fill-emerald-600 dark:fill-emerald-500';
      case 2: return 'fill-emerald-400 dark:fill-emerald-700/80';
      case 1: return 'fill-emerald-250 dark:fill-emerald-900/60';
      case 0:
      default:
        return 'fill-slate-100 dark:fill-neutral-900';
    }
  };

  return (
    <section
      id="github"
      className="py-24 bg-slate-50 dark:bg-neutral-950/40 border-t border-b border-slate-200 dark:border-neutral-900 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-800 dark:text-neutral-300">
            Open Source Activity
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            GitHub Contributions
          </h2>
          <p className="text-slate-500 dark:text-neutral-500 font-normal">
            An overview of open-source contributions and development consistency.
          </p>
        </div>

        {/* Info Notification on how to replace */}
        <div className="max-w-4xl mx-auto mb-8 p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-950/30 flex items-start gap-3">
          <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-450 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-emerald-800 dark:text-emerald-400 leading-relaxed font-normal">
            <span className="font-semibold">Developer Notice:</span> The graphs below are built using pure SVG/Tailwind for responsive, dark-mode-first demo purposes. You can easily swap them for real dynamically-generated GitHub Readme Stats URLs (e.g., using GitHub Actions or vercel-readme-stats) by replacing these SVGs with standard image tags in <code className="px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/40 rounded">src/components/GithubStats.tsx</code>.
          </div>
        </div>

        {/* Stats Showcase Grid */}
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Card 1: Contribution Graph Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-xl border border-slate-200 dark:border-neutral-900 bg-white dark:bg-[#030712] shadow-sm"
          >
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-neutral-900 pb-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-emerald-500" />
                Contribution Activity
              </h3>
              <span className="text-xs text-slate-400 dark:text-neutral-500 font-medium">
                1,424 contributions in the last year
              </span>
            </div>

            {/* Scrollable Container for Mobile Viewports */}
            <div className="w-full overflow-x-auto">
              <div className="min-w-[620px] py-2">
                <svg viewBox={`0 0 ${cols * 15} ${rows * 15}`} className="w-full h-auto">
                  {Array.from({ length: cols }).map((_, colIdx) => (
                    <g key={colIdx} transform={`translate(${colIdx * 15}, 0)`}>
                      {Array.from({ length: rows }).map((_, rowIdx) => (
                        <rect
                          key={rowIdx}
                          y={rowIdx * 15}
                          width="12"
                          height="12"
                          rx="2.5"
                          className={`${getBgClass(getDensity(colIdx, rowIdx))} transition-colors duration-200`}
                        />
                      ))}
                    </g>
                  ))}
                </svg>
                
                {/* Months labels */}
                <div className="flex justify-between text-[10px] text-slate-400 dark:text-neutral-500 px-1 mt-2.5 font-medium">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                  <span>Aug</span>
                  <span>Sep</span>
                  <span>Oct</span>
                  <span>Nov</span>
                  <span>Dec</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cards 2 & 3 Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Card 2: Streak Stats Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-xl border border-slate-200 dark:border-neutral-900 bg-white dark:bg-[#030712] shadow-sm flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-6 border-b border-slate-100 dark:border-neutral-900 pb-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-emerald-500 animate-pulse" />
                  GitHub Streak
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
                  Active
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center py-2">
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">431</p>
                  <p className="text-[10px] text-slate-400 dark:text-neutral-500 font-semibold mt-1">Total Commits</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-450">17</p>
                  <p className="text-[10px] text-slate-400 dark:text-neutral-500 font-semibold mt-1">Current Streak</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono">42</p>
                  <p className="text-[10px] text-slate-400 dark:text-neutral-500 font-semibold mt-1">Longest Streak</p>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Top Languages Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-xl border border-slate-200 dark:border-neutral-900 bg-white dark:bg-[#030712] shadow-sm flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-neutral-900 pb-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-emerald-500" />
                  Top Languages
                </h3>
              </div>

              <div className="space-y-3.5 py-1">
                {/* Horizontal Bar Breakdown */}
                <div className="w-full flex h-2.5 rounded-full overflow-hidden bg-slate-100 dark:bg-neutral-900">
                  <div className="h-full bg-emerald-500" style={{ width: '48%' }} title="JavaScript: 48%" />
                  <div className="h-full bg-slate-800 dark:bg-white" style={{ width: '37%' }} title="TypeScript: 37%" />
                  <div className="h-full bg-slate-400 dark:bg-neutral-600" style={{ width: '10%' }} title="HTML/CSS: 10%" />
                  <div className="h-full bg-slate-200 dark:bg-neutral-800" style={{ width: '5%' }} title="Others: 5%" />
                </div>

                {/* Legend list */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-medium text-slate-700 dark:text-neutral-350">JavaScript</span>
                    <span className="text-slate-400 dark:text-neutral-500 text-[10px] ml-auto">48%</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-800 dark:bg-white" />
                    <span className="font-medium text-slate-700 dark:text-neutral-350">TypeScript</span>
                    <span className="text-slate-400 dark:text-neutral-500 text-[10px] ml-auto">37%</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-400 dark:bg-neutral-600" />
                    <span className="font-medium text-slate-700 dark:text-neutral-350">HTML/CSS</span>
                    <span className="text-slate-400 dark:text-neutral-500 text-[10px] ml-auto">10%</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-800" />
                    <span className="font-medium text-slate-700 dark:text-neutral-350">Others</span>
                    <span className="text-slate-400 dark:text-neutral-500 text-[10px] ml-auto">5%</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
