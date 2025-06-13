document.addEventListener('DOMContentLoaded', function () {
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', function () {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                // If the mobile menu is open, close it after clicking a link
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
                // Scroll to section
                const offset = 70; // Height of the navbar
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = targetElement.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Optional: Add a scroll listener to change navbar style
    const navbar = document.querySelector('nav');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('bg-white', 'shadow-md'); // Example: change background and add shadow
                navbar.classList.remove('md:bg-transparent', 'text-white'); // If it starts transparent
            } else {
                navbar.classList.remove('bg-white', 'shadow-md');
                // navbar.classList.add('md:bg-transparent', 'text-white'); // Revert to initial transparent state if applicable
            }
        });
    }

    // Hire Me Modal Functionality
    const hireMeBtn = document.getElementById('hireMeBtn');
    const hireMeModal = document.getElementById('hireMeModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalOkBtn = document.getElementById('modalOkBtn'); // Or any other button inside the modal to close it

    if (hireMeBtn && hireMeModal) {
        hireMeBtn.addEventListener('click', () => {
            hireMeModal.classList.remove('hidden');
        });
    }

    if (closeModalBtn && hireMeModal) {
        closeModalBtn.addEventListener('click', () => {
            hireMeModal.classList.add('hidden');
        });
    }

    if (modalOkBtn && hireMeModal) { // If you have an OK button to close the modal
        modalOkBtn.addEventListener('click', () => {
            hireMeModal.classList.add('hidden');
        });
    }

    // Optional: Close modal if user clicks outside of it
    window.addEventListener('click', (event) => {
        if (event.target === hireMeModal) {
            hireMeModal.classList.add('hidden');
        }
    });
});
