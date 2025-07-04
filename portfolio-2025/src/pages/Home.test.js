// src/pages/Home.test.js
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import Home from './Home';

// Mock theme and any other props Home page might need
const mockTheme = {
  primaryColor: '#3498db',
  secondaryColor: '#2ecc71',
  textColor: '#333333',
  cardBackgroundColor: '#f9f9f9',
  // Add other theme properties used by Home or its children (like ResumeButton)
};

// Mock ResumeButton to simplify Home page test
jest.mock('../components/ResumeButton', () => () => <a href="/resume_placeholder.pdf" download>Mocked Resume Button</a>);

describe('Home Page', () => {
  test('renders welcome title and subtitle', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Router> {/* Needed if CTAButton uses window.location or Link */}
          <Home />
        </Router>
      </ThemeProvider>
    );
    expect(screen.getByText(/Welcome to My Portfolio/i)).toBeInTheDocument();
    expect(screen.getByText(/Discover my projects, skills, and professional journey./i)).toBeInTheDocument();
  });

  test('renders CTA button and mocked ResumeButton', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Router>
          <Home />
        </Router>
      </ThemeProvider>
    );
    expect(screen.getByRole('button', { name: /View My Work/i })).toBeInTheDocument();
    expect(screen.getByText(/Mocked Resume Button/i)).toBeInTheDocument();
  });
});
