"use client";

import { Star, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TestimonialsSection() {
  const reviews = [
    {
      name: "Prabhat Bhagat",
      date: "1 month ago",
      text: "Best excelinstitute in Adarsh Nagar near bharola",
      rating: 5,
      avatarBg: "bg-orange-700",
      initial: "P"
    },
    {
      name: "Naresh Kashyap",
      date: "1 month ago",
      text: "Job ke best computer class institute in adarsh nagar near jahangir puri delhi",
      rating: 5,
      avatarBg: "bg-indigo-600",
      initial: "N"
    },
    {
      initial: "S",
      name: "Sandhya Gupta",
      date: "1 month ago",
      text: "Best excel,tally institute in adarsh nagar near bharola",
      rating: 5,
      avatarBg: "bg-emerald-800",
      isImage: true,
      imgUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "The Indian boy ram ...",
      date: "1 month ago",
      text: "Best computer institute in adarsh nagar near sarai",
      rating: 5,
      avatarBg: "bg-sky-600",
      initial: "T"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">What Our Customers Say</h2>
        
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between mb-10 shadow-sm">
          <div className="flex flex-col items-center md:items-start gap-2 mb-6 md:mb-0">
             <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-slate-700">Google</span>
                <span className="text-2xl font-medium text-slate-500">Reviews</span>
             </div>
             <div className="flex items-center gap-3">
                <span className="text-3xl font-black text-slate-900 leading-none">4.9</span>
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" strokeWidth={0} />)}
                </div>
                <span className="text-slate-400 font-medium">(215)</span>
             </div>
          </div>
          
          <a href="https://www.google.com/search?q=IQ+The+Smart+Class+Adarsh+Nagar" target="_blank">
             <Button className="bg-[#247df6] hover:bg-[#1b6cd9] text-white px-8 h-12 rounded-full font-bold shadow-lg shadow-blue-500/20 transition-all active:scale-95">
               Review us on Google
             </Button>
          </a>
        </div>
        
        <div className="relative group">
          <button className="absolute -left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white border border-slate-100 shadow-xl rounded-full flex items-center justify-center text-slate-400 hover:text-primary z-20 transition-all hover:scale-110 active:scale-95 invisible lg:visible">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button className="absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white border border-slate-100 shadow-xl rounded-full flex items-center justify-center text-slate-400 hover:text-primary z-20 transition-all hover:scale-110 active:scale-95 invisible lg:visible">
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {reviews.map((r, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-100 rounded-xl p-8 shadow-sm flex flex-col min-h-[320px] hover:shadow-md transition-shadow animate-slide-up" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="flex items-center gap-4 mb-6">
                   <div className="relative shrink-0">
                      {r.isImage ? (
                        <img src={r.imgUrl} alt={r.name} className="w-14 h-14 rounded-full object-cover shadow-sm ring-2 ring-white" />
                      ) : (
                        <div className={`w-14 h-14 rounded-full ${r.avatarBg} flex items-center justify-center text-white font-bold text-xl ring-2 ring-white shadow-sm`}>
                          {r.initial}
                        </div>
                      )}
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-white">
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.11c-.22-.67-.35-1.39-.35-2.11s.13-1.44.35-2.11V7.05H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.95l3.66-2.84z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                      </div>
                   </div>
                   <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <h4 className="font-bold text-slate-900 text-sm truncate">{r.name}</h4>
                        <div className="shrink-0 w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
                           <Check className="w-2.5 h-2.5 text-white" strokeWidth={4} />
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium">{r.date}</p>
                   </div>
                </div>

                <div className="flex text-amber-400 gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} />)}
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow line-clamp-4">
                  {r.text}
                </p>
                
                <button className="text-xs font-bold text-blue-500 hover:text-blue-700 transition-colors w-fit">
                  Read more
                </button>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-center gap-2 mt-12 pb-4">
             <div className="w-1.5 h-1.5 rounded-full bg-slate-900" />
             <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
             <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
             <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
          </div>
        </div>
      </div>
    </section>
  );
}
