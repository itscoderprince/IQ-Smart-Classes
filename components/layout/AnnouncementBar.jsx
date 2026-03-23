"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Link from "next/link";

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const dismissed = localStorage.getItem("announcementDismissed");
    if (!dismissed) {
      setAnnouncement("🎓 Tally Prime with GST — New Batch Starting 6th March 2026");
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem("announcementDismissed", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="bg-primary text-white px-4 py-2 text-sm flex justify-between items-center z-50 relative">
      <div className="flex-1 text-center">
        {announcement} |{" "}
        <Link href="/contact?source=batch-announcement" className="underline font-medium hover:text-accent">
          Book a Free Trial Class →
        </Link>
      </div>
      <button onClick={handleDismiss} className="text-white hover:text-gray-200">
        <X size={16} />
      </button>
    </div>
  );
}
