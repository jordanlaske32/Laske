import { motion } from "motion/react";
import { CheckCircle, XCircle, ArrowRight } from "lucide-react";

const traditionalPT = [
  "Focuses on pain relief only.",
  "Generic exercises for everyone.",
  "Cleared based on time, not testing.",
  "Clinical, hospital-like environment.",
  "No understanding of sport demands."
];

const laskePerformance = [
  "Performance-based rehab.",
  "Individualized programming.",
  "Objective return-to-play metrics.",
  "Elite sports performance aesthetic.",
  "Athlete mindset and grit."
];

export default function Differentiation() {
  return (
    <section className="py-24 bg-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E2FF00] font-bold uppercase tracking-widest text-xs mb-4 block">
              The Difference
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase italic mb-8">
              Why We're Not Traditional PT.
            </h2>
            <p className="max-w-3xl mx-auto text-zinc-400 text-lg leading-relaxed">
              We're not a hospital. We're a performance lab. We don't just fix what's broken; we build what's next.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-900/50 border border-white/10 p-10 rounded-sm flex flex-col h-full"
          >
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic mb-8 flex items-center gap-3">
              <XCircle className="text-red-500" size={28} />
              Traditional PT
            </h3>
            <ul className="space-y-6 flex-grow">
              {traditionalPT.map((item, index) => (
                <li key={index} className="flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5 flex-shrink-0" />
                  <p className="text-zinc-400 font-medium">{item}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#E2FF00]/5 border border-[#E2FF00]/20 p-10 rounded-sm flex flex-col h-full relative overflow-hidden"
          >
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E2FF00]/10 blur-[100px] -z-10" />
            
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic mb-8 flex items-center gap-3">
              <CheckCircle className="text-[#E2FF00]" size={28} />
              Laske Performance Lab
            </h3>
            <ul className="space-y-6 mb-10">
              {laskePerformance.map((item, index) => (
                <li key={index} className="flex gap-4 items-start">
                  <CheckCircle className="text-[#E2FF00] mt-1 flex-shrink-0" size={20} />
                  <p className="text-zinc-400 font-medium">{item}</p>
                </li>
              ))}
            </ul>
            <a 
              href="#book" 
              className="mt-auto inline-flex items-center gap-2 text-[#E2FF00] font-black uppercase tracking-widest text-sm group"
            >
              Experience the Difference
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
