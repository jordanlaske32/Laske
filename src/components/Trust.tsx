import { motion } from "motion/react";
import { CheckCircle2, Award, User, Target } from "lucide-react";

const credibilityPoints = [
  {
    icon: <Award className="text-[#E2FF00]" size={24} />,
    title: "Clinical Reasoning",
    description: "Evidence-based approach focused on biomechanics and physiology."
  },
  {
    icon: <Target className="text-[#E2FF00]" size={24} />,
    title: "Athlete-First Care",
    description: "Individualized programming designed for your specific sport demands."
  },
  {
    icon: <User className="text-[#E2FF00]" size={24} />,
    title: "Sports Focus",
    description: "Specialized training for baseball, golf, basketball, and more."
  },
  {
    icon: <CheckCircle2 className="text-[#E2FF00]" size={24} />,
    title: "Performance Driven",
    description: "We don't just treat pain; we optimize how you move and compete."
  }
];

export default function Trust() {
  return (
    <section id="about" className="py-24 bg-zinc-950 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E2FF00] font-bold uppercase tracking-widest text-xs mb-4 block">
              Meet the Founder
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase italic mb-8">
              Jordan Laske
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              As a student physical therapist and performance specialist, I founded Laske Performance Lab to bridge the gap between traditional rehab and elite sports performance. 
            </p>
            <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
              My mission is simple: to help athletes return to sport safely and perform at a higher level than before their injury. I combine clinical reasoning with a deep understanding of the athlete's mindset to deliver results that matter on the field, court, or course.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {credibilityPoints.map((point, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">{point.icon}</div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wide text-sm mb-2">{point.title}</h4>
                    <p className="text-zinc-500 text-sm leading-snug">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://picsum.photos/seed/jordan-laske/800/1000?grayscale" 
                alt="Jordan Laske" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-[#E2FF00]/40" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-[#E2FF00]/40" />
            
            <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-md border border-white/10 p-6 rounded-sm max-w-[240px]">
              <p className="text-[#E2FF00] font-black text-3xl mb-1 italic tracking-tighter">100%</p>
              <p className="text-white font-bold uppercase tracking-wider text-xs">Athlete-Focused Care</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
