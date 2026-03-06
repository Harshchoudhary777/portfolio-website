import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      title: "Senior Software Developer Engineer",
      company: "Tech Innovators Inc.",
      location: "Bengaluru, India",
      period: "Jan 2024 - Present",
      type: "Full-time",
      responsibilities: [
        "Lead development of microservices architecture using Node.js and React",
        "Mentor junior developers and conduct code reviews",
        "Implemented CI/CD pipelines reducing deployment time by 60%",
        "Collaborated with cross-functional teams to deliver scalable solutions"
      ],
      technologies: ["React", "Node.js", "AWS", "Docker", "Kubernetes", "PostgreSQL"]
    },
    {
      title: "Software Developer Engineer",
      company: "Digital Solutions Pvt Ltd",
      location: "Mumbai, India",
      period: "Jul 2022 - Dec 2023",
      type: "Full-time",
      responsibilities: [
        "Developed full-stack web applications using MERN stack",
        "Optimized database queries improving performance by 40%",
        "Implemented RESTful APIs serving 100K+ daily requests",
        "Worked in Agile environment with 2-week sprints"
      ],
      technologies: ["MongoDB", "Express.js", "React", "Node.js", "Redis", "GraphQL"]
    },
    {
      title: "Software Development Intern",
      company: "StartUp Ventures",
      location: "New Delhi, India",
      period: "Jan 2022 - Jun 2022",
      type: "Internship",
      responsibilities: [
        "Built responsive front-end components using React and TypeScript",
        "Integrated third-party APIs for payment and authentication",
        "Participated in daily stand-ups and sprint planning",
        "Collaborated with UX team to implement pixel-perfect designs"
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase", "Git"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative ${
                  index % 2 === 0 ? "md:pr-[50%] md:pl-0" : "md:pl-[50%] md:pr-0"
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 top-8 transform -translate-x-1/2 w-4 h-4 bg-cyan-500 rounded-full border-4 border-slate-900 z-10"></div>

                <div className={`bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-sm ${
                  index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                }`}>
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-cyan-500 to-blue-500 p-3 rounded-lg flex-shrink-0">
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                        <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full">
                          {exp.type}
                        </span>
                      </div>
                      
                      <p className="text-lg text-cyan-400 mb-3">{exp.company}</p>
                      
                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-300">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-cyan-400" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-cyan-400" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                      
                      <ul className="space-y-2 mb-4">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="text-slate-300 flex items-start gap-2">
                            <span className="text-cyan-400 mt-1">•</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-slate-700/50 text-cyan-300 text-sm rounded-full border border-cyan-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
