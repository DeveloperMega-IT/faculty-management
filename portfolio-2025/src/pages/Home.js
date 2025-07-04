// src/pages/Home.js
import React from 'react';
import styled from 'styled-components';
import PageContainer from '../components/PageContainer';
import ResumeButton from '../components/ResumeButton'; // Import ResumeButton

const HeroSection = styled.section`
  text-align: center;
  padding: 4rem 1rem;
  background-color: ${props => props.theme.cardBackgroundColor};
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
`;

const Title = styled.h1`
  font-size: 3rem;
  color: ${props => props.theme.primaryColor};
  margin-bottom: 0.5rem;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.3rem;
  color: ${props => props.theme.textColor};
  opacity: 0.8;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem; /* Space between buttons */
  margin-top: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const CTAButton = styled.button`
  background-color: ${props => props.theme.primaryColor};
  color: white;
  border: none;
  padding: 0.8rem 2rem;
  font-size: 1.1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.secondaryColor};
  }
`;


const Home = () => {
  return (
    <PageContainer>
      <HeroSection>
        <Title>Welcome to My Portfolio</Title>
        <Subtitle>Discover my projects, skills, and professional journey.</Subtitle>
        <ButtonContainer>
          <CTAButton onClick={() => window.location.href='/projects'}>
            View My Work
          </CTAButton>
          <ResumeButton />
        </ButtonContainer>
      </HeroSection>
    </PageContainer>
  );
};

export default Home;
