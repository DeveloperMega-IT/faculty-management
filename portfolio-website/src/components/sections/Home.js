import React, { useState, useEffect } from 'react';
import Modal from '../Modal';

// Simple SVG Icon for decoration (optional)
const DevIcon = () => (
  <svg className="w-16 h-16 md:w-24 md:h-24 text-yellow-400 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
  </svg>
);

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Trigger animation shortly after component mounts
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleDownloadResume = () => {
    window.open(process.env.PUBLIC_URL + '/resume.pdf', '_blank');
  };

  // Animation classes using Tailwind
  const baseTransition = "transition-all duration-1000 ease-out";
  const initialStyle = "opacity-0 transform -translate-y-5";
  const finalStyle = "opacity-100 transform translate-y-0";

  return (
    <section
      id="home"
      className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary to-secondary text-white px-4 pt-20 md:pt-24 overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Optional decorative icon */}
        {/* <div className={`mb-6 ${baseTransition} ${animate ? finalStyle : initialStyle} delay-1000`}>
          <DevIcon />
        </div> */}

        <h1
          className={`text-4xl sm:text-5xl md:text-7xl font-bold mb-4 leading-tight ${baseTransition} ${animate ? finalStyle : initialStyle} delay-200`}
        >
          Hello, I'm <span className="text-accent">[Your Name]</span>
        </h1>

        <p
          className={`text-xl sm:text-2xl md:text-3xl font-light mb-8 ${baseTransition} ${animate ? finalStyle : initialStyle} delay-500`}
        >
          A Passionate Software Developer
        </p>

        {/* Simple "typing" effect with CSS - can be expanded */}
        {/* <p
          className={`text-xl sm:text-2xl md:text-3xl font-light mb-8 ${baseTransition} ${animate ? finalStyle : initialStyle} delay-500 type-effect`}
        >
          A Passionate Software Developer crafting digital experiences.
        </p>
        <style jsx>{`
          .type-effect {
            width: 0;
            overflow: hidden;
            white-space: nowrap;
            animation: typing 2s steps(30, end) 0.7s forwards;
          }
          @keyframes typing {
            from { width: 0 }
            to { width: 100% }
          }
        `}</style> */}

        <div
          className={`space-y-4 sm:space-y-0 sm:space-x-6 flex flex-col sm:flex-row items-center ${baseTransition} ${animate ? finalStyle : initialStyle} delay-700`}
        >
          <button
            onClick={handleDownloadResume}
            className="bg-white text-primary font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 text-lg w-full sm:w-auto"
          >
            Download Resume
          </button>
          <button
            onClick={openModal}
            className="bg-accent hover:bg-yellow-500 text-neutral-dark font-semibold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 text-lg w-full sm:w-auto"
          >
            Hire Me
          </button>
        </div>
      </div>

      {/* Modal remains the same */}
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h3 className="text-2xl font-semibold text-neutral-dark mb-6">Contact Information</h3>
        <div className="space-y-3 text-left">
          <p className="text-neutral-DEFAULT flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
            <strong>Email:</strong>&nbsp;<a href="mailto:your.email@example.com" className="text-primary hover:underline">your.email@example.com</a>
          </p>
          <p className="text-neutral-DEFAULT flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg>
            <strong>Phone:</strong>&nbsp;<a href="tel:+11234567890" className="text-primary hover:underline">+1 (123) 456-7890</a>
          </p>
          <p className="text-neutral-DEFAULT flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014V8H10.55v1.071h.048c.34-.644 1.17-1.328 2.514-1.328 2.69 0 3.187 1.773 3.187 4.08V16.338zM4.485 6.908a2.473 2.473 0 100-4.946 2.473 2.473 0 000 4.946zM5.727 8H3.242v8.338h2.485V8zM18 0H2C.895 0 0 .895 0 2v16c0 1.105.895 2 2 2h16c1.105 0 2-.895 2-2V2c0-1.105-.895-2-2-2z" clipRule="evenodd"></path></svg>
            <strong>LinkedIn:</strong>&nbsp;<a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">linkedin.com/in/yourprofile</a>
          </p>
        </div>
      </Modal>
    </section>
  );
};

export default Home;
