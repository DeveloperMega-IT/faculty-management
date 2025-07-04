// src/components/Header.test.js
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import Header from './Header';

// Mock theme for ThemeProvider, as Header uses theme variables
const mockTheme = {
  headerFooterBg: '#2c3e50',
  headerFooterText: '#ecf0f1',
  primaryColor: '#3498db',
  // Add any other theme properties Header might directly or indirectly consume
};

describe('Header Component', () => {
  test('renders logo with correct text and link', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Router>
          <Header />
        </Router>
      </ThemeProvider>
    );
    const logoElement = screen.getByText(/Alex Developer/i);
    expect(logoElement).toBeInTheDocument();
    expect(logoElement.closest('a')).toHaveAttribute('href', '/');
  });

  test('renders navigation links correctly', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Router>
          <Header />
        </Router>
      </ThemeProvider>
    );
    expect(screen.getByText(/Home/i).closest('a')).toHaveAttribute('href', '/');
    expect(screen.getByText(/About/i).closest('a')).toHaveAttribute('href', '/about');
    expect(screen.getByText(/Projects/i).closest('a')).toHaveAttribute('href', '/projects');
    expect(screen.getByText(/Contact/i).closest('a')).toHaveAttribute('href', '/contact');
  });

  test('applies active class to NavLink based on route', () => {
    // Set current route to '/about' for testing active class
    window.history.pushState({}, 'Test page', '/about');

    render(
      <ThemeProvider theme={mockTheme}>
        <Router>
          <Header />
        </Router>
      </ThemeProvider>
    );

    const aboutLink = screen.getByText(/About/i);
    // NavLink from react-router-dom adds 'active' class
    expect(aboutLink).toHaveClass('active');

    const homeLink = screen.getByText(/Home/i);
    expect(homeLink).not.toHaveClass('active');
  });
});
