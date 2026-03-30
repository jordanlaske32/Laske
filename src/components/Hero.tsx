import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-black">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/athlete-training/1920/1080?grayscale" 
          alt="Athlete training" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block text-[#E2FF00] font-bold uppercase tracking-[0.2em] text-xs sm:text-sm mb-6 border border-[#E2FF00]/30 px-3 py-1 rounded-full bg-[#E2FF00]/5">
            Elite Performance & Rehab
          </span>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8 uppercase italic">
            Don't Just Return.<br />
            <span className="text-[#E2FF00]">Dominate.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-zinc-400 text-lg sm:text-xl mb-12 font-medium leading-relaxed">
            Science-backed physical therapy for athletes who refuse to settle for "good enough." 
            Get back to your sport faster, stronger, and more resilient than before.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="flex flex-col items-center">
              <a 
                href="#book" 
                className="group relative bg-[#E2FF00] text-black px-8 py-4 rounded-sm font-black uppercase tracking-wider flex items-center gap-2 hover:bg-[#d4f000] transition-all transform hover:scale-105"
              >
                Book Your Evaluation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest mt-2 font-bold">
                Takes less than 60 seconds
              </span>
            </div>
            
            <a 
              href="#how-it-works" 
              className="flex items-center gap-3 text-white font-bold uppercase tracking-wider hover:text-[#E2FF00] transition-colors group"
            >
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#E2FF00]/50 transition-colors">
                <Play size={16} fill="currentColor" />
              </div>
              See How It Works
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-500 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
}
