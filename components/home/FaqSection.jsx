"use client";

import { useState, useEffect, useRef } from 'react';
import { ChevronDown, MessageCircle, GraduationCap, Clock, Award, Users, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * FAQ Section Component
 * Handles accordion logic with scroll-triggered auto-expansion.
 */

function FaqItem({ faq, idx, openIndex, setOpenIndex }) {
  const itemRef = useRef(null);
  
  return (
    <div 
      ref={itemRef}
      data-index={idx}
      className={`faq-item group rounded-3xl transition-[border-color,background-color,box-shadow,transform] duration-500 border-2 scroll-mt-40 ${openIndex === idx ? 'bg-white border-primary shadow-xl -translate-y-1' : 'bg-white border-transparent hover:border-slate-200'}`}
    >
      <button 
        onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
        className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <div className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-500 ${openIndex === idx ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100'}`}>
            {faq.icon}
          </div>
          <span className={`text-lg md:text-xl font-bold transition-colors ${openIndex === idx ? 'text-slate-900' : 'text-slate-700'}`}>
            {faq.question}
          </span>
        </div>
        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${openIndex === idx ? 'bg-slate-100 text-slate-900 rotate-180' : 'bg-slate-50 text-slate-400'}`}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {openIndex === idx && (
          <motion.div
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: "auto" },
              collapsed: { opacity: 0, height: 0 }
            }}
            transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-10 text-slate-500 text-base leading-relaxed font-medium md:pl-[80px]">
              <div className="w-full h-px bg-slate-100 mb-6" />
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection() {
  const faqs = [
    {
      question: "Do you provide job placement assistance?",
      answer: "Yes! We have a dedicated placement cell that helps students with resume building, interview preparation, and connecting them with our network of hiring partners in Delhi.",
      icon: <Award className="w-6 h-6" />
    },
    {
      question: "Can I join a free trial class before enrolling?",
      answer: "Absolutely. We encourage all prospective students to attend a free trial class to experience our hands-on teaching methodology and meet our expert faculty.",
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      question: "Are the certificates globally recognized?",
      answer: "Yes, IQ Smart Classes is an ISO certified institute. Our certificates are valid for government and private sector jobs across India.",
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      question: "What are the timings for the batches?",
      answer: "We offer flexible batch timings from 8:00 AM to 8:00 PM, including special weekend batches for working professionals.",
      icon: <Clock className="w-6 h-6" />
    },
    {
      question: "Is there any age limit to join the courses?",
      answer: "No, there is no age limit. We have students ranging from school-goers to retired professionals looking to upgrade their digital skills.",
      icon: <Users className="w-6 h-6" />
    }
  ];

  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef(null);
  const scrollTimeout = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index'));
            
            // Debounce the expansion to prevent "glitter" during fast scroll
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
            
            scrollTimeout.current = setTimeout(() => {
              setOpenIndex(index);
            }, 50); // Small 50ms delay stabilizes fast scrolling
          }
        });
      },
      {
        // Target a narrow band in the middle of the screen
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0
      }
    );

    const items = sectionRef.current?.querySelectorAll('.faq-item');
    items?.forEach(item => observer.observe(item));

    return () => {
      items?.forEach(item => observer.unobserve(item));
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  return (
    <section className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="sticky top-32">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-bold mb-6">
              Expert Guidance
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 mb-8 tracking-tight leading-[1.1]">
              Everything You <br />
              <span className="text-primary underline decoration-accent decoration-8 underline-offset-4 font-black">Need To Know.</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-medium max-w-lg mb-12">
              We believe in transparency. Here are the most common questions our students ask about their journey to career success.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-12">
               <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                  <p className="text-primary font-black text-3xl mb-1">12+</p>
                  <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Years Experience</p>
               </div>
               <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                  <p className="text-primary font-black text-3xl mb-1">ISO</p>
                  <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Certified Org</p>
               </div>
            </div>

            <div className="p-10 bg-slate-900 rounded-[3rem] text-white shadow-2xl shadow-slate-900/10 relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="text-3xl font-black mb-2">Still have questions?</h4>
                <p className="text-slate-400 mb-8 font-medium italic">"Our mission is to help you build a career you love."</p>
                <a href="https://api.whatsapp.com/send/?phone=+919311157206" className="inline-flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-2xl font-black hover:bg-accent hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl">
                  <MessageCircle className="w-6 h-6" /> Ask on WhatsApp
                </a>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-primary/30 transition-all"></div>
            </div>
          </div>

          <div className="space-y-4" ref={sectionRef}>
            {faqs.map((faq, idx) => (
              <FaqItem 
                key={idx} 
                faq={faq} 
                idx={idx} 
                openIndex={openIndex} 
                setOpenIndex={setOpenIndex} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
