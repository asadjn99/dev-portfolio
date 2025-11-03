import React, { useState } from 'react';
import { ExternalLink, Github, Code2, Palette, Sparkles } from 'lucide-react';

const DevPortfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);

  // Replace with your actual projects
  const projects = [
    {
      id: 1,
      title: "My Portfolio",
      description: "Personal portfolio website showcasing my skills and projects",
      category: "frontend",
      tech: ["React", "Node.js", "MongoDB"],
      liveUrl: "https://asadjn99.netlify.app/",
      githubUrl: "https://github.com/asadjn99/myportfoliowebsite",
      gradient: "from-purple-500 to-pink-500",
      size: "large"
    },
    {
      id: 2,
      title: "Pakhtunkhwa Tourism Hub",
      description: "Tourism website for exploring destinations in Khyber Pakhtunkhwa",
      category: "fullstack",
      tech: ["Js", "Firebase", "Botstrap", "HTML", "CSS", "Google Sheets API"],
      liveUrl: "https://pakhtunkhwa-tourism-hub.netlify.app/",
      githubUrl: "https://github.com/asadjn99/Pakhtunkhwa-Tourism-Hub",
      gradient: "from-blue-500 to-cyan-500",
      size: "medium"
    },
    {
      id: 3,
      title: "Dental Clinic",
      description: "Responsive website for a dental clinic showcasing services and contact information",
      category: "frontend",
      tech: ["HTML", "CSS", "Bootstrap"],
      liveUrl: "https://asadjn99.github.io/Dental-Clinic/",
      githubUrl: "https://github.com/asadjn99/Dental-Clinic/",
      gradient: "from-green-500 to-emerald-500",
      size: "medium"
    },
    {
      id: 4,
      title: "Comming Soon...",
      description: "Modern portfolio site with animations and dark mode",
      category: "frontend",
      tech: ["Next.js", "Framer Motion"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project4",
      gradient: "from-orange-500 to-red-500",
      size: "small"
    },
    {
      id: 5,
      title: "Comming Soon...",
      description: "Full-featured social platform with posts, likes, and comments",
      category: "fullstack",
      tech: ["React", "Firebase", "Redux"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project5",
      gradient: "from-indigo-500 to-purple-500",
      size: "large"
    },
    {
      id: 6,
      title: "Comming Soon...",
      description: "Content management system for bloggers",
      category: "fullstack",
      tech: ["Vue.js", "Node.js", "MySQL"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project6",
      gradient: "from-teal-500 to-green-500",
      size: "medium"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', icon: Sparkles },
    { id: 'fullstack', label: 'Full Stack', icon: Code2 },
    { id: 'frontend', label: 'Frontend', icon: Palette },
    { id: 'backend', label: 'Backend', icon: Github }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const getSizeClass = (size) => {
    switch(size) {
      case 'large': return 'md:col-span-2 md:row-span-2';
      case 'medium': return 'md:col-span-1 md:row-span-1';
      case 'small': return 'md:col-span-1 md:row-span-1';
      default: return 'md:col-span-1 md:row-span-1';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob top-0 left-0"></div>
        <div className="absolute w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 top-0 right-0"></div>
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 bottom-0 left-1/2"></div>
      </div>

       {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="pt-16 pb-12 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Logo/Name */}
            <div className="flex items-center justify-center gap-4 mb-6 animate-fade-in">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-xl">
                <span className="text-2xl md:text-3xl font-bold text-white">JN</span>
              </div>
              <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Asad Ullah</h2>
                <p className="text-purple-300 text-sm md:text-base">Web Developer</p>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
              My <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-xl text-gray-300 animate-fade-in-delay">
              A collection of my web development work
            </p>
          </div>
        </header>

        {/* Filter Tabs */}
        <div className="px-6 mb-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveFilter(cat.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      activeFilter === cat.id
                        ? 'bg-white text-purple-900 shadow-lg scale-105'
                        : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
                    }`}
                  >
                    <Icon size={18} />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className={`${getSizeClass(project.size)} group relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-105`}
                  style={{
                    animationDelay: `${idx * 100}ms`,
                    animation: 'slideUp 0.6s ease-out forwards',
                    opacity: 0
                  }}
                  onMouseEnter={() => setHoveredCard(project.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Card Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  
                  {/* Glass Effect */}
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
                  
                  {/* Content */}
                  <div className="relative h-full p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        {project.title}
                      </h3>
                      <p className="text-white/90 mb-4 leading-relaxed">
                        {project.description}
                      </p>
                      
                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm text-white font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className={`flex gap-3 transition-all duration-300 ${
                      hoveredCard === project.id ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                    }`}>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white text-purple-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                      >
                        <ExternalLink size={18} />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center px-4 py-3 bg-white/20 backdrop-blur-md text-white rounded-lg hover:bg-white/30 transition-colors"
                      >
                        <Github size={20} />
                      </a>
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="py-8 text-center text-white/60">
          <p>Built with React & Tailwind CSS</p>
          <p>Created on: 11/01/2025 at 11:00pm</p>
        </footer>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }

        .animate-fade-in-delay {
          animation: fadeIn 1s ease-out 0.3s backwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default DevPortfolio;