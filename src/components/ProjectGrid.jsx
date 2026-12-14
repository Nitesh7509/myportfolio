
import React from "react";
import ProjectCard from "./ProjectCard";

const ProjectGrid = () => {
  const featuredProjects = [
    {
      id: 1,
      title: "BRAINBOT",
      alt: "AI chatbot with short-term and long-term memory",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=2070&q=80",
      github: "https://github.com/Nitesh7509/chatgpt",
      liveDemo: "https://chatgpt-lake-beta.vercel.app/",
      isLarge: true,
    },
    {
      id: 2,
      title: "MET75",
      alt: "Salon management application with customer management",
      image:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2070&q=80",
      github: "https://github.com/Nitesh7509/met75",
      liveDemo: "https://met75.vercel.app/",
      isLarge: false,
    },
    {
      id: 3,
      title: "CareerLink",
      alt: "CareerLink - Career and job platform",
      image:
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2070&q=80",
      github: "https://github.com/Nitesh7509",
      liveDemo: "#",
      isLarge: false,
    },
  ];

  const mainProject = featuredProjects[0];
  const smallProjects = featuredProjects.slice(1);

  return (
    <>
      <div className="relative mb-16">
        <p className="vertical-text absolute -left-10 md:-left-16 top-0 uppercase text-xs tracking-widest text-gray-500">
          My Work
        </p>

        <h2 className="text-3xl md:text-4xl font-bold uppercase">
          Featured <span className="text-primary">Projects</span>
        </h2>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 md:mb-32">
        <ProjectCard project={mainProject} isLarge={true} />

        <div className="grid grid-rows-2 gap-8">
          {smallProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isLarge={false}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default ProjectGrid;
