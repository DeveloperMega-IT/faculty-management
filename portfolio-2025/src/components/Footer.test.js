// src/components/Footer.test.js
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import Footer from './Footer';

// Mock theme for ThemeProvider
const mockTheme = {
  headerFooterBg: '#2c3e50',
  headerFooterText: '#ecf0f1',
  // Add any other theme properties Footer might consume
};

describe('Footer Component', () => {
  test('renders copyright text with current year and name', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Footer />
      </ThemeProvider>
    );
    const currentYear = new Date().getFullYear();
    const copyrightText = screen.getByText(`© ${currentYear} Alex Developer. All rights reserved.`);
    expect(copyrightText).toBeInTheDocument();
  });

  test('renders "Made with" text', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Footer />
      </ThemeProvider>
    );
    // Using a regex to be flexible with surrounding elements/spacing
    const madeWithText = screen.getByText(/Made with/i);
    expect(madeWithText).toBeInTheDocument();
    expect(screen.getByText(/using React & Styled-Components/i)).toBeInTheDocument();
  });

  test('renders heart icon', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Footer />
      </ThemeProvider>
    );
    const heartIcon = screen.getByText('❤');
    expect(heartIcon).toBeInTheDocument();
  });
});
