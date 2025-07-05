import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full text-white p-4 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-neutral-dark shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link
            to="home" // Scroll to home section
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            className="text-xl md:text-2xl font-bold cursor-pointer hover:text-primary transition-colors" // Adjusted text size for mobile
        >
            [Your Name] {/* Or a logo */}
        </Link>
        <ul className="hidden md:flex space-x-6"> {/* Hide on small screens, show on md and up */}
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.id}
                spy={true}
                smooth={true}
                offset={-80} // Adjusted offset for potentially taller navbar or content padding
                duration={500}
                className="text-lg hover:text-primary cursor-pointer transition-colors"
                activeClass="text-primary font-semibold" // Class for active link
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        {/* Mobile Menu Button (placeholder) */}
        <div className="md:hidden">
            <button className="text-white focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
            </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
