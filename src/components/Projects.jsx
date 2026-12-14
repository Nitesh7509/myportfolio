import React from 'react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "NotifyDocs",
      description: "Secure document management system with JWT authentication, role-based access control, and automated expiry reminders using Gmail API and cron jobs",
      tech: ["React", "Redux", "Node.js", "MongoDB", "AWS S3", "Gmail API"],
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
      github: "https://github.com/ankitniranjan331",
      live: "#"
    },
    {
      id: 2,
      title: "Cravory",
      description: "Role-based food platform where partners upload items and users explore engaging food reels with ImageKit-powered video storage for smooth playback",
      tech: ["React", "Redux Toolkit", "Node.js", "MongoDB", "ImageKit", "Express.js"],
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
      github: "https://github.com/ankitniranjan331",
      live: "#"
    },
    {
      id: 3,
      title: "Backend API Services",
      description: "RESTful APIs and backend components with optimized MongoDB queries, JWT authentication, and performance improvements of up to 30%",
      tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Passport.js", "Multer.js"],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
      github: "https://github.com/ankitniranjan331",
      live: "#"
    }
  ]

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="relative mb-16">
        <p className="vertical-text absolute -left-10 md:-left-16 top-0 uppercase text-xs tracking-widest text-gray-500">
          My Work
        </p>
        <h2 className="text-3xl md:text-4xl font-bold uppercase">
          Featured <span className="text-primary">Projects</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group">
            <div className="relative overflow-hidden rounded-lg mb-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
            </div>
            
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs uppercase tracking-wider bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="flex space-x-4">
              <a
                href={project.github}
                className="text-sm uppercase tracking-wider hover:text-primary transition-colors"
              >
                GitHub
              </a>
              <a
                href={project.live}
                className="text-sm uppercase tracking-wider hover:text-primary transition-colors"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects