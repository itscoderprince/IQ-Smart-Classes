"use client";

import React, { useEffect, useState, useRef } from "react";
import { Users, GraduationCap, Building, Trophy } from "lucide-react";

const AnimatedCounter = ({ end, suffix = "", duration = 1500 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
          setCount(0);
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

export default function StatsBar() {
  const [sectionInView, setSectionInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setSectionInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      value: 12,
      suffix: "+",
      label: "Years of Experience",
      icon: <Trophy className="w-7 h-7" />,
      colorClass: "text-amber-500",
      bgClass: "bg-amber-50",
      hoverBgClass: "group-hover/item:bg-amber-500",
      hoverTextClass: "group-hover/item:text-amber-500",
    },
    {
      value: 10,
      suffix: "k+",
      label: "Students Trained",
      icon: <Users className="w-7 h-7" />,
      colorClass: "text-blue-500",
      bgClass: "bg-blue-50",
      hoverBgClass: "group-hover/item:bg-blue-500",
      hoverTextClass: "group-hover/item:text-blue-500",
    },
    {
      value: 15,
      suffix: "+",
      label: "Job-Ready Courses",
      icon: <GraduationCap className="w-7 h-7" />,
      colorClass: "text-emerald-500",
      bgClass: "bg-emerald-50",
      hoverBgClass: "group-hover/item:bg-emerald-500",
      hoverTextClass: "group-hover/item:text-emerald-500",
    },
    {
      value: 2,
      suffix: "",
      label: "Branches in Delhi",
      icon: <Building className="w-7 h-7" />,
      colorClass: "text-violet-500",
      bgClass: "bg-violet-50",
      hoverBgClass: "group-hover/item:bg-violet-500",
      hoverTextClass: "group-hover/item:text-violet-500",
    },
  ];

  return (
    <section 
      ref={sectionRef}
      className={`relative z-20 -mt-12 px-4 transition-all duration-1000 transform ${sectionInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
    >
      <div className="container mx-auto max-w-7xl">
        <div className="bg-white rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.08)] border border-slate-100 p-10 lg:p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors duration-500"></div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center group/item"
              >
                <div className={`p-4 ${stat.bgClass} rounded-2xl mb-5 transition-all duration-300 group-hover/item:scale-110 ${stat.hoverBgClass} group-hover/item:text-white shadow-sm`}>
                  {React.cloneElement(stat.icon, {
                    className: `w-7 h-7 ${stat.colorClass} transition-colors duration-300 group-hover/item:text-white`
                  })}
                </div>

                <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-2 tracking-tight flex items-center justify-center min-w-[3ch]">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </h3>

                <span className={`text-sm md:text-base text-slate-500 font-bold uppercase tracking-wider ${stat.hoverTextClass} transition-colors`}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
