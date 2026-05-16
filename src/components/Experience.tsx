import React from 'react';
import { Calendar, MapPin, Building, ExternalLink } from 'lucide-react';

const packages = [
  {
    name: 'Periformes Packages',
    description: 'All Flutter/Dart packages published under Periformes publisher',
    url: 'https://pub.dev/publishers/periformes.com/packages'
  }
];

const Experience = () => {
  const experiences = [

    {
      title: 'Open Source Package Publisher',
      company: 'Periformes (pub.dev)',
      period: '2025 – Present',
      location: 'Global',
      type: 'Open Source',
      description: 'Publishing Flutter/Dart packages under Periformes publisher on pub.dev.',
      achievements: [
        'Published reusable Flutter/Dart packages on pub.dev',
        'Improved developer productivity through open-source tools',
        'Maintained documentation and versioning',
        'Gained global developer adoption'
      ]
    },
  

    {
      title: 'Founder & Developer',
      company: 'Periformes',
      period: '2026 – Present',
      location: 'Pakistan',
      type: 'Startup',
      description: 'Building modern digital products, SaaS solutions, and client applications.',
      achievements: [
        'Built and deployed Periformes platform',
        'Developing SaaS and client-based solutions',
        'Managing full product lifecycle',
        'Growing brand and developer ecosystem'
      ]
    },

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
        'Developed Flutter apps with Firebase and Supabase',
        'Improved app architecture using Clean Code principles',
        'Implemented MVVM patterns',
        'Added real-time features with WebSockets'
      ]
    },

    {
      title: 'Flutter Developer',
      company: 'Freelance',
      period: '2021 – Present',
      location: 'Global',
      type: 'Freelance',
      description: 'Delivered mobile app solutions to international clients.',
      achievements: [
        'Completed 20+ global client projects',
        'Published apps on Play Store and App Store',
        'Maintained high client satisfaction',
        'Worked across AI, IoT, fintech, and health apps'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-800/30">
      <div className="container mx-auto px-6">

        {/* SEO STRUCTURED DATA */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Periformes",
            "url": "https://periformes.com",
            "sameAs": [
              "https://pub.dev/publishers/periformes.com/packages"
            ],
            "jobTitle": "Software Founder & Flutter Developer"
          })}
        </script>

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Professional Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto mb-6"></div>
        </div>

        {/* PACKAGES SECTION */}
        <div className="max-w-4xl mx-auto mb-20">
          <h3 className="text-2xl font-bold text-white mb-6">
            Open Source Packages
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {packages.map((pkg, i) => (
              <a
                key={i}
                href={pkg.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800/70 p-6 rounded-xl border border-gray-700 hover:border-emerald-500 transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-semibold">{pkg.name}</h4>
                  <ExternalLink size={16} className="text-gray-400" />
                </div>
                <p className="text-gray-400 text-sm">{pkg.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* EXPERIENCE TIMELINE */}
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-500 to-blue-500"></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full border-4 border-gray-900 z-10"></div>

              <div
                className={`ml-20 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                }`}
              >
                <div className="bg-gray-800/80 p-8 rounded-xl border border-gray-700 hover:border-emerald-500/50 transition">

                  <div className="flex justify-between mb-3">
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400">
                      {exp.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-emerald-400 mb-2">
                    <Building size={16} />
                    {exp.company}
                  </div>

                  <div className="flex items-center gap-4 text-gray-400 text-sm mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {exp.location}
                    </span>
                  </div>

                  <p className="text-gray-300 mb-4">{exp.description}</p>

                  <ul className="space-y-2">
                    {exp.achievements.map((a, i) => (
                      <li key={i} className="text-gray-300 text-sm flex gap-2">
                        <span className="text-emerald-400">•</span> {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* LINK TO MAIN SITE */}
        <div className="text-center mt-20">
          <a
            href="https://periformes.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300"
          >
            Visit Periformes Website <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;