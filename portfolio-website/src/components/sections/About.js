import React from 'react';

const About = () => {
  return (
    <section id="about" className="min-h-screen flex flex-col items-center justify-center bg-white py-16 px-4 pt-20 md:pt-24"> {/* Changed background to white */}
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-neutral-dark">About Me</h2> {/* Use theme color */}
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center">
          <img
            src="https://via.placeholder.com/200" // Slightly larger image
            alt="Profile"
            className="w-40 h-40 md:w-48 md:h-48 rounded-full mx-auto md:mx-0 md:mr-10 mb-6 md:mb-0 shadow-lg"
          />
          <div className="text-left">
            <p className="text-lg text-gray-700 mb-4">
              Hello! I'm a dedicated and results-oriented Software Developer with a passion for crafting elegant and efficient solutions. My journey in tech has been driven by a curiosity for learning and a commitment to excellence.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              I specialize in front-end development using modern frameworks like React, and I'm also proficient with back-end technologies. I thrive in collaborative environments and enjoy tackling complex challenges to build intuitive and user-friendly web applications.
            </p>
            <p className="text-lg text-gray-700">
              When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, and [mention a hobby or two, e.g., hiking, reading].
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
