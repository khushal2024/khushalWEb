// import React from 'react';
// import { ExternalLink, Github, Smartphone, Heart, Bot, Shield, Palette, Book } from 'lucide-react';

// const Projects = () => {
//   const featuredProjects = [
//     {
//       icon: Smartphone,
//       title: 'RentWee App',
//       description: 'Comprehensive property rental platform with advanced search, booking system, and real-time communication.',
//       technologies: ['Flutter', 'Supabase', 'Real-time Chat', 'Payment Integration'],
//       color: 'from-blue-500 to-purple-600',
//       image: 'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg?auto=compress&cs=tinysrgb&w=800'
//     },
//     {
//       icon: Heart,
//       title: 'Health Care App',
//       description: 'Blood donation and healthcare platform connecting donors with recipients and medical facilities.',
//       technologies: ['Flutter', 'Firebase', 'Google Maps', 'Push Notifications'],
//       color: 'from-red-500 to-pink-600',
//       image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800'
//     },
//     {
//       icon: Bot,
//       title: 'AI Chatbot & Translator',
//       description: 'NLP-based applications with AI integration for intelligent conversations and multi-language translation.',
//       technologies: ['Flutter', 'AI APIs', 'NLP', 'Multi-language Support'],
//       color: 'from-emerald-500 to-teal-600',
//       image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800'
//     },
//     {
//       icon: Shield,
//       title: 'Vault App',
//       description: 'Secure mobile lock application with biometric authentication and encrypted data storage.',
//       technologies: ['Flutter', 'Biometric Auth', 'Encryption', 'Secure Storage'],
//       color: 'from-indigo-500 to-blue-600',
//       image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800'
//     },
//     {
//       icon: Palette,
//       title: 'Beauty Connect App',
//       description: 'Salon booking and beauty services platform with appointment scheduling and service management.',
//       technologies: ['Flutter', 'Firebase', 'Booking System', 'Payment Gateway'],
//       color: 'from-pink-500 to-purple-600',
//       image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800'
//     },
//     {
//       icon: Book,
//       title: 'Quran & Islamic Apps',
//       description: 'Spiritual applications with multi-language support, audio recitations, and Islamic content.',
//       technologies: ['Flutter', 'Audio Streaming', 'Localization', 'Offline Support'],
//       color: 'from-green-500 to-emerald-600',
//       image: 'https://images.pexels.com/photos/8111357/pexels-photo-8111357.jpeg?auto=compress&cs=tinysrgb&w=800'
//     }
//   ];

//   const otherProjects = [
//     'IoT Sensor Data Visualization',
//     'VPN Application',
//     'Weather Forecast App',
//     'BMI Calculator',
//     'Medical Alert System',
//     'Alarm & Reminder App',
//     'Inspirational Quotes App',
//     'Animated Navbar Package (pub.dev)'
//   ];

//   return (
//     <section id="projects" className="py-20">
//       <div className="container mx-auto px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4">
//             <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
//               Featured Projects
//             </span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-pink-500 mx-auto mb-6"></div>
//           <p className="text-xl text-gray-400 max-w-3xl mx-auto">
//             A showcase of innovative mobile applications across diverse industries and use cases
//           </p>
//         </div>

//         {/* Featured Projects Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
//           {featuredProjects.map((project, index) => (
//             <div 
//               key={index} 
//               className="group relative bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
//             >
//               {/* Project Image */}
//               <div className="relative h-48 overflow-hidden">
//                 <img 
//                   src={project.image} 
//                   alt={project.title}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
//                 />
//                 <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-60 group-hover:opacity-40 transition-opacity`}></div>
//                 <div className="absolute top-4 left-4">
//                   <div className={`w-12 h-12 bg-gradient-to-r ${project.color} rounded-lg flex items-center justify-center`}>
//                     <project.icon size={24} className="text-white" />
//                   </div>
//                 </div>
//               </div>

//               {/* Project Content */}
//               <div className="p-6">
//                 <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">
//                   {project.title}
//                 </h3>
//                 <p className="text-gray-300 mb-4 text-sm leading-relaxed">
//                   {project.description}
//                 </p>

//                 {/* Technologies */}
//                 <div className="flex flex-wrap gap-2 mb-4">
//                   {project.technologies.map((tech, techIndex) => (
//                     <span 
//                       key={techIndex}
//                       className="px-3 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full border border-gray-600"
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="flex gap-3">
//                   {/* <button className={`flex-1 bg-gradient-to-r ${project.color} text-white py-2 px-4 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2`}>
//                     <ExternalLink size={14} />
//                     View Details
//                   </button> */}
//                   {/* <button className="p-2 border border-gray-600 text-gray-400 rounded-lg hover:border-gray-500 hover:text-white transition-colors">
//                     <Github size={16} />
//                   </button> */}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Other Projects */}
//         <div className="text-center">
//           <h3 className="text-2xl font-bold mb-8 text-white">Other Notable Projects</h3>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             {otherProjects.map((project, index) => (
//               <div 
//                 key={index}
//                 className="bg-gray-800/30 p-4 rounded-lg border border-gray-700 hover:border-orange-500/50 transition-all duration-200 hover:scale-105 cursor-default"
//               >
//                 <span className="text-gray-300 text-sm font-medium">{project}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;

