import { motion } from "motion/react";
import { Search, ClipboardList, TrendingUp, Trophy } from "lucide-react";

const steps = [
  {
    icon: <Search className="text-[#E2FF00]" size={32} />,
    title: "Assessment",
    description: "Comprehensive biomechanical and clinical evaluation to identify the root cause of your performance limitation."
  },
  {
    icon: <ClipboardList className="text-[#E2FF00]" size={32} />,
    title: "Targeted Plan",
    description: "A customized, evidence-based program designed for your specific sport and performance goals."
  },
  {
    icon: <TrendingUp className="text-[#E2FF00]" size={32} />,
    title: "Progressive Training",
    description: "Systematic loading and high-performance training to build strength, power, and resilience."
  },
  {
    icon: <Trophy className="text-[#E2FF00]" size={32} />,
    title: "Return to Play",
    description: "Objective testing and final clearance to return to your sport with 100% confidence."
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-black overflow-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#E2FF00]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#E2FF00]/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E2FF00] font-bold uppercase tracking-widest text-xs mb-4 block">
              How It Works
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase italic mb-8">
              The Performance System.
            </h2>
            <p className="max-w-3xl mx-auto text-zinc-400 text-lg leading-relaxed">
              We follow a simple, 4-step process to get you back to sport and performing at your best.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="bg-zinc-900/50 border border-white/10 p-8 rounded-sm h-full flex flex-col items-center text-center hover:border-[#E2FF00]/30 transition-all hover:bg-zinc-900">
                <div className="mb-6 p-4 bg-black rounded-sm border border-white/5 group-hover:border-[#E2FF00]/20 transition-colors">
                  {step.icon}
                </div>
                <h3 className="text-xl font-black text-white uppercase tracking-tighter italic mb-4">
                  Step {index + 1}: {step.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {/* Connector lines for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[1px] bg-white/10 z-0" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
