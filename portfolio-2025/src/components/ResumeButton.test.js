// src/components/ResumeButton.test.js
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import ResumeButton from './ResumeButton';

// Mock theme
const mockTheme = {
  primaryColor: '#3498db',
  secondaryColor: '#2ecc71',
};

describe('ResumeButton Component', () => {
  test('renders with default props', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <ResumeButton />
      </ThemeProvider>
    );
    const buttonElement = screen.getByRole('link', { name: /Download Resume/i });
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveAttribute('href', '/resume_placeholder.pdf');
    expect(buttonElement).toHaveAttribute('download', 'AlexDeveloper_Resume.pdf');
  });

  test('renders with custom filePath and downloadName props', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <ResumeButton filePath="/custom_resume.pdf" downloadName="MyCustom_CV.pdf" />
      </ThemeProvider>
    );
    const buttonElement = screen.getByRole('link', { name: /Download Resume/i });
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveAttribute('href', '/custom_resume.pdf');
    expect(buttonElement).toHaveAttribute('download', 'MyCustom_CV.pdf');
  });

  test('contains an SVG icon', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <ResumeButton />
      </ThemeProvider>
    );
    const buttonElement = screen.getByRole('link', { name: /Download Resume/i });
    const svgElement = buttonElement.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
  });
});
