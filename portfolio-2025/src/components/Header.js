// src/components/Header.js
import React from 'react';
import { NavLink as RouterNavLink } from 'react-router-dom';
import styled from 'styled-components';

const Nav = styled.nav`
  background: ${props => props.theme.headerFooterBg};
  color: ${props => props.theme.headerFooterText};
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.15);

  @media (max-width: 860px) { /* Adjusted breakpoint for more links */
    flex-direction: column;
    align-items: flex-start;
    padding: 1rem;
  }
`;

const Logo = styled(RouterNavLink)`
  font-size: 1.9rem;
  font-weight: bold;
  color: ${props => props.theme.headerFooterText};
  text-decoration: none;
  font-family: 'Montserrat', sans-serif;

  @media (max-width: 860px) { /* Adjusted breakpoint */
    margin-bottom: 1rem;
  }
`;

const NavLinksContainer = styled.div`
  display: flex;
  gap: 1.5rem; /* Adjusted gap for more links */

  @media (max-width: 860px) { /* Adjusted breakpoint */
    flex-direction: column;
    width: 100%;
    gap: 0.7rem; /* Adjusted gap for mobile */
  }
`;

const StyledNavLink = styled(RouterNavLink)`
  color: ${props => props.theme.headerFooterText};
  text-decoration: none;
  font-size: 1.05rem; /* Slightly adjusted font size */
  padding: 0.6rem 1.1rem; /* Slightly adjusted padding */
  border-radius: 5px;
  transition: background-color 0.3s ease, color 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.primaryColor};
    color: white;
    text-decoration: none;
  }

  &.active {
    background-color: ${props => props.theme.primaryColor};
    color: white;
    box-shadow: 0 0 8px rgba(52, 152, 219, 0.5);
  }

  @media (max-width: 860px) { /* Adjusted breakpoint */
    width: 100%;
    text-align: left;
    padding: 0.8rem 1.1rem; /* Adjusted padding for mobile */
  }
`;


const Header = () => {
  return (
    <Nav>
      <Logo to="/">Alex Developer</Logo>
      <NavLinksContainer>
        <StyledNavLink to="/" end>Home</StyledNavLink>
        <StyledNavLink to="/about">About</StyledNavLink>
        <StyledNavLink to="/projects">Projects</StyledNavLink>
        <StyledNavLink to="/experience">Experience</StyledNavLink> {/* Added Experience link */}
        <StyledNavLink to="/contact">Contact</StyledNavLink>
      </NavLinksContainer>
    </Nav>
  );
};

export default Header;
