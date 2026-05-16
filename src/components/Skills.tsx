// import React from 'react';
// import { Smartphone, Database, Zap, Shield, Palette, Code } from 'lucide-react';

// const Skills = () => {
//   const skillCategories = [
//     {
//       icon: Smartphone,
//       title: 'Mobile Development',
//       skills: ['Flutter', 'Dart', 'Swift', 'Kotlin'],
//       color: 'from-blue-500 to-purple-600'
//     },
//     {
//       icon: Zap,
//       title: 'State Management',
//       skills: ['BLoC', 'Riverpod', 'GetX', 'Provider'],
//       color: 'from-purple-500 to-pink-600'
//     },
//     {
//       icon: Database,
//       title: 'Backend & Databases',
//       skills: ['Firebase', 'Supabase', 'Node.js', 'SQLite', 'Hive'],
//       color: 'from-emerald-500 to-teal-600'
//     },
//     {
//       icon: Code,
//       title: 'Integrations',
//       skills: ['REST APIs', 'WebSockets', 'Stripe', 'PayPal', '3rd Party SDKs'],
//       color: 'from-orange-500 to-red-600'
//     },
//     {
//       icon: Shield,
//       title: 'Authentication',
//       skills: ['Firebase Auth', 'Supabase Auth', 'OAuth2', 'Google/Apple Sign-In'],
//       color: 'from-indigo-500 to-blue-600'
//     },
//     {
//       icon: Palette,
//       title: 'Design & Architecture',
//       skills: ['Clean Architecture', 'MVVM', 'UI/UX', 'Material Design'],
//       color: 'from-pink-500 to-purple-600'
//     }
//   ];

//   const tools = [
//     'Git/GitHub', 'Postman', 'Firebase Console', 'Android Studio', 
//     'VS Code', 'Xcode', 'Figma', 'App Store Connect', 'Play Console'
//   ];

//   return (
//     <section id="skills" className="py-20">
//       <div className="container mx-auto px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4">
//             <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//               Technical Skills
//             </span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6"></div>
//           <p className="text-xl text-gray-400 max-w-3xl mx-auto">
//             Comprehensive expertise in modern mobile development technologies and frameworks
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
//           {skillCategories.map((category, index) => (
//             <div 
//               key={index} 
//               className="group bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
//             >
//               <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
//                 <category.icon size={28} className="text-white" />
//               </div>
              
//               <h3 className="text-xl font-bold mb-4 text-white">{category.title}</h3>
              
//               <div className="flex flex-wrap gap-2">
//                 {category.skills.map((skill, skillIndex) => (
//                   <span 
//                     key={skillIndex} 
//                     className={`px-3 py-1 bg-gradient-to-r ${category.color} text-white text-sm rounded-full font-medium shadow-lg`}
//                   >
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Tools & Technologies */}
//         <div className="text-center">
//           <h3 className="text-2xl font-bold mb-8 text-white">Tools & Technologies</h3>
//           <div className="flex flex-wrap justify-center gap-4">
//             {tools.map((tool, index) => (
//               <span 
//                 key={index}
//                 className="px-6 py-3 bg-gray-700/50 border border-gray-600 text-gray-300 rounded-full hover:border-blue-500/50 hover:text-blue-400 transition-all duration-200 cursor-default"
//               >
//                 {tool}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;import React from 'react';
import {
  Smartphone,
  Database,
  Zap,
  Shield,
  Palette,
  Code,
  Cloud
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Smartphone,
      title: 'Mobile Development',
      skills: ['Flutter', 'Dart', 'Swift', 'Kotlin'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Zap,
      title: 'State Management',
      skills: ['BLoC', 'Riverpod', 'GetX', 'Provider'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Database,
      title: 'Backend & Databases',
      skills: ['Firebase', 'Supabase', 'Node.js', 'SQLite', 'Hive'],
      color: 'from-emerald-500 to-teal-600'
    },
    {
      icon: Code,
      title: 'Integrations',
      skills: ['REST APIs', 'WebSockets', 'Stripe', 'PayPal', '3rd Party SDKs'],
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Shield,
      title: 'Authentication',
      skills: ['Firebase Auth', 'Supabase Auth', 'OAuth2', 'Google/Apple Sign-In'],
      color: 'from-indigo-500 to-blue-600'
    },
    {
      icon: Palette,
      title: 'Design & Architecture',
      skills: ['Clean Architecture', 'MVVM', 'UI/UX', 'Material Design'],
      color: 'from-pink-500 to-purple-600'
    },

    // ✅ NEW SECTION ADDED
    {
      icon: Cloud,
      title: 'Deployment & DevOps',
      skills: [
        'Google Play Store Publishing',
        'Apple App Store Publishing',
        'Web Deployment (Vercel, Netlify)',
        'Firebase Hosting',
        'CI/CD Basics',
        'Domain & Hosting Setup'
      ],
      color: 'from-cyan-500 to-blue-600'
    }
  ];

  const tools = [
    'Git/GitHub',
    'Postman',
    'Firebase Console',
    'Android Studio',
    'VS Code',
    'Xcode',
    'Figma',
    'App Store Connect',
    'Play Console'
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6"></div>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive expertise in modern mobile development, backend systems,
            and production deployment pipelines.
          </p>
        </div>

        {/* SKILL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              <div
                className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <category.icon size={28} className="text-white" />
              </div>

              <h3 className="text-xl font-bold mb-4 text-white">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-3 py-1 bg-gradient-to-r ${category.color} text-white text-sm rounded-full font-medium shadow-lg`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* TOOLS */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8 text-white">
            Tools & Technologies
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-gray-700/50 border border-gray-600 text-gray-300 rounded-full hover:border-blue-500/50 hover:text-blue-400 transition-all duration-200 cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;