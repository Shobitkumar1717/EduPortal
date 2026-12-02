import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, Globe, MessageSquare, Image as ImageIcon, Video } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-white">
              <GraduationCap className="h-8 w-8 text-blue-500" />
              <span className="text-2xl font-bold tracking-tight">EduPortal</span>
            </Link>
            <p className="text-slate-400 mt-4 leading-relaxed">
              Empowering students to achieve their full potential through excellence in education, character building, and holistic development.
            </p>
            <div className="flex gap-4 pt-2">
              <Link href="#" className="hover:text-blue-400 transition-colors"><Globe className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-blue-400 transition-colors"><MessageSquare className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-pink-500 transition-colors"><ImageIcon className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-red-500 transition-colors"><Video className="h-5 w-5" /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Admissions</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Academics</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Programs</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Pre-Primary</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Primary</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Middle School</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Senior School</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition-colors">Extracurricular</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span>123 Education Boulevard, Knowledge City, State 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                <span>admissions@eduportal.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} EduPortal. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
