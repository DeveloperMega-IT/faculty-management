// src/pages/Experience.test.js
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import Experience from './Experience';

const mockTheme = {
  primaryColor: '#3498db',
  secondaryColor: '#2ecc71',
  textColor: '#333333',
  cardBackgroundColor: '#f9f9f9',
  borderColor: '#eeeeee',
  // Add other theme properties as needed by the component or its children
};

describe('Experience Page', () => {
  test('renders "Work Experience" heading', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Experience />
      </ThemeProvider>
    );
    expect(screen.getByRole('heading', { name: /Work Experience/i })).toBeInTheDocument();
  });

  test('renders experience items with titles, companies, and durations', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Experience />
      </ThemeProvider>
    );

    // Check for first placeholder experience item
    expect(screen.getByText(/Senior Software Engineer/i)).toBeInTheDocument();
    expect(screen.getByText(/Tech Solutions Inc./i)).toBeInTheDocument();
    expect(screen.getByText(/Jan 2022 - Present/i)).toBeInTheDocument();
    expect(screen.getByText(/Led the development of scalable web applications/i)).toBeInTheDocument();

    // Check for second placeholder experience item
    expect(screen.getByText(/Software Developer/i)).toBeInTheDocument();
    expect(screen.getByText(/Innovatech Ltd./i)).toBeInTheDocument();
    expect(screen.getByText(/Jun 2019 - Dec 2021/i)).toBeInTheDocument();
    expect(screen.getByText(/Developed and maintained frontend components using Angular/i)).toBeInTheDocument();

    // Check for third placeholder experience item
    expect(screen.getByText(/Junior Developer/i)).toBeInTheDocument();
    expect(screen.getByText(/Web Wizards Co./i)).toBeInTheDocument();
    expect(screen.getByText(/Aug 2017 - May 2019/i)).toBeInTheDocument();
    expect(screen.getByText(/Assisted in building responsive websites using HTML, CSS, and JavaScript./i)).toBeInTheDocument();
  });

  test('renders responsibilities for each experience item', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Experience />
      </ThemeProvider>
    );
    // Example check for a responsibility from the first item
    expect(screen.getByText(/Mentored junior engineers and conducted code reviews/i)).toBeInTheDocument();
    // Example check for a responsibility from the second item
    expect(screen.getByText(/Participated in Agile ceremonies/i)).toBeInTheDocument();
  });
});
