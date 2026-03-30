import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "Laske Performance Lab changed the way I think about rehab. I'm back on the field stronger and more confident than ever.",
    author: "Competitive Baseball Athlete",
    outcome: "Increased Throwing Velocity"
  },
  {
    quote: "Jordan's approach is elite. He understands the demands of golf and helped me return to the course pain-free and with more speed.",
    author: "Recreational Golfer",
    outcome: "Increased Clubhead Speed"
  },
  {
    quote: "The return-to-sport testing gave me the confidence I needed to play again. I knew I was ready because the data proved it.",
    author: "College Soccer Player",
    outcome: "Successful Return to Play"
  },
  {
    quote: "No more generic PT. This is performance-driven rehab that actually works for athletes.",
    author: "High School Basketball Player",
    outcome: "Pain-Free Performance"
  }
];

export default function SocialProof() {
  return (
    <section className="py-24 bg-zinc-950 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E2FF00] font-bold uppercase tracking-widest text-xs mb-4 block">
              Testimonials
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase italic mb-8">
              What Athletes Are Saying.
            </h2>
            <p className="max-w-3xl mx-auto text-zinc-400 text-lg leading-relaxed">
              Don't just take our word for it. Hear from the athletes who have returned to sport and dominated.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-zinc-900/50 border border-white/10 p-10 rounded-sm hover:border-[#E2FF00]/30 transition-all hover:bg-zinc-900 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-[#E2FF00] fill-[#E2FF00]" />
                ))}
              </div>
              <div className="mb-8 flex-grow">
                <Quote className="text-zinc-700 mb-4" size={32} />
                <p className="text-white text-lg font-medium leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </div>
              <div className="pt-6 border-t border-white/5">
                <p className="text-zinc-300 font-bold uppercase tracking-wider text-sm mb-1">{testimonial.author}</p>
                <p className="text-[#E2FF00] text-[10px] uppercase font-black tracking-widest">{testimonial.outcome}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
