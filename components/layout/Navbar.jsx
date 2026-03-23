"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import MobileMenu from './MobileMenu';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Only start hiding after some initial scroll
      if (currentScrollY > 150) {
        if (currentScrollY > lastScrollY) {
          setIsVisible(false); // Scrolling down
        } else {
          setIsVisible(true); // Scrolling up
        }
      } else {
        setIsVisible(true); // Near the top
      }
      
      setLastScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <motion.header 
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled || !isHome ? 'bg-white shadow-md py-3 border-b border-slate-200/50' : 'bg-transparent py-5'}`}
    >
      <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative overflow-hidden rounded-lg bg-white/10 p-1 backdrop-blur-sm transition-all group-hover:scale-105">
            <Image src="/logo.png" alt="IQ The Smart Class Logo" width={50} height={50} className="w-auto h-10 object-contain" />
          </div>
          <span className={`text-xl font-black tracking-tight transition-colors ${isScrolled || !isHome ? 'text-slate-900' : 'text-slate-900'}`}>
            IQ Smart Classes
          </span>
        </Link>
        
        <div className="flex items-center gap-6">
          <nav className={`hidden md:flex items-center gap-8 text-sm font-bold transition-colors ${isScrolled || !isHome ? 'text-slate-600' : 'text-slate-800'}`}>
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <div className="relative group cursor-pointer py-2">
              <Link href="/courses" className="hover:text-primary transition-colors flex items-center gap-1">
                Courses
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </Link>
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-48 bg-white text-slate-700 border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-2 transform origin-top group-hover:translate-y-0 translate-y-2">
                 <Link href="/courses" className="block px-4 py-2 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors font-semibold">All Courses</Link>
              </div>
            </div>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <Link href="/students-corner" className="hover:text-primary transition-colors">Students Corner</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
          </nav>

          <div className="hidden md:flex items-center gap-4 border-l pl-6 border-slate-200">
            <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isScrolled || !isHome ? 'text-slate-500 hover:bg-slate-100' : 'text-slate-700 hover:bg-black/5'}`}>
              <Search className="w-5 h-5" />
            </button>
            <Link href="/contact?source=navbar">
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 font-bold shadow-lg shadow-primary/20 transition-all duration-300">
                Free Trial
              </Button>
            </Link>
          </div>
          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
