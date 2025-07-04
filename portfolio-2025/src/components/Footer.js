// src/components/Footer.js
import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: ${props => props.theme.headerFooterBg}; /* Using theme variable */
  color: ${props => props.theme.headerFooterText}; /* Using theme variable */
  text-align: center;
  padding: 1.5rem 1rem;
  font-size: 0.9rem;
  border-top: 1px solid #444; /* Could also be a theme variable */
`;

const FooterTextContainer = styled.div`
  display: flex;
  flex-direction: column; /* Stack lines on small screens if needed, or keep row */
  align-items: center;
  justify-content: center;
  gap: 0.3rem; /* Reduced gap for tighter text */

  @media (min-width: 768px) {
    flex-direction: row; /* Row layout on larger screens */
    gap: 0.8rem; /* More gap on larger screens */
  }
`;

const FooterText = styled.span`
  /* Individual styling for text parts if needed */
`;

const HeartIcon = styled.span`
  color: #e25555;
  font-size: 1.1rem;
  display: inline-block; /* Ensures proper alignment */
  vertical-align: middle; /* Aligns heart with text */
  margin: 0 0.2rem; /* Small margin around heart */
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterTextContainer>
        <FooterText>&copy; {new Date().getFullYear()} Alex Developer. All rights reserved.</FooterText>
        <FooterText>
          Made with <HeartIcon>❤</HeartIcon> using React & Styled-Components.
        </FooterText>
      </FooterTextContainer>
    </FooterContainer>
  );
};

export default Footer;