import React from 'react';
import {
  ExternalLink,
  Smartphone,
  Heart,
  Bot,
  Shield,
  Palette,
  Book,
  Download
} from 'lucide-react';

const Projects = () => {
  const featuredProjects = [
    {
      icon: Smartphone,
      title: 'RentWee',
      subtitle: 'Property Rental Platform',
      description:
        'Modern rental marketplace with booking system, chat, and real-time property management.',
      technologies: ['Flutter', 'Supabase', 'Chat', 'Payments'],
      color: 'from-blue-500 to-indigo-600',
      image:
        'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg?auto=compress&cs=tinysrgb&w=800',
      links: [
        {
          label: 'App Store',
          url: 'https://apps.apple.com/pk/app/rentwee/id6752133667'
        },
        {
          label: 'Play Store',
          url: 'https://play.google.com/store/apps/details?id=com.logicloomer1.rentwee'
        }
      ]
    },
    {
      icon: Book,
      title: 'TAP ABCs',
      subtitle: 'Kids Learning App',
      description:
        'Interactive learning app for children with animations and educational content.',
      technologies: ['Flutter', 'iOS', 'Animations', 'Education'],
      color: 'from-green-500 to-emerald-600',
      image:
        'https://images.pexels.com/photos/8111357/pexels-photo-8111357.jpeg?auto=compress&cs=tinysrgb&w=800',
      links: [
        {
          label: 'App Store',
          url: 'https://apps.apple.com/pk/app/tap-abcs/id6760267691'
        },
        {
          label: 'Play Store',
          url: 'https://play.google.com/store/apps/details?id=com.logicloomer1.tapabcs'
        }
      ]
    },
    {
      icon: Heart,
      title: 'Health Care App',
      subtitle: 'Blood Donation System',
      description:
        'Connects donors and hospitals with real-time alerts and location tracking.',
      technologies: ['Flutter', 'Firebase', 'Maps', 'Push Notifications'],
      color: 'from-red-500 to-pink-600',
      image:
        'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Bot,
      title: 'AI Chatbot',
      subtitle: 'AI Assistant',
      description:
        'Smart AI chatbot with multilingual support and NLP-based responses.',
      technologies: ['Flutter', 'AI API', 'NLP'],
      color: 'from-emerald-500 to-teal-600',
      image:
        'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Shield,
      title: 'Vault App',
      subtitle: 'Security App',
      description:
        'Secure vault with biometric authentication and encrypted storage.',
      technologies: ['Flutter', 'Security', 'Biometric'],
      color: 'from-indigo-500 to-blue-600',
      image:
        'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Palette,
      title: 'Beauty Connect',
      subtitle: 'Salon Booking App',
      description:
        'Appointment-based salon booking system with service management.',
      technologies: ['Flutter', 'Booking', 'Firebase'],
      color: 'from-pink-500 to-purple-600',
      image:
        'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const otherProjects = [
    'IoT Sensor Dashboard',
    'VPN App',
    'Weather App',
    'BMI Calculator',
    'Medical Alert System',
    'Alarm App',
    'Quotes App',
    'Animated Navbar Package',
    'Confidential Enterprise Projects (NDA)',
    'SaaS Platforms (Private)'
  ];

  return (
    <section id="projects" className="py-24 bg-gray-950 text-white">
      <div className="container mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-extrabold mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of real-world apps built for startups, clients, and global users.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">

          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden border border-gray-800 bg-gray-900 hover:scale-[1.03] transition duration-300 shadow-lg"
            >

              {/* IMAGE */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-60`} />

                <div className="absolute top-4 left-4 bg-black/40 p-2 rounded-lg backdrop-blur">
                  <project.icon size={20} />
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6">

                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-sm text-gray-400 mb-2">{project.subtitle}</p>

                <p className="text-sm text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* TAGS */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-800 border border-gray-700 px-2 py-1 rounded-full text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* LINKS */}
                {project.links && (
                  <div className="flex gap-2">
                    {project.links.map((l, i) => (
                      <a
                        key={i}
                        href={l.url}
                        target="_blank"
                        className="flex-1 text-xs flex items-center justify-center gap-1 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
                      >
                        <ExternalLink size={14} />
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}

              </div>
            </div>
          ))}

        </div>

        {/* OTHER PROJECTS */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8">
            Other Projects
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {otherProjects.map((p, i) => (
              <div
                key={i}
                className="bg-gray-900 border border-gray-800 rounded-lg p-3 text-sm text-gray-400 hover:text-white hover:border-gray-600 transition"
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="text-center mt-16 text-gray-500 text-sm">
          Some projects are private and protected under NDA agreements.
        </div>

      </div>
    </section>
  );
};

export default Projects;