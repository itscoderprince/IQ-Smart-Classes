import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden min-h-[100dvh] flex items-center pt-24 pb-12">
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[size:32px_32px]" />

      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-8 lg:gap-12">
        <div className="flex-1 space-y-6 md:space-y-8 text-center md:text-left animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold mb-2 shadow-sm backdrop-blur-sm animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            New Batches Starting Soon
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
            Smart Learning.
            <br />
            <span className="text-primary">Real Skills.</span>
            <br />
            Better Jobs.
          </h1>

          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto md:mx-0 leading-relaxed font-medium">
            Computer courses designed for employment. Join Delhi's trusted
            training institute since 2012.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
            <Link href="/courses">
              <Button
                size="lg"
                className="w-full sm:w-auto h-14 px-10 text-lg font-bold bg-primary hover:bg-primary/90 text-white rounded-full shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-105"
              >
                Explore Courses
              </Button>
            </Link>
            <a
              href="https://api.whatsapp.com/send/?phone=+919311157206"
              target="_blank"
              rel="noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-14 px-10 text-lg font-bold border-accent text-accent hover:bg-accent hover:text-white rounded-full transition-all duration-300"
              >
                Book Free Trial
              </Button>
            </a>
          </div>
        </div>

        <div className="flex-1 w-full max-w-2xl mx-auto relative hidden md:block animate-fade-in delay-300">
          <div className="relative aspect-[16/12] rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl ring-1 ring-slate-200 animate-float">
            <div className="absolute inset-0 bg-slate-100">
              <img
                src="https://lh3.googleusercontent.com/sitesv/APaQ0ST-zwnkW6kZtSboKBWt6f0we0Sr3DU-cWw2_nNic_1v2F4A5OEPCzmCCjRhBrY8c4YNQar7TFTs2v_aIOhAl33JE9loYTH72Ej4n4MAzIRDP_pOzQ-GAEf4asUoYhOZMtaA8myRCz-YHMB_IBMBLdnvW_HDH_668Quf97Fkjp1M2UMd5lR5beQgtx0=w16383"
                alt="Students learning"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>

            <div className="absolute bottom-8 left-[-0.6rem] bg-white backdrop-blur-xl border border-slate-100 p-2.5 rounded-xl shadow-2xl flex items-center gap-4 animate-slide-in-right">
              <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center text-white font-black text-2xl shadow-lg ring-4 ring-white">
                10k
              </div>
              <div>
                <p className="text-slate-900 font-black text-lg tracking-tight">
                  Students Placed
                </p>
                <p className="text-slate-500 text-sm font-bold">Since 2012</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
