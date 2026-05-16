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

          {/* ABOUT TEXT */}
          <div className="text-center mb-12">

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              I am a highly skilled and results-driven <span className="text-blue-400 font-semibold">Flutter Developer</span> 
              with over 4 years of experience building scalable cross-platform mobile applications.
              I have worked across multiple professional environments including software companies, freelancing,
              and startup founding roles.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              I started my professional journey at <span className="text-emerald-400 font-semibold">Xenova Soft</span>, 
              where I gained strong industry experience in building production-level applications.
              Later, I founded <span className="text-emerald-400 font-semibold">Logic Loomer Pvt Ltd</span>, where I led
              development, architecture, and delivery of multiple client and product-based applications.
              Currently, I am building and leading <span className="text-orange-400 font-semibold">Periformes</span>, a new
              software startup focused on modern digital products and scalable solutions.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              I have also contributed to the open-source ecosystem by publishing <span className="text-purple-400 font-semibold">3 Flutter/Dart packages</span> 
              on pub.dev, helping developers build faster and more efficiently.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Beyond tools and frameworks, I am highly adaptable and can quickly learn and work with any new technology stack.
              I am a strong problem solver with a deep understanding of system architecture, clean code principles, and scalable
              software design. I focus on breaking complex problems into clear steps and building efficient, maintainable solutions.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              My strengths include fast learning, architectural thinking, system design clarity, and delivering high-quality
              production-ready applications across mobile and backend ecosystems.
            </p>

          </div>

          {/* STATS GRID */}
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