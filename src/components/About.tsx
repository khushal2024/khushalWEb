import React from 'react';
import { Award, Users, Clock, Globe } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Clock, label: '4+ Years', description: 'Experience' },
    { icon: Award, label: '20+', description: 'Projects Delivered' },
    { icon: Users, label: 'Global', description: 'Client Base' },
    { icon: Globe, label: 'Cross-Platform', description: 'Expertise' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              Highly skilled and results-driven <span className="text-blue-400 font-semibold">Flutter Developer</span> with 
              over 4 years of experience building cross-platform mobile applications. Proficient in Firebase, Supabase, 
              REST APIs, and advanced state management solutions including BLoC, Riverpod, GetX, and Provider.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              I have a proven track record of delivering scalable apps across diverse domains including healthcare, 
              fintech, IoT, AI, and lifestyle applications. My expertise spans from freelancing on platforms like 
              Upwork and Fiverr to working with established software companies and founding my own venture, 
              <span className="text-emerald-400 font-semibold"> Logic Loomer Pvt Ltd</span>.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              I excel at publishing applications to both App Store and Play Store, collaborating effectively with 
              clients, and ensuring top-notch performance through clean architecture and MVVM patterns.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-r from-blue-500/20 to-emerald-500/20 p-6 rounded-xl border border-gray-700 group-hover:border-blue-500/50 transition-all duration-300 group-hover:scale-105">
                  <stat.icon size={32} className="mx-auto mb-4 text-blue-400" />
                  <div className="text-2xl font-bold text-white mb-1">{stat.label}</div>
                  <div className="text-gray-400 text-sm">{stat.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;