import { motion } from "motion/react";
import { AlertTriangle, CheckCircle, ArrowRight } from "lucide-react";

const problems = [
  "Pain that lingers long after your initial injury.",
  "The constant fear of re-injury when you return to play.",
  "Generic physical therapy that feels like a standard gym workout.",
  "Not feeling 'game ready' despite being cleared for activity."
];

export default function ProblemSolution() {
  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E2FF00] font-bold uppercase tracking-widest text-xs mb-4 block">
              The Problem
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase italic mb-8">
              Traditional Rehab Is Failing Athletes.
            </h2>
            <p className="max-w-3xl mx-auto text-zinc-400 text-lg leading-relaxed">
              Standard physical therapy often stops at "pain-free." But for an athlete, pain-free isn't enough. You need power, speed, and confidence to compete at your best. 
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
              <AlertTriangle className="text-red-500" size={28} />
              Common Frustrations
            </h3>
            <ul className="space-y-6 flex-grow">
              {problems.map((problem, index) => (
                <li key={index} className="flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2.5 flex-shrink-0" />
                  <p className="text-zinc-400 font-medium">{problem}</p>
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
              The Performance Solution
            </h3>
            <p className="text-zinc-300 font-medium mb-8 leading-relaxed">
              Laske Performance Lab is the bridge between rehab and high-level performance. We don't just fix what's broken; we build what's next.
            </p>
            <ul className="space-y-6 mb-10">
              <li className="flex gap-4 items-start">
                <CheckCircle className="text-[#E2FF00] mt-1 flex-shrink-0" size={20} />
                <p className="text-zinc-400 font-medium">Objective return-to-sport testing and metrics.</p>
              </li>
              <li className="flex gap-4 items-start">
                <CheckCircle className="text-[#E2FF00] mt-1 flex-shrink-0" size={20} />
                <p className="text-zinc-400 font-medium">Sport-specific loading and strength protocols.</p>
              </li>
              <li className="flex gap-4 items-start">
                <CheckCircle className="text-[#E2FF00] mt-1 flex-shrink-0" size={20} />
                <p className="text-zinc-400 font-medium">Psychological readiness and confidence building.</p>
              </li>
            </ul>
            <a 
              href="#book" 
              className="mt-auto inline-flex items-center gap-2 text-[#E2FF00] font-black uppercase tracking-widest text-sm group"
            >
              Start Your Plan
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
