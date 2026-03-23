"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Instagram, Facebook, Youtube } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navLinks = [
    { title: "Home", href: "/" },
    { title: "Courses", href: "/courses" },
    { title: "Blog", href: "/blog" },
    { title: "Students Corner", href: "/students-corner" },
    { title: "Contact Us", href: "/contact" },
  ];

  return (
    <div className="md:hidden">
      <button 
        onClick={() => setIsOpen(true)} 
        className="p-2 transition-colors hover:bg-slate-100 rounded-lg text-slate-700"
      >
        <Menu size={28} />
      </button>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div 
        className={`fixed inset-y-0 right-0 w-[80%] max-w-sm bg-white z-[101] shadow-2xl transition-transform duration-500 ease-in-out transform flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex items-center justify-between border-b border-slate-100">
          <Link href="/" onClick={() => setIsOpen(false)}>
            <Image src="/logo.png" alt="IQ The Smart Class" width={150} height={40} className="w-auto h-8 object-contain" />
          </Link>
          <button 
            onClick={() => setIsOpen(false)} 
            className="p-2 bg-slate-100 rounded-full text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-6 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link 
              key={link.title} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="group flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-700 hover:text-accent border border-transparent hover:border-slate-100"
            >
              <span className="text-xl">{link.title}</span>
              <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </Link>
          ))}
        </nav>

        <div className="p-8 border-t border-slate-100 space-y-8 bg-slate-50/50">
          <Link href="/contact?source=navbar-mobile" onClick={() => setIsOpen(false)}>
            <Button className="w-full h-14 bg-accent hover:bg-teal-600 text-white rounded-2xl text-lg font-bold shadow-lg shadow-accent/20">
              Book Free Trial
            </Button>
          </Link>
          
          <div className="flex items-center justify-center gap-6 text-slate-400">
            <Facebook className="w-7 h-7 hover:text-blue-600 transition-colors cursor-pointer" />
            <Instagram className="w-7 h-7 hover:text-pink-600 transition-colors cursor-pointer" />
            <Youtube className="w-7 h-7 hover:text-red-600 transition-colors cursor-pointer" />
          </div>
          <p className="text-center text-xs text-slate-400 font-medium tracking-wide pb-4">
            © 2026 IQ THE SMART CLASS
          </p>
        </div>
      </div>
    </div>
  );
}
