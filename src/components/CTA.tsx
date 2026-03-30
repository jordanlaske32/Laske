import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="book" className="py-24 bg-black overflow-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#E2FF00]/10 blur-[150px] rounded-full opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-zinc-900/50 border border-white/10 p-12 sm:p-20 rounded-sm text-center relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E2FF00]/10 blur-[100px] -z-10" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E2FF00] font-bold uppercase tracking-widest text-xs mb-4 block">
              Start Your Journey
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase italic mb-8">
              Stop Guessing.<br />
              <span className="text-[#E2FF00]">Start Training.</span>
            </h2>
            <p className="max-w-2xl mx-auto text-zinc-400 text-lg sm:text-xl mb-12 font-medium leading-relaxed">
              Every day you wait is another day you're not on the field. Get a plan that works and return to sport with confidence.
            </p>

            <div className="flex flex-col items-center">
              <a 
                href="#" 
                className="group relative bg-[#E2FF00] text-black px-10 py-5 rounded-sm font-black uppercase tracking-wider flex items-center gap-2 hover:bg-[#d4f000] transition-all transform hover:scale-105"
              >
                Book Your Evaluation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest mt-4 font-bold">
                Takes less than 60 seconds
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
