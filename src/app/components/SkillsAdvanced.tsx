import { motion } from "motion/react";
import { Code2, Database, Cloud, Wrench, Globe, GitBranch, Zap, Shield, Cpu, Rocket } from "lucide-react";
import { useState } from "react";

export function SkillsAdvanced() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const skillCategories = [
    {
      icon: Code2,
      category: "Frontend Development",
      color: "from-cyan-500 to-blue-500",
      skills: [
        { name: "React.js", level: 95, icon: "⚛️" },
        { name: "TypeScript", level: 90, icon: "📘" },
        { name: "Next.js", level: 88, icon: "▲" },
        { name: "Tailwind CSS", level: 92, icon: "🎨" },
        { name: "HTML/CSS", level: 95, icon: "🌐" }
      ]
    },
    {
      icon: Database,
      category: "Backend Development",
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "Node.js", level: 90, icon: "🟢" },
        { name: "Express.js", level: 88, icon: "🚂" },
        { name: "Python", level: 85, icon: "🐍" },
        { name: "RESTful APIs", level: 92, icon: "🔌" },
        { name: "GraphQL", level: 80, icon: "◼️" }
      ]
    },
    {
      icon: Database,
      category: "Databases",
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "PostgreSQL", level: 88, icon: "🐘" },
        { name: "MongoDB", level: 90, icon: "🍃" },
        { name: "Redis", level: 82, icon: "🔴" },
        { name: "MySQL", level: 85, icon: "🐬" }
      ]
    },
    {
      icon: Cloud,
      category: "Cloud & DevOps",
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "AWS", level: 85, icon: "☁️" },
        { name: "Docker", level: 88, icon: "🐳" },
        { name: "Kubernetes", level: 78, icon: "⚙️" },
        { name: "CI/CD", level: 85, icon: "🔄" },
        { name: "Nginx", level: 80, icon: "🌐" }
      ]
    },
    {
      icon: Wrench,
      category: "Tools & Others",
      color: "from-yellow-500 to-amber-500",
      skills: [
        { name: "Git/GitHub", level: 95, icon: "🐙" },
        { name: "VS Code", level: 95, icon: "💻" },
        { name: "Postman", level: 90, icon: "📮" },
        { name: "Jira", level: 85, icon: "📊" },
        { name: "Figma", level: 75, icon: "🎨" }
      ]
    },
    {
      icon: Rocket,
      category: "Soft Skills",
      color: "from-blue-500 to-indigo-500",
      skills: [
        { name: "Problem Solving", level: 92, icon: "🧩" },
        { name: "Team Collaboration", level: 90, icon: "🤝" },
        { name: "Communication", level: 88, icon: "💬" },
        { name: "Agile/Scrum", level: 85, icon: "🏃" }
      ]
    }
  ];

  const achievements = [
    { icon: Zap, label: "Fast Learner", color: "text-yellow-400" },
    { icon: Shield, label: "Reliable", color: "text-blue-400" },
    { icon: Cpu, label: "Tech Savvy", color: "text-purple-400" },
    { icon: Rocket, label: "Innovative", color: "text-green-400" }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-slate-950 to-slate-950"></div>
      
      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 left-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto">
            Comprehensive technical arsenal with cutting-edge technologies
          </p>

          {/* Achievement badges */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full border border-cyan-500/20"
                whileHover={{ scale: 1.05, borderColor: "rgba(6, 182, 212, 0.4)" }}
              >
                <achievement.icon className={`w-5 h-5 ${achievement.color}`} />
                <span className="text-slate-300">{achievement.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="group"
              onMouseEnter={() => setSelectedCategory(category.category)}
              onMouseLeave={() => setSelectedCategory(null)}
            >
              <motion.div
                className={`relative h-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 rounded-2xl border transition-all duration-500 backdrop-blur-sm overflow-hidden ${
                  selectedCategory === category.category
                    ? "border-cyan-500/60 shadow-2xl shadow-cyan-500/20"
                    : "border-cyan-500/20 hover:border-cyan-500/40"
                }`}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Animated gradient overlay */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Icon with rotation effect */}
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <motion.div
                    className={`bg-gradient-to-br ${category.color} p-3 rounded-xl`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <category.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white">{category.category}</h3>
                </div>

                <div className="space-y-4 relative z-10">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{skill.icon}</span>
                          <span className="text-slate-300 font-medium">{skill.name}</span>
                        </div>
                        <motion.span
                          className={`text-transparent bg-gradient-to-r ${category.color} bg-clip-text font-bold`}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>

                      {/* Animated progress bar */}
                      <div className="relative h-2.5 bg-slate-700/50 rounded-full overflow-hidden">
                        <motion.div
                          className={`absolute inset-y-0 left-0 bg-gradient-to-r ${category.color} rounded-full`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: skillIndex * 0.1, ease: "easeOut" }}
                        >
                          {/* Shimmer effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            animate={{ x: ["-100%", "200%"] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Hover glow effect */}
                <motion.div
                  className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${category.color} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Certifications section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-8 flex items-center justify-center gap-3">
            <Shield className="w-8 h-8 text-cyan-400" />
            Certifications & Achievements
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: "AWS Certified Developer", color: "from-orange-500 to-red-500" },
              { name: "MongoDB Professional", color: "from-green-500 to-emerald-500" },
              { name: "React Advanced Certification", color: "from-cyan-500 to-blue-500" },
              { name: "Docker & Kubernetes Expert", color: "from-blue-500 to-indigo-500" }
            ].map((cert, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${cert.color} rounded-xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity`} />
                <div className={`relative px-6 py-4 bg-gradient-to-r ${cert.color} rounded-xl text-white font-semibold shadow-lg`}>
                  {cert.name}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills summary */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {[
            { label: "Technologies", value: "25+", icon: Code2 },
            { label: "Years Experience", value: "3+", icon: Zap },
            { label: "Projects Completed", value: "50+", icon: Rocket },
            { label: "Code Quality", value: "98%", icon: Shield }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 rounded-xl border border-cyan-500/20 text-center"
              whileHover={{ scale: 1.05, borderColor: "rgba(6, 182, 212, 0.4)" }}
            >
              <stat.icon className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-1">
                {stat.value}
              </div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
