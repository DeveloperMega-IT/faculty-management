// src/pages/Contact.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import Contact from './Contact';

const mockTheme = {
  primaryColor: '#3498db',
  secondaryColor: '#2ecc71',
  textColor: '#333333',
  cardBackgroundColor: '#f9f9f9',
  borderColor: '#eeeeee',
  // Add other theme properties
};

// No longer mocking ResumeButton
// jest.mock('../components/ResumeButton', () => () => <a href="/resume_placeholder.pdf" download>Mocked Resume Button</a>);
global.alert = jest.fn();

describe('Contact Page', () => {
  beforeEach(() => {
    global.alert.mockClear();
  });

  test('renders "Let\'s Connect!" heading and introductory text', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Contact />
      </ThemeProvider>
    );
    expect(screen.getByRole('heading', { name: /Let's Connect!/i })).toBeInTheDocument();
    expect(screen.getByText(/Have a project in mind, a question, or just want to say hi?/i)).toBeInTheDocument();
  });

  test('renders form elements', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Contact />
      </ThemeProvider>
    );
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Your Message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Send Message/i })).toBeInTheDocument();
  });

  test('renders social media links section', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Contact />
      </ThemeProvider>
    );
    expect(screen.getByRole('heading', { name: /Find me on:/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /LinkedIn Profile/i })).toHaveAttribute('href', 'https://linkedin.com/in/yourprofile');
    expect(screen.getByRole('link', { name: /GitHub Profile/i })).toHaveAttribute('href', 'https://github.com/yourusername');
    expect(screen.getByRole('link', { name: /Twitter Profile/i })).toHaveAttribute('href', 'https://twitter.com/yourusername');
  });

  test('does not render ResumeButton', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Contact />
      </ThemeProvider>
    );
    expect(screen.queryByText(/Mocked Resume Button/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Download Resume/i })).not.toBeInTheDocument();
  });

  test('form submission shows alert and resets form (placeholder behavior)', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <Contact />
      </ThemeProvider>
    );

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Test User' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/Your Message/i), { target: { value: 'Hello there!' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    expect(global.alert).toHaveBeenCalledTimes(1);
    expect(global.alert).toHaveBeenCalledWith(expect.stringContaining("This is a placeholder form"));

    expect(screen.getByLabelText(/Full Name/i).value).toBe('');
    expect(screen.getByLabelText(/Email Address/i).value).toBe('');
    expect(screen.getByLabelText(/Your Message/i).value).toBe('');
  });
});
