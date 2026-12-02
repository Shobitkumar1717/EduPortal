"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Users, Trophy, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const stagger = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    whileInView: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const features = [
    {
      icon: <BookOpen className="h-6 w-6 text-blue-600" />,
      title: "World-Class Curriculum",
      description: "Comprehensive educational programs designed to foster critical thinking and creativity."
    },
    {
      icon: <Users className="h-6 w-6 text-blue-600" />,
      title: "Expert Faculty",
      description: "Learn from highly qualified educators dedicated to student success and mentorship."
    },
    {
      icon: <Trophy className="h-6 w-6 text-blue-600" />,
      title: "Holistic Development",
      description: "Focus on sports, arts, and extracurricular activities for all-round growth."
    }
  ];

  const stats = [
    { number: "25+", label: "Years of Excellence" },
    { number: "150+", label: "Expert Teachers" },
    { number: "5000+", label: "Happy Students" },
    { number: "100%", label: "Passing Rate" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-r from-[#2c1310] via-[#3a1b18] to-[#2c1310] py-20">
        
        <div className="container relative z-20 mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="max-w-2xl"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.div 
              variants={fadeInUp}
              className="inline-block px-5 py-2 rounded-full border border-yellow-500/50 text-yellow-500 text-sm font-semibold mb-8 bg-[#3d1c18]/50 backdrop-blur-sm"
            >
              🎓 Admissions Open 2026-27
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-[3.5rem] font-black text-white tracking-tight leading-[1.1] mb-8 uppercase"
            >
              One Platform For <span className="text-yellow-500">Education</span>, Innovation, and Holistic Growth.
            </motion.h1>
            
            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap gap-3 mb-10 text-xs md:text-sm text-white/80 font-medium"
            >
              <span className="border border-white/20 rounded-full px-5 py-2 hover:bg-white/5 transition-colors">World-Class Curriculum</span>
              <span className="border border-white/20 rounded-full px-5 py-2 hover:bg-white/5 transition-colors">Expert Faculty</span>
              <span className="border border-white/20 rounded-full px-5 py-2 hover:bg-white/5 transition-colors">Holistic Growth</span>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link 
                href="#" 
                className="px-8 py-3.5 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-400 hover:to-yellow-400 text-white font-bold transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)] flex items-center gap-2"
              >
                Apply for Admission <ArrowRight className="h-5 w-5" />
              </Link>
              <Link 
                href="#" 
                className="px-8 py-3.5 rounded-lg bg-[#3d1c18] border border-white/20 hover:bg-[#4d251f] text-white font-bold transition-all flex items-center gap-2"
              >
                Explore Campus ✦
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            className="relative flex justify-center items-center h-full mt-10 md:mt-0"
          >
            <div className="absolute w-[120%] h-[120%] bg-yellow-500/10 rounded-full blur-[100px] -z-10" />
            <img 
              src="/hero-graphic-3d.png" 
              alt="3D Educational Graphic" 
              className="relative z-10 w-full max-w-[550px] object-contain drop-shadow-[0_0_30px_rgba(234,179,8,0.2)] mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_75%)]"
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative z-30 -mt-10 rounded-t-[3rem]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Why Choose EduPortal?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 leading-relaxed">
              We focus on creating a balanced environment where students can excel academically while pursuing their passions.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
              >
                <div className="h-14 w-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-300">
                  {/* Clone element to change color on hover without complex state */}
                  <div className="group-hover:text-white transition-colors">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="space-y-2"
              >
                <h4 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">
                  {stat.number}
                </h4>
                <p className="text-blue-200 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News / Dynamic Preview */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Happenings at Campus</h2>
              <p className="text-lg text-slate-600">Stay updated with the latest news, events, and announcements from our school community.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link href="#" className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group">
                View All News
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="h-60 bg-slate-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <img 
                    src={`https://images.unsplash.com/photo-${1503676260728 + index}-1cbd7e344e1${index}?q=80&w=800&auto=format&fit=crop`} 
                    alt="News Thumbnail"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-blue-900">
                    Academics
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-slate-500 mb-3 font-medium">October {15 + index}, 2026</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    Annual Science Exhibition Showcases Student Innovations
                  </h3>
                  <p className="text-slate-600 line-clamp-3 mb-4">
                    Students from grades 6 to 12 presented their innovative science projects covering renewable energy, robotics, and AI.
                  </p>
                  <Link href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                    Read More <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-50/50" />
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-72 h-72 bg-purple-100 rounded-full blur-3xl opacity-50" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto bg-white p-12 md:p-16 rounded-[3rem] shadow-xl shadow-blue-900/5 border border-slate-100"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Ready to shape your child's future?
            </h2>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
              Admissions for the upcoming academic year are now open. Secure a spot for your child in our nurturing educational environment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="#" 
                className="px-8 py-4 rounded-full bg-blue-900 hover:bg-blue-800 text-white font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20"
              >
                Start Application
              </Link>
              <Link 
                href="#" 
                className="px-8 py-4 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold transition-all hover:scale-105 active:scale-95"
              >
                Contact Admissions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
