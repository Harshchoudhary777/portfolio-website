import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Terminal, User, Briefcase, Code, Mail, Github, Linkedin, X } from "lucide-react";

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const commands = [
    { icon: User, label: "Go to About", action: () => scrollTo("about") },
    { icon: Briefcase, label: "View Experience", action: () => scrollTo("experience") },
    { icon: Code, label: "See Projects", action: () => scrollTo("projects") },
    { icon: Mail, label: "Contact Me", action: () => scrollTo("contact") },
    { icon: Github, label: "Open GitHub", action: () => window.open("https://github.com", "_blank") },
    { icon: Linkedin, label: "Open LinkedIn", action: () => window.open("https://linkedin.com", "_blank") },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  );

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
    setSearch("");
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        setSearch("");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Trigger hint */}
      <motion.div
        className="fixed bottom-8 left-8 z-40 hidden lg:flex items-center gap-2 px-4 py-2 bg-slate-800/50 backdrop-blur-lg border border-cyan-500/30 rounded-lg text-slate-300 text-sm"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2 }}
      >
        <Terminal className="w-4 h-4 text-cyan-400" />
        <span>Press</span>
        <kbd className="px-2 py-1 bg-slate-700 rounded text-xs border border-slate-600">Ctrl</kbd>
        <span>+</span>
        <kbd className="px-2 py-1 bg-slate-700 rounded text-xs border border-slate-600">K</kbd>
        <span>for commands</span>
      </motion.div>

      {/* Command Palette */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Palette */}
            <motion.div
              className="fixed top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl z-[71] px-4"
              initial={{ opacity: 0, scale: 0.9, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className="bg-slate-900 border-2 border-cyan-500/50 rounded-2xl shadow-2xl shadow-cyan-500/20 overflow-hidden">
                {/* Search Input */}
                <div className="flex items-center gap-3 p-4 border-b border-cyan-500/30">
                  <Search className="w-5 h-5 text-cyan-400" />
                  <input
                    type="text"
                    placeholder="Type a command or search..."
                    className="flex-1 bg-transparent text-white placeholder-slate-400 outline-none"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    autoFocus
                  />
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Commands */}
                <div className="max-h-96 overflow-y-auto p-2">
                  {filteredCommands.length > 0 ? (
                    filteredCommands.map((cmd, index) => (
                      <motion.button
                        key={index}
                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 text-left transition-colors group"
                        onClick={cmd.action}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ x: 4 }}
                      >
                        <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                          <cmd.icon className="w-4 h-4 text-cyan-400" />
                        </div>
                        <span className="text-white">{cmd.label}</span>
                      </motion.button>
                    ))
                  ) : (
                    <div className="text-center py-8 text-slate-400">
                      No commands found
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
