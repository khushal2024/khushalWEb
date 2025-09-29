import React from 'react';
import { Calendar, MapPin, Building, ExternalLink } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Founder & Developer',
      company: 'Logic Loomer Pvt Ltd',
      period: '2025',
      location: 'Pakistan',
      type: 'Founding',
      description: 'Founded a software company providing mobile app solutions across multiple domains.',
      achievements: [
        'Designed and deployed apps across AI, fintech, healthcare, and productivity domains',
        'Gained hands-on experience in client management and project handling',
        'Led development team and established company processes',
        'Built strategic partnerships and client relationships'
      ]
    },
    {
      title: 'Mobile Application Developer',
      company: 'Xenova Soft',
      period: '2022 – 2023',
      location: 'Pakistan',
      type: 'Full-time',
      description: 'Developed scalable Flutter applications in a collaborative team environment.',
      achievements: [
        'Developed scalable Flutter apps with Firebase and Supabase backends',
        'Collaborated with development team to improve app architecture',
        'Implemented MVVM & Clean Code practices across projects',
        'Integrated real-time features using WebSockets and push notifications'
      ]
    },
    {
      title: 'Flutter Developer',
      company: 'Freelance (Upwork & Fiverr)',
      period: '2021 – Present',
      location: 'Global',
      type: 'Freelance',
      description: 'Delivered mobile app solutions to international clients across diverse industries.',
      achievements: [
        'Delivered 20+ projects for global clients in various categories',
        'Successfully deployed apps on Google Play Store and Apple App Store',
        'Maintained client satisfaction with timely delivery and clean code',
        'Built apps for healthcare, AI, IoT, finance, and lifestyle domains'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-800/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Professional Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A journey of growth, innovation, and successful project delivery
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-500 to-blue-500"></div>

            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full border-4 border-gray-900 z-10"></div>

                {/* Content Card */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                }`}>
                  <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 shadow-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                        <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-2">
                          <Building size={16} />
                          {exp.company}
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        exp.type === 'Founding' ? 'bg-purple-500/20 text-purple-400' :
                        exp.type === 'Full-time' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-emerald-500/20 text-emerald-400'
                      }`}>
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-gray-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        {exp.location}
                      </div>
                    </div>

                    <p className="text-gray-300 mb-4">{exp.description}</p>

                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-300 text-sm">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;