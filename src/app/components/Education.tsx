import { motion } from "motion/react";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export function Education() {
  const education = [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Indian Institute of Technology (IIT)",
      location: "New Delhi, India",
      period: "2018 - 2022",
      grade: "CGPA: 8.7/10",
      achievements: [
        "Dean's List for Academic Excellence",
        "Best Final Year Project Award",
        "Published research paper on Machine Learning"
      ]
    },
    {
      degree: "Higher Secondary Education (12th Grade)",
      institution: "Central Board of Secondary Education",
      location: "New Delhi, India",
      period: "2016 - 2018",
      grade: "Percentage: 94.5%",
      achievements: [
        "School Topper in Computer Science",
        "Winner of National Coding Olympiad",
        "Led school's coding club"
      ]
    }
  ];

  return (
    <section id="education" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto"></div>
        </motion.div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-cyan-500 to-blue-500 p-3 rounded-lg">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                    <p className="text-xl text-cyan-400 mb-4">{edu.institution}</p>
                    
                    <div className="flex flex-wrap gap-4 mb-4 text-slate-300">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-cyan-400" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                        <span>{edu.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-cyan-400" />
                        <span className="font-semibold text-cyan-300">{edu.grade}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-white font-semibold mb-2">Key Achievements:</p>
                      <ul className="space-y-1">
                        {edu.achievements.map((achievement, i) => (
                          <li key={i} className="text-slate-300 flex items-start gap-2">
                            <span className="text-cyan-400 mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
