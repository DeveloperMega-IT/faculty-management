// src/components/PageContainer.test.js
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components'; // PageContainer might indirectly use theme via children
import PageContainer from './PageContainer';

// Mock theme in case children components rely on it
const mockTheme = {
  // Define necessary theme properties if any child component uses them
};

describe('PageContainer Component', () => {
  test('renders children correctly', () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <PageContainer>
          <div data-testid="child-element">Hello World</div>
        </PageContainer>
      </ThemeProvider>
    );
    const childElement = screen.getByTestId('child-element');
    expect(childElement).toBeInTheDocument();
    expect(childElement).toHaveTextContent('Hello World');
  });

  test('applies styled-component classes', () => {
    const { container } = render(
      <ThemeProvider theme={mockTheme}>
        <PageContainer>
          <div>Hello</div>
        </PageContainer>
      </ThemeProvider>
    );
    // Check if the PageContainer div itself has a class (styled-components generate them)
    // This is a less specific test but confirms it's being styled
    expect(container.firstChild).toHaveClass(expect.stringMatching(/sc-/));
  });
});
