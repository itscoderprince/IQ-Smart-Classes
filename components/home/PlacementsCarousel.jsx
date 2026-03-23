import Image from 'next/image';

export default function PlacementsCarousel() {
  const placements = [
    { name: "Vikash Kumar", role: "Data Entry", company: "MNC Company" },
    { name: "Riya", role: "E-commerce", company: "Just Be U" },
    { name: "Muskan", role: "Data Entry", company: "Retail" },
    { name: "Anmol", role: "Practitioner", company: "CA Firm" },
    { name: "Divya", role: "Data Entry", company: "Backend" },
    { name: "Abdulla Malik", role: "Accountant", company: "Manufacturing" },
    { name: "Vikash Kumar", role: "Data Entry", company: "MNC Company" },
    { name: "Riya", role: "E-commerce", company: "Just Be U" },
    { name: "Muskan", role: "Data Entry", company: "Retail" },
    { name: "Anmol", role: "Practitioner", company: "CA Firm" },
    { name: "Divya", role: "Data Entry", company: "Backend" },
    { name: "Abdulla Malik", role: "Accountant", company: "Manufacturing" },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Our Students Are Working Here</h2>
          <p className="text-lg text-slate-500 font-medium">Real skills resulting in real jobs. See where our talented alumni have launched their careers.</p>
        </div>
        
        <div className="relative mt-12">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

          <div className="flex w-fit animate-marquee hover:[animation-play-state:paused]">
            <div className="flex gap-8 px-4">
              {placements.map((p, idx) => (
                <div key={idx} className="w-72 bg-slate-50 p-8 rounded-[2rem] border border-slate-100 flex flex-col items-center text-center shrink-0 transition-all duration-300 hover:shadow-xl hover:bg-white group">
                  <div className="w-24 h-24 bg-slate-200 rounded-full mb-6 border-4 border-white shadow-md flex items-center justify-center text-slate-400 overflow-hidden group-hover:scale-110 transition-transform duration-500">
                    <div className="bg-slate-300 w-full h-full flex items-center justify-center font-bold text-2xl text-slate-500">
                      {p.name.charAt(0)}
                    </div>
                  </div>
                  <h4 className="font-bold text-xl text-slate-900 mb-1">{p.name}</h4>
                  <p className="text-accent font-bold text-sm tracking-wide uppercase">{p.role}</p>
                  <div className="mt-4 pt-4 border-t border-slate-200 w-full">
                    <p className="text-slate-500 text-sm font-medium">at <span className="text-slate-700 font-bold">{p.company}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
