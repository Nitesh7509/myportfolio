import React from "react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        "HTML",
        "CSS",
        "React.js",
        "JavaScript",
        "Redux",
        "Redux Toolkit",
  
      ],
      color: "text-blue-500",
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "MongoDB",
        "JWT",
        "Passport.js",
        "Gemini Api",
      ],
      color: "text-green-500",
    },
    {
      title: "Tools & Services",
      skills: [
        "Git",
        "GitHub",
        "Socket.io",
        "Multer.js",
        "Gmail API",
        "ImageKit",
      ],
      color: "text-purple-500",
    },
    {
      title: "Cloud & Storage",
      skills: [
        "AWS S3",
        "MongoDB Atlas",
        "File Upload",
        "Pinecone Vector Database",
        "API Integration",
      ],
      color: "text-orange-500",
    },
  ];

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="relative mb-16">
        <p className="vertical-text absolute -left-10 md:-left-16 top-0 uppercase text-xs tracking-widest text-gray-500">
          Expertise
        </p>
        <h2 className="text-3xl md:text-4xl font-bold uppercase">
          Technical <span className="text-primary">Skills</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="space-y-4">
            <h3 className={`text-xl font-bold uppercase ${category.color}`}>
              {category.title}
            </h3>
            <div className="space-y-2">
              {category.skills.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className="text-sm uppercase tracking-wider text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors cursor-default"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
