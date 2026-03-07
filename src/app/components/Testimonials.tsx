import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO at TechVision Inc.",
      company: "TechVision Inc.",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      content: "Harsh is an exceptional developer who consistently delivers high-quality code. His ability to understand complex requirements and translate them into elegant solutions is remarkable. Working with him has been an absolute pleasure!",
      rating: 5,
      project: "E-Commerce Platform"
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      company: "StartUp Ventures",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      content: "I've worked with many developers, but Harsh stands out for his technical expertise and communication skills. He takes ownership of projects and always goes the extra mile to ensure success. Highly recommended!",
      rating: 5,
      project: "Analytics Dashboard"
    },
    {
      name: "Emily Rodriguez",
      role: "Lead Developer",
      company: "Digital Solutions",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      content: "Harsh's contributions to our team have been invaluable. His deep understanding of modern web technologies and best practices helped us build a scalable, maintainable codebase. A true professional!",
      rating: 5,
      project: "Real-Time Chat App"
    },
    {
      name: "David Kim",
      role: "CEO",
      company: "Innovation Labs",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      content: "Hiring Harsh was one of the best decisions we made. He delivered our MVP ahead of schedule and the quality exceeded our expectations. His problem-solving skills are top-notch!",
      rating: 5,
      project: "Blockchain Platform"
    }
  ];

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 opacity-50"></div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 right-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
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
            Client Testimonials
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto">
            What clients and colleagues say about working with me
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Testimonial Cards */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100, rotateY: 90 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -100, rotateY: -90 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 md:p-12 rounded-2xl border border-cyan-500/30 backdrop-blur-sm">
                  {/* Quote icon */}
                  <motion.div
                    className="absolute -top-6 left-8 bg-gradient-to-r from-cyan-500 to-blue-500 p-4 rounded-full shadow-lg"
                    whileHover={{ rotate: 180, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Quote className="w-8 h-8 text-white" />
                  </motion.div>

                  <div className="mt-8">
                    {/* Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 italic">
                      "{testimonials[currentIndex].content}"
                    </p>

                    {/* Author info */}
                    <div className="flex items-center gap-4">
                      <motion.div
                        className="relative"
                        whileHover={{ scale: 1.1 }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-md opacity-50"></div>
                        <img
                          src={testimonials[currentIndex].image}
                          alt={testimonials[currentIndex].name}
                          className="relative w-16 h-16 rounded-full border-2 border-cyan-500/50"
                        />
                      </motion.div>
                      <div>
                        <h4 className="text-white font-bold text-lg">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-cyan-400">
                          {testimonials[currentIndex].role}
                        </p>
                        <p className="text-slate-400 text-sm">
                          {testimonials[currentIndex].company}
                        </p>
                      </div>
                      <div className="ml-auto">
                        <span className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm">
                          {testimonials[currentIndex].project}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <motion.button
                onClick={prev}
                className="p-4 bg-slate-800/50 backdrop-blur-sm rounded-full border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-8 bg-gradient-to-r from-cyan-500 to-blue-500"
                        : "w-2 bg-slate-600 hover:bg-slate-500"
                    }`}
                    whileHover={{ scale: 1.2 }}
                  />
                ))}
              </div>

              <motion.button
                onClick={next}
                className="p-4 bg-slate-800/50 backdrop-blur-sm rounded-full border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {[
              { value: "100%", label: "Client Satisfaction" },
              { value: "50+", label: "Happy Clients" },
              { value: "4.9/5", label: "Average Rating" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 p-6 rounded-xl border border-cyan-500/20 text-center backdrop-blur-sm"
                whileHover={{ scale: 1.05, borderColor: "rgba(6, 182, 212, 0.4)" }}
              >
                <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
