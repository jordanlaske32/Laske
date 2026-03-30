import { motion } from "motion/react";
import { Activity, ShieldAlert, Zap, Target } from "lucide-react";

const services = [
  {
    icon: <Activity className="text-[#E2FF00]" size={32} />,
    title: "Return to Sport Testing",
    who: "Athletes coming off ACL, shoulder, or lower body injuries.",
    outcome: "Objective data to confirm you're ready to compete safely.",
    description: "We use force plates, dynamometry, and movement analysis to ensure your strength and power match the demands of your sport."
  },
  {
    icon: <ShieldAlert className="text-[#E2FF00]" size={32} />,
    title: "Injury Rehabilitation",
    who: "Any athlete dealing with acute or chronic pain.",
    outcome: "Rapid recovery and reduced risk of future injury.",
    description: "Clinical reasoning meets performance training. We don't just treat the symptom; we fix the movement pattern."
  },
  {
    icon: <Zap className="text-[#E2FF00]" size={32} />,
    title: "Performance Optimization",
    who: "Healthy athletes looking for a competitive edge.",
    outcome: "Improved speed, power, and movement efficiency.",
    description: "Advanced biomechanical analysis to identify and eliminate energy leaks in your performance."
  },
  {
    icon: <Target className="text-[#E2FF00]" size={32} />,
    title: "Sport-Specific Programs",
    who: "Baseball and Golf athletes (specialized focus).",
    outcome: "Increased throwing velocity and clubhead speed.",
    description: "Programs designed specifically for the rotational demands of baseball and golf."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-950 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E2FF00] font-bold uppercase tracking-widest text-xs mb-4 block">
              Our Expertise
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase italic mb-8">
              Elite Services for Elite Athletes.
            </h2>
            <p className="max-w-3xl mx-auto text-zinc-400 text-lg leading-relaxed">
              We provide the tools, testing, and training you need to perform at your peak. No fluff, just results.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-zinc-900/50 border border-white/10 p-10 rounded-sm hover:border-[#E2FF00]/30 transition-all hover:bg-zinc-900"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="p-4 bg-black rounded-sm border border-white/5 group-hover:border-[#E2FF00]/20 transition-colors">
                  {service.icon}
                </div>
                {service.title.includes("Baseball") && (
                  <div className="flex gap-2">
                    <Activity size={20} className="text-zinc-600" />
                    <Target size={20} className="text-zinc-600" />
                  </div>
                )}
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic mb-4">
                {service.title}
              </h3>
              <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <div className="space-y-4 pt-6 border-t border-white/5">
                <div>
                  <p className="text-[#E2FF00] text-[10px] uppercase font-black tracking-widest mb-1">Who it's for</p>
                  <p className="text-zinc-300 text-sm font-bold">{service.who}</p>
                </div>
                <div>
                  <p className="text-[#E2FF00] text-[10px] uppercase font-black tracking-widest mb-1">The Outcome</p>
                  <p className="text-zinc-300 text-sm font-bold">{service.outcome}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
