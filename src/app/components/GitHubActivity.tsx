import { motion } from "motion/react";
import { Github, GitCommit, GitPullRequest, Star, GitBranch } from "lucide-react";
import { useState } from "react";

export function GitHubActivity() {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  // Generate mock contribution data
  const generateContributions = () => {
    const weeks = 52;
    const data = [];
    for (let week = 0; week < weeks; week++) {
      const weekData = [];
      for (let day = 0; day < 7; day++) {
        const count = Math.floor(Math.random() * 15);
        weekData.push(count);
      }
      data.push(weekData);
    }
    return data;
  };

  const contributions = generateContributions();
  const totalContributions = contributions.flat().reduce((a, b) => a + b, 0);

  const getIntensity = (count: number) => {
    if (count === 0) return "bg-slate-800/50";
    if (count < 3) return "bg-cyan-900/40";
    if (count < 6) return "bg-cyan-700/60";
    if (count < 9) return "bg-cyan-500/70";
    return "bg-cyan-400";
  };

  const stats = [
    { icon: GitCommit, label: "Total Commits", value: "2,847", color: "from-cyan-500 to-blue-500" },
    { icon: GitPullRequest, label: "Pull Requests", value: "156", color: "from-green-500 to-emerald-500" },
    { icon: Star, label: "Stars Earned", value: "1,234", color: "from-yellow-500 to-orange-500" },
    { icon: GitBranch, label: "Repositories", value: "89", color: "from-purple-500 to-pink-500" }
  ];

  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Github className="w-10 h-10 text-cyan-400" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              GitHub Activity
            </h2>
          </div>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-slate-300 text-lg">
            {totalContributions} contributions in the last year
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 rounded-xl border border-cyan-500/20 backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, borderColor: "rgba(6, 182, 212, 0.4)" }}
            >
              <div className={`inline-flex p-3 bg-gradient-to-br ${stat.color} rounded-lg mb-3`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-cyan-400 mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contribution Graph */}
        <motion.div
          className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 rounded-2xl border border-cyan-500/20 backdrop-blur-sm overflow-x-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Contribution Graph</h3>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Less</span>
              <div className="flex gap-1">
                {[0, 3, 6, 9, 12].map((count, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 rounded-sm ${getIntensity(count)}`}
                  />
                ))}
              </div>
              <span className="text-slate-400">More</span>
            </div>
          </div>

          <div className="flex gap-1 overflow-x-auto pb-4">
            {contributions.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((count, dayIndex) => {
                  const dayId = weekIndex * 7 + dayIndex;
                  return (
                    <motion.div
                      key={dayIndex}
                      className={`w-3 h-3 rounded-sm ${getIntensity(count)} border border-slate-700/50 cursor-pointer`}
                      onMouseEnter={() => setHoveredDay(dayId)}
                      onMouseLeave={() => setHoveredDay(null)}
                      whileHover={{ scale: 1.5 }}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (weekIndex * 7 + dayIndex) * 0.001 }}
                    >
                      {hoveredDay === dayId && (
                        <motion.div
                          className="absolute bg-slate-800 border border-cyan-500/50 rounded-lg px-3 py-2 text-xs text-white whitespace-nowrap -translate-y-12 -translate-x-1/2 left-1/2 z-10 shadow-lg"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {count} contributions
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-slate-800 border-r border-b border-cyan-500/50 rotate-45"></div>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Month labels */}
          <div className="flex justify-between mt-2 text-xs text-slate-400">
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, i) => (
              <span key={i}>{month}</span>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          className="mt-8 grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {[
            {
              action: "Pushed to main",
              repo: "e-commerce-platform",
              time: "2 hours ago",
              commits: 3
            },
            {
              action: "Opened pull request",
              repo: "ai-analytics-dashboard",
              time: "5 hours ago",
              commits: 1
            },
            {
              action: "Merged PR #47",
              repo: "blockchain-voting",
              time: "1 day ago",
              commits: 5
            }
          ].map((activity, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 p-6 rounded-xl border border-cyan-500/20 backdrop-blur-sm hover:border-cyan-500/40 transition-all"
              whileHover={{ scale: 1.02, y: -4 }}
            >
              <div className="flex items-start justify-between mb-3">
                <GitCommit className="w-5 h-5 text-cyan-400" />
                <span className="text-xs text-slate-400">{activity.time}</span>
              </div>
              <h4 className="text-white font-semibold mb-1">{activity.action}</h4>
              <p className="text-cyan-400 text-sm mb-2">{activity.repo}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1 bg-slate-700/50 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                  />
                </div>
                <span className="text-xs text-slate-400">{activity.commits} commits</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View on GitHub Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-800 to-slate-900 border-2 border-cyan-500/30 text-white rounded-xl font-semibold hover:border-cyan-500/60 transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6, 182, 212, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-6 h-6" />
            View Full Profile on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
