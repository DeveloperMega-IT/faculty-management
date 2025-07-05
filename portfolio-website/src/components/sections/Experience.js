import React from 'react';

const Experience = () => {
  const experiences = [
    {
      company: 'Innovative Tech Corp',
      role: 'Senior Software Engineer',
      duration: 'Jan 2021 - Present',
      description: 'Lead development of scalable web applications using microservices architecture. Mentored junior engineers and improved code quality by implementing new testing strategies. Key technologies: React, Node.js, Kubernetes, AWS.',
    },
    {
      company: 'Future Solutions Ltd.',
      role: 'Software Engineer',
      duration: 'Jul 2018 - Dec 2020',
      description: 'Contributed to the development of a SaaS platform for data analytics. Worked on both front-end UI/UX improvements and back-end API development. Key technologies: Angular, Python (Flask), PostgreSQL.',
    },
    {
      company: 'Web Wizards Co.',
      role: 'Junior Web Developer',
      duration: 'May 2017 - Jun 2018',
      description: 'Assisted senior developers in building and maintaining client websites. Gained foundational experience in HTML, CSS, JavaScript, and version control (Git).',
    },
  ];

  return (
    <section id="experience" className="min-h-screen flex flex-col items-center justify-center bg-neutral-light py-16 px-4 pt-20 md:pt-24"> {/* Use theme bg */}
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-neutral-dark">Work Experience</h2> {/* Use theme color */}
        <div className="space-y-10 max-w-3xl mx-auto w-full">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold text-neutral-dark">{exp.role}</h3> {/* Use theme color */}
              <p className="text-lg text-primary font-medium">{exp.company}</p> {/* Use theme color */}
              <p className="text-sm text-neutral mb-3">{exp.duration}</p> {/* Use theme color */}
              <p className="text-neutral-DEFAULT leading-relaxed">{exp.description}</p> {/* Use theme color */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
