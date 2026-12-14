import React from 'react'

const ProjectCard = ({ project, isLarge = false }) => {
  const cardClasses = isLarge 
    ? "md:col-span-2 relative group overflow-hidden rounded-lg"
    : "relative group overflow-hidden rounded-lg"

  const titleClasses = isLarge
    ? "text-white text-2xl md:text-3xl font-bold uppercase"
    : "text-white text-lg md:text-xl font-bold uppercase"

  const titlePadding = isLarge ? "p-6" : "p-4"

  const buttonLayout = isLarge
    ? "flex space-x-4"
    : "flex flex-col space-y-2"

  const buttonClasses = isLarge
    ? "px-6 py-3 font-bold uppercase text-sm tracking-wider rounded transition-colors"
    : "px-4 py-2 font-bold uppercase text-xs tracking-wider rounded transition-colors text-center"

  return (
    <div className={cardClasses}>
      <img
        alt={project.alt}
        className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
        src={project.image}
      />
      
      {/* Project Title Overlay */}
      <div className={`absolute inset-0 bg-black bg-opacity-20 flex items-end ${titlePadding}`}>
        <h3 className={titleClasses}>
          {project.title}
        </h3>
      </div>
      
      {/* Hover Buttons */}
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
        <div className={buttonLayout}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClasses} bg-white text-black hover:bg-primary hover:text-white`}
          >
            GitHub
          </a>
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClasses} bg-primary text-white hover:bg-white hover:text-black`}
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard