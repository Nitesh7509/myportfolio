import React, { useState, useEffect } from "react";
import Projects from "./Projects";
import Contact from "./Contact";
import Skills from "./Skills";
import ProjectGrid from "./ProjectGrid";
import { smoothScrollTo } from "../utils/smoothScroll";

const Home = () => {
  const [isDark, setIsDark] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest("header")) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("mobile-menu-open");
    } else {
      document.body.classList.remove("mobile-menu-open");
    }

    return () => {
      document.body.classList.remove("mobile-menu-open");
    };
  }, [isMobileMenuOpen]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (scrollFunction) => {
    scrollFunction();
    setIsMobileMenuOpen(false); // Close mobile menu after navigation
  };

  return (
    <div className="max-w-7xl mx-auto p-8 md:p-12">
      {/* Header */}
      <header className="relative mb-16">
        {/* Desktop Header */}
        <div className="hidden md:flex justify-between items-center">
          <div className="font-bold text-lg">NITESH/2027</div>

          {/* Desktop Navigation Menu */}
          <nav className="flex space-x-6 text-sm uppercase tracking-wider">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hover:text-primary dark:hover:text-primary transition-colors py-2"
            >
              Home
            </button>
            <button
              onClick={() => smoothScrollTo("about")}
              className="hover:text-primary dark:hover:text-primary transition-colors py-2"
            >
              About
            </button>

            <button
              onClick={() => smoothScrollTo("projects")}
              className="hover:text-primary dark:hover:text-primary transition-colors py-2"
            >
              Projects
            </button>
            <button
              onClick={() => smoothScrollTo("contact")}
              className="hover:text-primary dark:hover:text-primary transition-colors py-2"
            >
              Contact
            </button>
          </nav>

          {/* Desktop Social Links & Theme Toggle */}
          <div className="flex items-center space-x-4">
            <a
              className="text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-primary transition-colors text-sm"
              href="https://github.com/Nitesh7509"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-primary transition-colors text-sm"
              href="https://www.linkedin.com/in/nitesh-patel-68057b279/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <button
              onClick={toggleTheme}
              className="flex items-center hover:text-primary dark:hover:text-primary transition-colors ml-2"
            >
              <span className="material-icons text-base">
                {isDark ? "light_mode" : "dark_mode"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden">
          <div className="flex justify-between items-center">
            <div className="font-bold text-lg">ANKIT/2025</div>

            <div className="flex items-center space-x-3">
              {/* Theme Toggle for Mobile */}
              <button
                onClick={toggleTheme}
                className="flex items-center hover:text-primary dark:hover:text-primary transition-colors"
              >
                <span className="material-icons text-base">
                  {isDark ? "light_mode" : "dark_mode"}
                </span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMobileMenu}
                className="flex items-center hover:text-primary dark:hover:text-primary transition-colors"
                aria-label="Toggle mobile menu"
              >
                <span className="material-icons text-xl">
                  {isMobileMenuOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <div
            className={`${
              isMobileMenuOpen ? "block" : "hidden"
            } absolute top-full left-0 right-0 bg-background-light dark:bg-background-dark border-t border-gray-200 dark:border-gray-800 z-50 shadow-lg`}
          >
            <nav className="flex flex-col py-4">
              <button
                onClick={() =>
                  handleNavClick(() =>
                    window.scrollTo({ top: 0, behavior: "smooth" }),
                  )
                }
                className="text-left px-6 py-3 text-sm uppercase tracking-wider hover:text-primary dark:hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick(() => smoothScrollTo("about"))}
                className="text-left px-6 py-3 text-sm uppercase tracking-wider hover:text-primary dark:hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                About
              </button>
              <button
                onClick={() =>
                  handleNavClick(() => smoothScrollTo("experience"))
                }
                className="text-left px-6 py-3 text-sm uppercase tracking-wider hover:text-primary dark:hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Experience
              </button>
              <button
                onClick={() => handleNavClick(() => smoothScrollTo("projects"))}
                className="text-left px-6 py-3 text-sm uppercase tracking-wider hover:text-primary dark:hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => handleNavClick(() => smoothScrollTo("contact"))}
                className="text-left px-6 py-3 text-sm uppercase tracking-wider hover:text-primary dark:hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Contact
              </button>

              {/* Mobile Social Links */}
              <div className="border-t border-gray-200 dark:border-gray-800 mt-4 pt-4 px-6">
                <div className="flex space-x-6">
                  <a
                    className="text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-primary transition-colors text-sm"
                    href="https://github.com/Ankit91097"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    className="text-gray-900 dark:text-gray-100 hover:text-primary dark:hover:text-primary transition-colors text-sm"
                    href="https://www.linkedin.com/in/ankit-niranjan-31876127a/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 md:mb-32"
        >
          <div className="relative">
            <p className="vertical-text absolute -left-10 md:-left-16 top-0 uppercase text-xs tracking-widest text-gray-500">
              I Build
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-tight md:leading-tight">
              I build scalable web applications with{" "}
              <span className="text-primary">MERN Stack</span> and{" "}
              <span className="text-purple-500">Modern APIs</span>
            </h1>
          </div>
          <div>
            <img
              alt="Abstract tech visualization with red and purple hues representing MERN stack and AI"
              className="w-full h-full object-cover rounded-lg"
              src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2025&q=80"
            />
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-24 md:mb-32 text-xs uppercase tracking-wider"
        >
          <div className="col-span-1 space-y-2 text-gray-500">
            <p>
              <span className="text-gray-900 dark:text-gray-100 font-bold">
                Developer
              </span>
              <br />
              Nitesh Patel
            </p>
            <p>
              <span className="text-gray-900 dark:text-gray-100 font-bold">
                Location
              </span>
              <br />
              Bhopal, MP
            </p>
          </div>
          <div className="col-span-1 md:col-span-3 text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              Motivated Computer Science and Data Science student with hands-on
              experience in MERN stack development. Skilled in building
              responsive web applications, developing RESTful APIs, and
              integrating MongoDB databases. Experienced in developing projects
              featuring JWT authentication, role-based access control, and AI
              integration. Passionate about writing clean, efficient code and
              building scalable web applications while continuously learning new
              technologies.
            </p>
          </div>
        </section>

        {/* Featured Projects Grid */}
        <section id="projects" className="scroll-mt-8">
          <ProjectGrid />
        </section>

        {/* Experience Section */}

        {/* Skills Section */}
        <Skills />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <footer className="flex justify-between items-center text-xs uppercase tracking-wider text-gray-500 border-t border-gray-200 dark:border-gray-800 pt-6 mt-12">
        <div>
          <a
            className="hover:text-primary dark:hover:text-primary transition-colors"
            href="mailto:ankitniranjan331@gmail.com"
          >
            @niteshpatel
          </a>
        </div>
        <div className="text-center">
          <p>© 2027 Nitesh Patel . Built with React & Tailwind CSS.</p>
        </div>
        <div>
          <p>Made with ❤️ in Bhopal</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
