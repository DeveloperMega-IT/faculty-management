import React from 'react';

const Projects = () => {
  const projectsData = [
    {
      title: 'E-commerce Platform',
      techStack: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB'],
      description: 'A feature-rich e-commerce website with product listings, cart functionality, user authentication, and an admin panel for managing inventory and orders.',
      githubLink: 'https://github.com/yourusername/ecommerce-platform',
      liveLink: '#', // Replace with actual live link if available
    },
    {
      title: 'Task Management App',
      techStack: ['Vue.js', 'Vuex', 'Firebase'],
      description: 'A collaborative task management tool allowing users to create, assign, and track tasks in real-time. Utilizes Firebase for backend services.',
      githubLink: 'https://github.com/yourusername/task-manager',
      liveLink: '#',
    },
    {
      title: 'Portfolio Website V1',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      description: 'My first personal portfolio website, showcasing early projects and skills. Focused on responsive design and clean UI.',
      githubLink: 'https://github.com/yourusername/portfolio-v1',
      liveLink: '#',
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex flex-col items-center justify-center bg-white py-16 px-4 pt-20 md:pt-24"> {/* Changed background to white */}
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-neutral-dark">My Projects</h2> {/* Use theme color */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto w-full">
          {projectsData.map((project, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col border border-neutral-light"> {/* Added subtle border */}
              <h3 className="text-2xl font-semibold text-neutral-dark mb-3">{project.title}</h3> {/* Use theme color */}
              <div className="mb-3">
                <span className="font-semibold text-neutral">Technologies:</span> {/* Use theme color */}
                <div className="flex flex-wrap mt-1">
                  {project.techStack.map(tech => (
                    <span key={tech} className="bg-primary bg-opacity-10 text-primary text-xs font-semibold mr-2 mb-2 px-2.5 py-0.5 rounded"> {/* Use theme color */}
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-neutral-DEFAULT leading-relaxed mb-4 flex-grow">{project.description}</p> {/* Use theme color */}
              <div className="mt-auto pt-4 border-t border-gray-200">
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-neutral-dark hover:bg-neutral-DEFAULT text-white font-semibold py-2 px-4 rounded mr-3 transition-colors duration-300" /* Use theme color */
                >
                  GitHub
                </a>
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block font-semibold py-2 px-4 rounded transition-colors duration-300 ${project.liveLink === '#' ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-accent hover:bg-opacity-80 text-white'}`} /* Use theme color */
                  aria-disabled={project.liveLink === '#'}
                  onClick={(e) => project.liveLink === '#' && e.preventDefault()}
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
