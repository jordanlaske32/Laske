import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <a href="#" className="text-xl font-black tracking-tighter text-white italic">
              LASKE<span className="text-[#E2FF00]">PERFORMANCE</span>LAB
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#services" className="text-zinc-400 hover:text-[#E2FF00] transition-colors text-sm font-medium uppercase tracking-wider">Services</a>
              <a href="#process" className="text-zinc-400 hover:text-[#E2FF00] transition-colors text-sm font-medium uppercase tracking-wider">Process</a>
              <a href="#about" className="text-zinc-400 hover:text-[#E2FF00] transition-colors text-sm font-medium uppercase tracking-wider">About</a>
              <a href="#faq" className="text-zinc-400 hover:text-[#E2FF00] transition-colors text-sm font-medium uppercase tracking-wider">FAQ</a>
              <a 
                href="#book" 
                className="bg-[#E2FF00] text-black px-4 py-2 rounded-sm text-sm font-bold uppercase tracking-wider hover:bg-[#d4f000] transition-colors"
              >
                Book Now
              </a>
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-black border-b border-white/10"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a href="#services" className="block px-3 py-2 text-zinc-400 hover:text-[#E2FF00] text-base font-medium uppercase tracking-wider">Services</a>
          <a href="#process" className="block px-3 py-2 text-zinc-400 hover:text-[#E2FF00] text-base font-medium uppercase tracking-wider">Process</a>
          <a href="#about" className="block px-3 py-2 text-zinc-400 hover:text-[#E2FF00] text-base font-medium uppercase tracking-wider">About</a>
          <a href="#faq" className="block px-3 py-2 text-zinc-400 hover:text-[#E2FF00] text-base font-medium uppercase tracking-wider">FAQ</a>
          <a href="#book" className="block px-3 py-2 bg-[#E2FF00] text-black text-center font-bold uppercase tracking-wider rounded-sm">Book Now</a>
        </div>
      </motion.div>
    </nav>
  );
}
