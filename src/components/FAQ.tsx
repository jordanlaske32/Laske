import { motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Do I need a referral?",
    answer: "No, you do not need a referral to start your evaluation. We can begin your assessment and performance plan immediately."
  },
  {
    question: "Do you work with my sport?",
    answer: "Yes, we work with athletes across all sports, including baseball, golf, basketball, hockey, soccer, and more. Our programs are tailored to the specific demands of your sport."
  },
  {
    question: "How long until I return to play?",
    answer: "Every athlete and injury is different. Our goal is to get you back as safely and quickly as possible, using objective testing to confirm your readiness."
  },
  {
    question: "Is this different from traditional PT?",
    answer: "Yes. Traditional PT often stops at pain relief. We bridge the gap between rehab and high-level performance, focusing on return-to-play metrics and athlete-specific training."
  },
  {
    question: "Do you offer performance training even if I’m not injured?",
    answer: "Absolutely. We offer performance optimization for healthy athletes looking for a competitive edge, focusing on movement efficiency, speed, and power."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-zinc-950 border-y border-white/5 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#E2FF00] font-bold uppercase tracking-widest text-xs mb-4 block">
              Common Questions
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase italic mb-8">
              Frequently Asked Questions.
            </h2>
            <p className="max-w-3xl mx-auto text-zinc-400 text-lg leading-relaxed">
              Everything you need to know about starting your performance journey.
            </p>
          </motion.div>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-zinc-900/50 border border-white/10 rounded-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-zinc-900 transition-colors"
              >
                <span className="text-white font-bold uppercase tracking-wide text-sm">{faq.question}</span>
                {openIndex === index ? (
                  <Minus size={20} className="text-[#E2FF00]" />
                ) : (
                  <Plus size={20} className="text-zinc-500" />
                )}
              </button>
              
              <motion.div
                initial={false}
                animate={openIndex === index ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-6 text-zinc-400 text-sm leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
