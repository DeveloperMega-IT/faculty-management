// src/components/Header.js
import React from 'react';
import { NavLink as RouterNavLink } from 'react-router-dom'; // Renamed to avoid conflict
import styled from 'styled-components';

const Nav = styled.nav`
  background: ${props => props.theme.headerFooterBg}; /* Using theme variable */
  color: ${props => props.theme.headerFooterText}; /* Using theme variable */
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.15); /* Slightly enhanced shadow */

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 1rem; /* Adjust padding for mobile */
  }
`;

const Logo = styled(RouterNavLink)` /* Changed Link to RouterNavLink for logo */
  font-size: 1.9rem; /* Slightly larger */
  font-weight: bold;
  color: ${props => props.theme.headerFooterText}; /* Using theme variable */
  text-decoration: none;
  font-family: 'Montserrat', sans-serif; /* Consistent with h1-h6 */

  @media (max-width: 768px) {
    margin-bottom: 1rem; /* More space on mobile */
  }
`;

const NavLinksContainer = styled.div`
  display: flex;
  gap: 1.8rem; /* Slightly increased gap */

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    gap: 0.8rem; /* Adjusted gap for mobile */
  }
`;

// Use NavLink from react-router-dom for active styling
const StyledNavLink = styled(RouterNavLink)`
  color: ${props => props.theme.headerFooterText};
  text-decoration: none;
  font-size: 1.1rem;
  padding: 0.6rem 1.2rem; /* Slightly increased padding */
  border-radius: 5px; /* Softer radius */
  transition: background-color 0.3s ease, color 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.primaryColor}; /* Use theme color */
    color: white; /* Ensure text is visible */
    text-decoration: none;
  }

  /* React Router's NavLink adds 'active' class by default */
  &.active {
    background-color: ${props => props.theme.primaryColor};
    color: white;
    box-shadow: 0 0 8px rgba(52, 152, 219, 0.5); /* Glow effect for active link */
  }

  @media (max-width: 768px) {
    width: 100%;
    text-align: left;
    padding: 0.8rem 1.2rem; /* Adjusted padding for mobile */
  }
`;


const Header = () => {
  return (
    <Nav>
      <Logo to="/">Alex Developer</Logo> {/* Updated placeholder name */}
      <NavLinksContainer>
        <StyledNavLink to="/" end>Home</StyledNavLink> {/* `end` prop for exact match on root */}
        <StyledNavLink to="/about">About</StyledNavLink>
        <StyledNavLink to="/projects">Projects</StyledNavLink>
        <StyledNavLink to="/contact">Contact</StyledNavLink>
      </NavLinksContainer>
    </Nav>
  );
};

export default Header;
