"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, MonitorPlay, CalendarDays, MessageSquare, Award } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/blogs", label: "Blogs Manager", icon: FileText },
    { href: "/admin/courses", label: "Courses", icon: MonitorPlay },
    { href: "/admin/batches", label: "Batches", icon: CalendarDays },
    { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
    { href: "/admin/placements", label: "Placements", icon: Award },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-white flex flex-col h-full z-20 transition-all">
      <div className="h-16 flex items-center px-6 border-b border-slate-800 shrink-0">
        <Link href="/admin/dashboard" className="font-bold text-xl tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-sm font-black">
            IQ
          </div>
          Admin Panel
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-1 px-3">
        {links.map((link) => {
          const isActive = pathname.startsWith(link.href) && (link.href !== "/admin" || pathname === "/admin");
          const Icon = link.icon;
          
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${
                isActive 
                  ? "bg-primary text-white" 
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Icon size={18} className={isActive ? "text-white" : "text-slate-400"} />
              {link.label}
            </Link>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-slate-800">
        <div className="text-xs text-slate-500 text-center">
          &copy; {new Date().getFullYear()} IQ Smart Class
        </div>
      </div>
    </aside>
  );
}
