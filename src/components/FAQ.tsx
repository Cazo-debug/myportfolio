"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-white/[0.05] last:border-0">
      <button
        onClick={onToggle}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-white/80 font-medium tracking-tight group-hover:text-white transition-colors">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/40 group-hover:text-[#00D6FF] transition-colors ml-4 shrink-0"
        >
          <Plus className="w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-white/50 text-sm leading-relaxed pr-8">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // first is open by default

  const faqs = [
    {
      question: "How do I start a project?",
      answer: "Fill out the contact form above with your project details. I'll review your brief and respond within 24 hours to schedule a discovery call or provide a customized quote directly."
    },
    {
      question: "Do you accept rush orders?",
      answer: "Yes, rush orders are accepted depending on my current pipeline. A rush fee typically applies to deliverables required in under 48 hours. Please indicate your timeline in the form."
    },
    {
      question: "What payment methods do you accept?",
      answer: "I accept direct bank transfers, PayPal, and major credit cards via Stripe invoices. A 50% deposit is usually required to formally begin production on standard projects."
    },
    {
      question: "How many revisions are included?",
      answer: "Most pricing tiers include 2-3 formal revision rounds to ensure precision. Unlimited revisions are available on premium retainers or Custom Web App contracts."
    },
    {
      question: "Do you work with international clients?",
      answer: "Absolutely. I collaborate with brands worldwide. We can manage feedback asynchronously or align via timezone-friendly video calls."
    }
  ];

  return (
    <div className="w-full bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 backdrop-blur-sm">
      <h3 className="text-2xl font-bold text-white/90 mb-6">Frequently Asked</h3>
      <div className="flex flex-col">
        {faqs.map((faq, idx) => (
          <FAQItem
            key={idx}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === idx}
            onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
          />
        ))}
      </div>
    </div>
  );
}
