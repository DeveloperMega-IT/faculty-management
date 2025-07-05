// src/pages/About.test.js
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import About from './About';

const mockTheme = {
  primaryColor: '#3498db',
  secondaryColor: '#2ecc71',
  textColor: '#333333',
  cardBackgroundColor: '#f9f9f9',
  // Add other theme properties
};

// No longer mocking ResumeButton as it's removed from this page
// jest.mock('../components/ResumeButton', () => () => <a href="/resume_placeholder.pdf" download>Mocked Resume Button</a>);

describe('About Page', () => {
  test('renders "About Me" heading', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <About />
      </ThemeProvider>
    );
    expect(screen.getByRole('heading', { name: /About Me/i })).toBeInTheDocument();
  });

  test('renders placeholder profile image', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <About />
      </ThemeProvider>
    );
    const profileImage = screen.getByAltText(/Your Name - Profile/i);
    expect(profileImage).toBeInTheDocument();
    expect(profileImage).toHaveAttribute('src', 'https://via.placeholder.com/150/3498db/FFFFFF?Text=Your+Pic');
  });

  test('renders introductory paragraphs', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <About />
      </ThemeProvider>
    );
    expect(screen.getByText(/Hello! I'm Alex Developer/i)).toBeInTheDocument();
    expect(screen.getByText(/With over 5 years of experience/i)).toBeInTheDocument();
  });

  test('renders "Core Competencies & Skills" section with skill items', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <About />
      </ThemeProvider>
    );
    expect(screen.getByRole('heading', { name: /Core Competencies & Skills/i })).toBeInTheDocument();
    expect(screen.getByText('React & Redux')).toBeInTheDocument();
    expect(screen.getByText('Node.js & Express')).toBeInTheDocument();
    // Add more skill checks if necessary
  });

  test('does not render ResumeButton', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <About />
      </ThemeProvider>
    );
    // Check that the mocked text (or any specific ResumeButton identifier) is NOT present
    expect(screen.queryByText(/Mocked Resume Button/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Download Resume/i })).not.toBeInTheDocument();
  });
});
