import { Heart, Code2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-cyan-500/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Code2 className="w-6 h-6 text-cyan-400" />
            <span className="text-slate-300">
              © {new Date().getFullYear()} Harsh Choudhary. All rights reserved.
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-slate-300">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span>and lots of ☕</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
