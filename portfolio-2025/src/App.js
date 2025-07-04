import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import styled, { createGlobalStyle, ThemeProvider } from 'styled-components';

const theme = {
  primaryColor: '#3498db', // Example primary color
  secondaryColor: '#2ecc71', // Example secondary color
  backgroundColor: '#ffffff', // Light background
  textColor: '#333333', // Dark text
  cardBackgroundColor: '#f9f9f9',
  borderColor: '#eeeeee',
  headerFooterBg: '#2c3e50', // Darker for header/footer
  headerFooterText: '#ecf0f1',
};

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Roboto', sans-serif; /* Using a common Google Font */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: ${props => props.theme.backgroundColor};
    color: ${props => props.theme.textColor};
    line-height: 1.6;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  #root {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Montserrat', sans-serif; /* Different font for headings */
    color: ${props => props.theme.primaryColor};
  }
`;

const MainContent = styled.main`
  flex: 1;
  padding: 1rem 0; /* Add some vertical padding, horizontal will be handled by page containers */
  /* padding-bottom needs to be adjusted if Footer height changes */
`;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <GlobalStyle />
        <Header />
        <MainContent>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </MainContent>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
