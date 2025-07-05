// src/components/Header.test.js
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import Header from './Header';

const mockTheme = {
  headerFooterBg: '#2c3e50',
  headerFooterText: '#ecf0f1',
  primaryColor: '#3498db',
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

  test('renders all navigation links correctly including Experience', () => {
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
    expect(screen.getByText(/Experience/i).closest('a')).toHaveAttribute('href', '/experience'); // Added check for Experience
    expect(screen.getByText(/Contact/i).closest('a')).toHaveAttribute('href', '/contact');
  });

  test('applies active class to NavLink based on route (e.g., Experience page)', () => {
    window.history.pushState({}, 'Test page', '/experience'); // Set current route to /experience

    render(
      <ThemeProvider theme={mockTheme}>
        <Router>
          <Header />
        </Router>
      </ThemeProvider>
    );

    const experienceLink = screen.getByText(/Experience/i);
    expect(experienceLink).toHaveClass('active');

    const homeLink = screen.getByText(/Home/i);
    expect(homeLink).not.toHaveClass('active');

    const aboutLink = screen.getByText(/About/i);
    expect(aboutLink).not.toHaveClass('active');
  });
});
