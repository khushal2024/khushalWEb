import React from 'react';
import { GraduationCap, Award, BookOpen, Trophy } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'B.Sc. Computer Software Engineering',
      institution: 'University of Engineering & Technology (UET), Mardan',
      period: '4-Year Engineering Degree',
      description: 'Comprehensive software engineering program focusing on programming, algorithms, software architecture, and project management.',
      icon: GraduationCap,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      degree: 'F.Sc. Pre-Engineering',
      institution: 'Islamia College, Peshawar',
      period: 'Intermediate Level',
      description: 'Foundation in mathematics, physics, and chemistry providing strong analytical and problem-solving skills.',
      icon: BookOpen,
      color: 'from-emerald-500 to-teal-600'
    },
    {
      degree: 'Matriculation (Science)',
      institution: 'New Islamia Public School & College, Charsadda',
      period: 'Secondary Level',
      description: 'Strong foundation in science and mathematics with excellent academic performance.',
      icon: Trophy,
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const certifications = [
    {
      title: 'Cybersecurity',
      provider: 'StationX',
      icon: '🔒',
      color: 'from-red-500 to-orange-500'
    },
    {
      title: 'Mobile App Development',
      provider: 'Udemy',
      icon: '📱',
      color: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Graphics Designing',
      provider: 'DigiSkills',
      icon: '🎨',
      color: 'from-pink-500 to-purple-500'
    },
    {
      title: 'UI/UX Design',
      provider: 'Independent Training',
      icon: '✨',
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-800/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Education & Certifications
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Continuous learning and professional development in technology and design
          </p>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Academic Background</h3>
          <div className="space-y-8 max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-r ${edu.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <edu.icon size={28} className="text-white" />
                  </div>
                  
                  <div className="flex-1 bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-indigo-500/50 transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                      <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                      <span className={`inline-block px-3 py-1 bg-gradient-to-r ${edu.color} text-white text-sm rounded-full font-medium mt-2 md:mt-0`}>
                        {edu.period}
                      </span>
                    </div>
                    <div className="text-indigo-400 font-semibold mb-2">{edu.institution}</div>
                    <p className="text-gray-300 text-sm">{edu.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Professional Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="group bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 text-center"
              >
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {cert.title}
                </h4>
                <p className={`text-sm bg-gradient-to-r ${cert.color} bg-clip-text text-transparent font-semibold`}>
                  {cert.provider}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Additional Skills</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'App Store Publishing', 'Play Store Publishing', 'Problem Solving', 
              'Client Communication', 'Team Collaboration', 'Project Management',
              'Code Review', 'Testing & Debugging', 'Performance Optimization'
            ].map((skill, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-600 text-gray-200 rounded-full text-sm font-medium hover:from-indigo-600 hover:to-purple-600 transition-all duration-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;