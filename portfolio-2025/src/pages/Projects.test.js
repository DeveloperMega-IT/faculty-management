// src/pages/Projects.test.js
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import Projects from './Projects';

const mockTheme = {
  primaryColor: '#3498db',
  secondaryColor: '#2ecc71',
  textColor: '#333333',
  cardBackgroundColor: '#f9f9f9',
  borderColor: '#eeeeee',
  // Add other theme properties
};

// No longer mocking ResumeButton as it's removed
// jest.mock('../components/ResumeButton', () => () => <a href="/resume_placeholder.pdf" download>Mocked Resume Button</a>);

describe('Projects Page', () => {
  test('renders "Featured Projects" heading', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Projects />
      </ThemeProvider>
    );
    expect(screen.getByRole('heading', { name: /Featured Projects/i })).toBeInTheDocument();
  });

  test('renders project cards with titles and descriptions', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Projects />
      </ThemeProvider>
    );
    expect(screen.getByText(/Project Alpha: Web Application/i)).toBeInTheDocument();
    expect(screen.getByText(/A comprehensive web application developed using the MERN stack/i)).toBeInTheDocument();

    expect(screen.getByText(/Project Beta: Mobile App/i)).toBeInTheDocument();
    expect(screen.getByText(/A cross-platform mobile application built with React Native and Firebase./i)).toBeInTheDocument();

    expect(screen.getByText(/Project Gamma: Data Visualization Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/An interactive data visualization dashboard created with D3.js/i)).toBeInTheDocument();
  });

  test('renders image placeholders for projects', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Projects />
      </ThemeProvider>
    );
    expect(screen.getByText('Project Alpha Screenshot')).toBeInTheDocument();
    expect(screen.getByText('Project Beta Screenshot')).toBeInTheDocument();
    expect(screen.getByText('Project Gamma Screenshot')).toBeInTheDocument();
  });

  test('does not render ResumeButton', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Projects />
      </ThemeProvider>
    );
    expect(screen.queryByText(/Mocked Resume Button/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Download Resume/i })).not.toBeInTheDocument();
  });

  // Note: Testing for actual links (View Live, View Code) would require projects
  // to have non-"N/A" links in the placeholder data, or more complex mocking.
  // For now, we confirm the project data itself is rendered.
});
