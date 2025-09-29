import React from 'react';
import { ArrowRight, Download, MapPin } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="mb-6">
          {/* <img
           // src="https://images.pexels.com/photos/3931603/pexels-photo-3931603.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Ahmed Khushal Khan"
            className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-blue-500 shadow-xl"
          /> */}
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-emerald-400 bg-clip-text text-transparent">
            Ahmed Khushal Khan
          </span>
        </h1>

        <h2 className="text-2xl md:text-3xl text-gray-300 mb-6 font-light">
          Senior Mobile App Developer
        </h2>

        <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
          Flutter Expert with 4+ years of experience crafting high-performance cross-platform mobile applications. 
          Specializing in Firebase, Supabase, and advanced state management solutions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-2"
          >
            View My Work
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          {/* <a
            href="/resume.pdf"
            download
            className="group border-2 border-emerald-500 text-emerald-400 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-emerald-500 hover:text-white flex items-center gap-2"
          >
            <Download size={20} className="group-hover:animate-bounce" />
            Download CV
          </a> */}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-gray-400">
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>Pakistan</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></span>
            <span>Available for Projects</span>
          </div>
          <div className="text-blue-400 font-semibold">
            20+ Projects Delivered
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;