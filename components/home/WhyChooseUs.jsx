'use client'

import { useState, useEffect } from "react";
import {
  MonitorCheck,
  Briefcase,
  Clock,
  Users,
  ShieldCheck,
} from "lucide-react";

const IMAGES = [
  "https://lh3.googleusercontent.com/sitesv/APaQ0SQF-2o3QTqKh-JADMbIUtyOMwd1rNwQpj03bZCRNunxBF4QxBYaWvFEvIAk7_SQ3vEt4Tps5tCK00JqmEWbd7AchpwZxP7njuCrRWD404bVt9ggiUS2BAN7nr1flPOlm3z1Fz1bk_pXRA9hVZ83VD28w0ZoVtRG-654Al-YpjXHDAlhAjqUszCWHmq2BZH0GRtMSaLYysCDnsORxCiG5xrAAIQEcmoblw=w1280",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop",
  "https://i.ytimg.com/vi/lf9t2_3hus8/sddefault.jpg?sqp=-oaymwEmCIAFEOAD8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGUgZShlMA8=&rs=AOn4CLBj4dwZniouyN4vJZqueupApPOsJw",
  "https://lh3.googleusercontent.com/sitesv/APaQ0SR5tG3A2lTR94Uqah4fege95kQqOFg3QIaOUW3cbrCime87KMJ7X-uj5e2Lw-OntIn6zkk3PXxdyBXY8LyUD4x5_bXXslK9cnFeAMgQmcQ2xLXGAYIBqSElhtJFX8OHmJ_swdTLXtQKJWyfIVu1YoqH4syvsVi8MJazMY9EtoF9IDnWJhcjoMDjnEE=w16383"
];

const FEATURES = [
  {
    title: "Smart Computer Labs",
    description: "Learn in our modern, fully equipped AC computer labs with the latest software and high-speed internet.",
    icon: MonitorCheck,
    color: {
      lightBg: "bg-blue-50/80",
      solidBg: "bg-blue-600",
      groupHoverSolidBg: "group-hover:bg-blue-600",
      text: "text-blue-600",
      groupHoverText: "group-hover:text-blue-600",
      border: "border-blue-600/20",
      ring: "ring-blue-600/20",
      shadow: "shadow-blue-600/30",
      groupHoverShadow: "group-hover:shadow-blue-600/30",
    }
  },
  {
    title: "Job-Oriented Curriculum",
    description: "Our courses are designed according to current industry needs, ensuring you acquire skills employers actively seek.",
    icon: Briefcase,
    color: {
      lightBg: "bg-emerald-50/80",
      solidBg: "bg-emerald-600",
      groupHoverSolidBg: "group-hover:bg-emerald-600",
      text: "text-emerald-600",
      groupHoverText: "group-hover:text-emerald-600",
      border: "border-emerald-600/20",
      ring: "ring-emerald-600/20",
      shadow: "shadow-emerald-600/30",
      groupHoverShadow: "group-hover:shadow-emerald-600/30",
    }
  },
  {
    title: "Flexible Batch Timings",
    description: "We offer multiple batches from morning to evening, making it easy for students and professionals to join.",
    icon: Clock,
    color: {
      lightBg: "bg-amber-50/80",
      solidBg: "bg-amber-500",
      groupHoverSolidBg: "group-hover:bg-amber-500",
      text: "text-amber-600",
      groupHoverText: "group-hover:text-amber-600",
      border: "border-amber-500/20",
      ring: "ring-amber-500/20",
      shadow: "shadow-amber-500/30",
      groupHoverShadow: "group-hover:shadow-amber-500/30",
    }
  },
  {
    title: "Industry-Expert Faculty",
    description: "Learn from experienced professionals who provide practical insights and real-world project experience.",
    icon: Users,
    color: {
      lightBg: "bg-violet-50/80",
      solidBg: "bg-violet-600",
      groupHoverSolidBg: "group-hover:bg-violet-600",
      text: "text-violet-600",
      groupHoverText: "group-hover:text-violet-600",
      border: "border-violet-600/20",
      ring: "ring-violet-600/20",
      shadow: "shadow-violet-600/30",
      groupHoverShadow: "group-hover:shadow-violet-600/30",
    }
  }
];

export default function WhyChooseUs() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 md:px-12 bg-slate-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-start mb-16 text-left">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-bold mb-6 tracking-wide uppercase shadow-sm">
            <ShieldCheck className="w-4 h-4" /> Trusted Training Since 2012
          </span>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight mb-6">
            Why Choose <span className="text-primary underline decoration-accent decoration-8 underline-offset-8 whitespace-nowrap">IQ The Smart Class?</span>
          </h3>
          <p className="text-slate-500 text-lg md:text-xl leading-relaxed font-medium max-w-3xl">
            We have been committed to providing quality education that bridges the gap between learning and earning. Our practical approach ensures you are job-ready from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          <div className="relative group lg:-mt-0">
            <div className="absolute -inset-4 bg-primary/5 rounded-[3rem] -rotate-2 group-hover:rotate-0 transition-transform duration-700 ease-out"></div>
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[600px] bg-slate-200">

              {IMAGES.map((src, idx) => (
                <img
                  key={idx}
                  alt={`Student environment ${idx + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out
                    ${currentSlide === idx ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105"}`}
                  src={src}
                />
              ))}

              {/* Slider indicators */}
              <div className="absolute top-6 right-6 z-30 flex gap-2">
                {IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? "bg-white w-6" : "bg-white/50 hover:bg-white/80"
                      }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="absolute inset-0 z-20 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none"></div>

              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-white/40 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out z-30 pointer-events-none">
                <p className="text-primary font-bold text-lg mb-2 italic">
                  "The curriculum is exactly what the industry demands."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center overflow-hidden">
                    <Users className="w-4 h-4 text-slate-400" />
                  </div>
                  <p className="text-slate-600 text-sm font-semibold">— Alumni, Class of 2023</p>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-slide-up">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">

              {FEATURES.map((feature, idx) => {
                const isActive = currentSlide === idx;
                const Icon = feature.icon;
                const { lightBg, solidBg, groupHoverSolidBg, text, groupHoverText, border, ring, shadow, groupHoverShadow } = feature.color;

                return (
                  <div
                    key={idx}
                    onMouseEnter={() => setCurrentSlide(idx)}
                    className={`group h-full p-8 bg-white border rounded-[2rem] transition-all duration-500 flex flex-col cursor-pointer
                      ${isActive
                        ? `${border} shadow-xl -translate-y-2 ring-1 ${ring}`
                        : "border-slate-100 hover:border-slate-200 hover:shadow-lg hover:-translate-y-1"
                      }
                    `}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 shadow-sm
                      ${isActive
                        ? `${solidBg} scale-110 ${shadow} shadow-lg relative`
                        : `${lightBg} ${groupHoverSolidBg} group-hover:scale-110 ${groupHoverShadow} group-hover:shadow-lg relative`
                      }
                    `}>
                      <Icon className={`w-6 h-6 relative z-10 transition-colors duration-300 ${isActive ? "text-white" : `${text} group-hover:text-white`}`} />
                    </div>
                    <div className="flex items-center mb-4">
                      <div className={`w-2 h-2 rounded-full mr-3 flex-shrink-0 transition-colors duration-300 ${isActive ? solidBg : "bg-slate-200"}`}></div>
                      <h4 className={`text-xl font-bold transition-colors leading-tight ${isActive ? text : `text-slate-900 ${groupHoverText}`}`}>
                        {feature.title}
                      </h4>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium flex-grow">
                      {feature.description}
                    </p>
                  </div>
                );
              })}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
