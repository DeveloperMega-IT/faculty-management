import React from 'react';

const Contact = () => {
  // Placeholder handler for form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    // Basic form data logging, replace with actual submission logic (e.g., API call)
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    console.log("Form submitted:", data);
    alert("Message sent! (This is a demo - no actual email is sent)");
    event.target.reset(); // Reset form after submission
  };

  return (
    <section id="contact" className="min-h-screen flex flex-col items-center justify-center bg-neutral-light py-16 px-4 pt-20 md:pt-24"> {/* Use theme bg */}
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-neutral-dark">Contact Me</h2> {/* Use theme color */}
        <div className="flex flex-wrap justify-center w-full max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="w-full lg:w-1/2 p-4">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-neutral-dark mb-6">Send a Message</h3> {/* Use theme color */}
              <div className="mb-5">
                <label htmlFor="name" className="block text-neutral font-medium mb-2">Full Name</label> {/* Use theme color */}
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" /* Use theme color for focus */
                  required
                />
              </div>
              <div className="mb-5">
                <label htmlFor="email" className="block text-neutral font-medium mb-2">Email Address</label> {/* Use theme color */}
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" /* Use theme color for focus */
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-neutral font-medium mb-2">Message</label> {/* Use theme color */}
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" /* Use theme color for focus */
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-primary hover:bg-opacity-80 text-white font-bold py-3 px-6 rounded-lg w-full transition-colors duration-300" /* Use theme color */
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="w-full lg:w-1/2 p-4 mt-8 lg:mt-0">
            <div className="bg-white p-8 rounded-lg shadow-lg h-full flex flex-col justify-center">
              <h3 className="text-2xl font-semibold text-neutral-dark mb-6">Get in Touch</h3> {/* Use theme color */}
              <p className="text-neutral-DEFAULT text-lg mb-4"> {/* Use theme color */}
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
              </p>
              <div className="space-y-3">
                <p className="text-neutral-DEFAULT flex items-center"> {/* Use theme color */}
                  <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
                  <strong>Email:</strong>&nbsp;<a href="mailto:your.email@example.com" className="text-primary hover:underline">your.email@example.com</a> {/* Use theme color */}
                </p>
                <p className="text-neutral-DEFAULT flex items-center"> {/* Use theme color */}
                  <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg>
                  <strong>Phone:</strong>&nbsp;<a href="tel:+11234567890" className="text-primary hover:underline">+1 (123) 456-7890</a> {/* Use theme color */}
                </p>
                <p className="text-neutral-DEFAULT flex items-center"> {/* Use theme color */}
                  <svg className="w-5 h-5 mr-2 text-primary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014V8H10.55v1.071h.048c.34-.644 1.17-1.328 2.514-1.328 2.69 0 3.187 1.773 3.187 4.08V16.338zM4.485 6.908a2.473 2.473 0 100-4.946 2.473 2.473 0 000 4.946zM5.727 8H3.242v8.338h2.485V8zM18 0H2C.895 0 0 .895 0 2v16c0 1.105.895 2 2 2h16c1.105 0 2-.895 2-2V2c0-1.105-.895-2-2-2z" clipRule="evenodd"></path></svg>
                  <strong>LinkedIn:</strong>&nbsp;<a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">linkedin.com/in/yourprofile</a> {/* Use theme color */}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
