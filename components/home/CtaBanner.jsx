import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-20 md:py-24 px-4 bg-slate-50">
      <div className="container mx-auto max-w-7xl">
        <div className="bg-primary rounded-[3rem] p-10 md:p-16 relative overflow-hidden shadow-2xl shadow-primary/20 group">
          <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-white opacity-10 rounded-full blur-[80px] group-hover:scale-110 transition-transform duration-700"></div>
          <div className="absolute -bottom-24 -left-24 w-[300px] h-[300px] bg-accent opacity-20 rounded-full blur-[60px] group-hover:scale-110 transition-transform duration-700 delay-100"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-center md:text-left max-w-2xl">
              <h2 className="text-3xl md:text-5xl lg:text-5xl font-black text-white mb-6 tracking-tight leading-[1.1]">
                Ready to Start Your Career Journey?
              </h2>
              <p className="text-lg md:text-xl text-blue-100 font-medium leading-relaxed">
                Join a free trial class today. No commitment required. Experience our practical teaching methodology firsthand.
              </p>
            </div>
            <div className="shrink-0 w-full md:w-auto">
              <a href="https://api.whatsapp.com/send/?phone=+919311157206" target="_blank" rel="noreferrer" className="block w-full">
                <Button size="lg" className="w-full md:w-auto h-16 px-10 bg-white hover:bg-slate-50 text-slate-900 rounded-2xl text-xl font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-lg flex items-center justify-center gap-3">
                  <MessageCircle className="w-6 h-6 text-green-500" /> Book on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
