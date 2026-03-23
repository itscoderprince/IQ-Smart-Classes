import Link from "next/link";
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-4">IQ The Smart Class</h3>
          <p className="text-sm mb-4">Smart Learning. Real Skills. Better Jobs.</p>
          <p className="text-sm text-gray-400">
            Computer courses designed for employment. Join Delhi's trusted training institute since 2012.
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-accent transition">Home</Link></li>
            <li><Link href="/courses" className="hover:text-accent transition">Courses</Link></li>
            <li><Link href="/blog" className="hover:text-accent transition">Blog</Link></li>
            <li><Link href="/students-corner" className="hover:text-accent transition">Students Corner</Link></li>
            <li><Link href="/contact" className="hover:text-accent transition">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-white mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 text-accent flex-shrink-0" />
              <span>A-37, Sarai Extension, Near Kailash Dev Hotel, Adarsh Nagar, Delhi - 110033</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-accent flex-shrink-0" />
              <span>+91 93111 57206 / +91 99531 57206</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-accent flex-shrink-0" />
              <span>iqthesmartclass@gmail.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-white mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <a href="https://facebook.com/iqthesmartclassdelhi" target="_blank" rel="noreferrer" className="hover:text-accent transition">
              <Facebook size={24} />
            </a>
            <a href="https://instagram.com/iqthesmartclass" target="_blank" rel="noreferrer" className="hover:text-accent transition">
              <Instagram size={24} />
            </a>
            <a href="https://in.linkedin.com/in/i-q-the-smart-class-01240a160" target="_blank" rel="noreferrer" className="hover:text-accent transition">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} IQ The Smart Class. All rights reserved.
      </div>
    </footer>
  );
}
