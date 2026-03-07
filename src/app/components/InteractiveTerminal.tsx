import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Terminal, ChevronRight } from "lucide-react";

export function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ command: string; output: string }[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const commands: { [key: string]: string } = {
    help: `Available commands:
• about - Learn about Harsh
• skills - View technical skills
• experience - Show work experience
• projects - List featured projects
• contact - Get contact information
• education - View educational background
• clear - Clear terminal
• social - View social links`,
    about: `Harsh Choudhary - Software Developer Engineer
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Passionate developer with 3+ years of experience in building
scalable web applications. Expert in React, Node.js, and cloud
technologies. Always eager to learn and tackle new challenges!`,
    skills: `Technical Skills:
━━━━━━━━━━━━━━
Frontend:  React.js, TypeScript, Next.js, Tailwind CSS
Backend:   Node.js, Express.js, Python, GraphQL
Database:  PostgreSQL, MongoDB, Redis
DevOps:    AWS, Docker, Kubernetes, CI/CD
Tools:     Git, VS Code, Postman, Figma`,
    experience: `Work Experience:
━━━━━━━━━━━━━━━
[2024-Present] Senior SDE @ Tech Innovators Inc.
[2022-2023]    SDE @ Digital Solutions Pvt Ltd
[2022]         Intern @ StartUp Ventures`,
    projects: `Featured Projects:
━━━━━━━━━━━━━━━
1. E-Commerce Platform (React, Node.js, AWS)
2. AI Analytics Dashboard (Python, TensorFlow)
3. Blockchain Voting System (Solidity, Web3)
4. Real-Time Chat App (Socket.io, WebRTC)
5. Social Media Manager (Next.js, GraphQL)`,
    contact: `Contact Information:
━━━━━━━━━━━━━━━━━
📧 Email:    harsh.choudhary@email.com
📱 Phone:    +91 98765 43210
📍 Location: New Delhi, India
💼 LinkedIn: linkedin.com/in/harshchoudhary
🐙 GitHub:   github.com/harshchoudhary`,
    education: `Education:
━━━━━━━━━
🎓 B.Tech in Computer Science
   Indian Institute of Technology (IIT)
   2018 - 2022 | CGPA: 8.7/10

🏆 Achievements:
   • Dean's List for Academic Excellence
   • Best Final Year Project Award
   • Published ML Research Paper`,
    social: `Social Links:
━━━━━━━━━━━
🐙 GitHub:   github.com/harshchoudhary
💼 LinkedIn: linkedin.com/in/harshchoudhary  
🐦 Twitter:  twitter.com/harshchoudhary
📧 Email:    harsh.choudhary@email.com`,
  };

  useEffect(() => {
    // Show welcome message
    setHistory([
      {
        command: "",
        output: `╔═══════════════════════════════════════════╗
║   Welcome to Harsh's Interactive Terminal   ║
╚═══════════════════════════════════════════╝

Type 'help' to see available commands.
Type any command to explore my portfolio!
`,
      },
    ]);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    if (trimmedCmd === "") return;

    if (trimmedCmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output = commands[trimmedCmd] || `Command not found: '${trimmedCmd}'. Type 'help' for available commands.`;

    setHistory([...history, { command: trimmedCmd, output }]);
    setCommandHistory([...commandHistory, trimmedCmd]);
    setHistoryIndex(-1);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1;
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex);
          setInput(commandHistory[commandHistory.length - 1 - newIndex]);
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-slate-950 to-slate-950"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Terminal className="w-10 h-10 text-cyan-400" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Interactive Terminal
            </h2>
          </div>
          <div className="w-24 h-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-slate-300 text-lg">
            Explore my portfolio through a developer-friendly interface
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-slate-900 rounded-2xl border-2 border-cyan-500/30 shadow-2xl shadow-cyan-500/10 overflow-hidden"
        >
          {/* Terminal Header */}
          <div className="bg-slate-800/50 px-4 py-3 border-b border-cyan-500/20 flex items-center gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-slate-400 text-sm font-mono ml-4">
              harsh@portfolio:~$
            </span>
          </div>

          {/* Terminal Body */}
          <div
            ref={terminalRef}
            className="p-6 h-96 overflow-y-auto font-mono text-sm bg-slate-900/50 backdrop-blur-sm"
            onClick={() => inputRef.current?.focus()}
          >
            {history.map((item, index) => (
              <div key={index} className="mb-4">
                {item.command && (
                  <div className="flex items-center gap-2 text-cyan-400 mb-1">
                    <ChevronRight className="w-4 h-4" />
                    <span>{item.command}</span>
                  </div>
                )}
                <pre className="text-slate-300 whitespace-pre-wrap pl-6">
                  {item.output}
                </pre>
              </div>
            ))}

            {/* Input Line */}
            <div className="flex items-center gap-2 text-cyan-400">
              <ChevronRight className="w-4 h-4 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none text-white font-mono caret-cyan-400"
                placeholder="Type a command..."
                autoFocus
              />
            </div>
          </div>

          {/* Terminal Footer */}
          <div className="bg-slate-800/50 px-4 py-2 border-t border-cyan-500/20 flex items-center justify-between text-xs text-slate-400">
            <span>Press ↑↓ to navigate command history</span>
            <span className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Connected
            </span>
          </div>
        </motion.div>

        {/* Quick commands */}
        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {["help", "about", "skills", "projects", "contact"].map((cmd) => (
            <motion.button
              key={cmd}
              onClick={() => {
                setInput(cmd);
                inputRef.current?.focus();
              }}
              className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm border border-cyan-500/30 rounded-lg text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all font-mono text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cmd}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
