import { motion } from "motion/react";
import { Code2, Database, Cloud, Wrench, Globe, GitBranch } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      category: "Frontend Development",
      skills: [
        { name: "React.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Next.js", level: 88 },
        { name: "Tailwind CSS", level: 92 },
        { name: "HTML/CSS", level: 95 }
      ]
    },
    {
      icon: Database,
      category: "Backend Development",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express.js", level: 88 },
        { name: "Python", level: 85 },
        { name: "RESTful APIs", level: 92 },
        { name: "GraphQL", level: 80 }
      ]
    },
    {
      icon: Database,
      category: "Databases",
      skills: [
        { name: "PostgreSQL", level: 88 },
        { name: "MongoDB", level: 90 },
        { name: "Redis", level: 82 },
        { name: "MySQL", level: 85 }
      ]
    },
    {
      icon: Cloud,
      category: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: 85 },
        { name: "Docker", level: 88 },
        { name: "Kubernetes", level: 78 },
        { name: "CI/CD", level: 85 },
        { name: "Nginx", level: 80 }
      ]
    },
    {
      icon: Wrench,
      category: "Tools & Others",
      skills: [
        { name: "Git/GitHub", level: 95 },
        { name: "VS Code", level: 95 },
        { name: "Postman", level: 90 },
        { name: "Jira", level: 85 },
        { name: "Figma", level: 75 }
      ]
    },
    {
      icon: Globe,
      category: "Soft Skills",
      skills: [
        { name: "Problem Solving", level: 92 },
        { name: "Team Collaboration", level: 90 },
        { name: "Communication", level: 88 },
        { name: "Agile/Scrum", level: 85 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-slate-950 to-slate-950"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-4"></div>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Comprehensive technical skill set backed by hands-on experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-500 p-2 rounded-lg">
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{category.category}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-cyan-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional certifications section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Certifications</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "AWS Certified Developer",
              "MongoDB Professional",
              "React Advanced Certification",
              "Docker & Kubernetes"
            ].map((cert, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-gradient-to-r from-slate-800 to-slate-900 border border-cyan-500/30 rounded-lg text-cyan-300"
              >
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
