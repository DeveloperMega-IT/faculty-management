# React Portfolio Website

This is a modern, single-page portfolio website for software developers, built with React.js and Tailwind CSS.

## Getting Started

1.  **Clone the repository (or use the provided files).**
2.  **Navigate to the `portfolio-website` directory:**
    ```bash
    cd portfolio-website
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Run the development server:**
    ```bash
    npm start
    ```
    The website will typically be available at `http://localhost:3000`.

## Customization Guide

To personalize this portfolio, you'll need to update several files with your own information.

### 1. Text Content & Images:

*   **`src/components/Navbar.js`**:
    *   Replace `[Your Name]` with your actual name or a logo.
*   **`src/components/sections/Home.js`**:
    *   Update `[Your Name]` in the main heading.
    *   Update placeholder contact details (email, phone, LinkedIn) within the "Hire Me" modal.
*   **`src/components/sections/About.js`**:
    *   Replace the placeholder image URL (`https://via.placeholder.com/200`) with a link to your profile picture.
    *   Update the professional summary and personal hobbies (e.g., `[mention a hobby or two]`).
*   **`src/components/sections/Experience.js`**:
    *   Modify the `experiences` array with your actual work history (company, role, duration, description).
*   **`src/components/sections/Projects.js`**:
    *   Update the `projectsData` array with your projects (title, tech stack, description, GitHub links, live demo links).
        *   Ensure GitHub links are correct (e.g., replace `yourusername`).
        *   Replace `#` for `liveLink` with actual URLs if available.
*   **`src/components/sections/Contact.js`**:
    *   Update placeholder contact details (email, phone, LinkedIn) in the "Get in Touch" section.
    *   To make the contact form functional, you will need to integrate a backend service or an email sending service (e.g., EmailJS, Formspree, or your own backend). The current form only logs data to the console and shows an alert.

### 2. Resume:

*   Place your resume in PDF format inside the `public` folder.
*   Name it `resume.pdf`. If you use a different name, update the link in `src/components/sections/Home.js` within the `handleDownloadResume` function.

### 3. Styling & Theme (Optional):

*   **`tailwind.config.js`**:
    *   You can customize fonts (currently 'Poppins') and the color palette (primary, secondary, accent, neutral shades).
*   **`src/index.css`**:
    *   Global styles and font imports are here.
*   **Component-specific styling**:
    *   Tailwind CSS utility classes are used throughout the components. You can modify these directly to change the appearance.

### 4. Title & Favicon:

*   **`public/index.html`**:
    *   Update the `<title>React App</title>` to your desired page title (e.g., "John Doe - Software Developer").
*   **`public/manifest.json`**:
    *   Update `short_name` and `name`.
*   **Favicon**:
    *   Replace `public/favicon.ico` and other logo files (`logo192.png`, `logo512.png`) with your own.

## Building for Production

When you're ready to deploy:

```bash
npm run build
```
This command creates a `build` folder with optimized static assets for your website.

---

Happy customizing!
