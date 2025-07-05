// src/pages/About.js
import React from 'react';
import styled from 'styled-components';
import PageContainer from '../components/PageContainer';
// import ResumeButton from '../components/ResumeButton'; // Removed ResumeButton import

const AboutSection = styled.section`
  background-color: ${props => props.theme.cardBackgroundColor};
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
  line-height: 1.8;

  h2 {
    margin-top: 0;
    border-bottom: 2px solid ${props => props.theme.primaryColor};
    padding-bottom: 0.5rem;
    display: inline-block;
    margin-bottom: 1.5rem;
  }

  p {
    margin-bottom: 1rem;
    color: ${props => props.theme.textColor};
    opacity: 0.9;
  }
`;

const ProfileImage = styled.img`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  float: left;
  margin-right: 1.5rem;
  margin-bottom: 1rem;
  border: 3px solid ${props => props.theme.primaryColor};

  @media (max-width: 768px) {
    float: none;
    display: block;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 1.5rem;
  }
`;

const SkillsSection = styled.div`
  margin-top: 2rem;
  margin-bottom: 2rem;
  clear: both; /* Clear float for skills section */

  h3 {
    color: ${props => props.theme.secondaryColor};
    border-bottom: 1px solid ${props => props.theme.secondaryColor};
    padding-bottom: 0.3rem;
    display: inline-block;
  }
`;

const SkillList = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem; /* Increased gap */
`;

const SkillItem = styled.li`
  background-color: ${props => props.theme.primaryColor};
  color: white;
  padding: 0.5rem 1rem; /* Increased padding */
  border-radius: 20px; /* Pill shape */
  font-size: 0.95rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const About = () => {
  return (
    <PageContainer>
      <AboutSection>
        <h2>About Me</h2>
        {/* Placeholder for profile image. You can replace 'https://via.placeholder.com/150' with your image URL or import a local image. */}
        <ProfileImage src="https://via.placeholder.com/150/3498db/FFFFFF?Text=Your+Pic" alt="Your Name - Profile" />
        <p>
          Hello! I'm Alex Developer, a passionate and dedicated Full Stack Developer
          with a keen interest in building innovative web applications and user-friendly interfaces. I enjoy creating
          meaningful and impactful solutions that blend cutting-edge technology with seamless user experiences.
        </p>
        <p>
          With over 5 years of experience in the tech industry, I've had the opportunity to work on diverse projects,
          from dynamic e-commerce platforms to robust data visualization tools. Collaborating with talented individuals
          has significantly shaped my skills in both frontend and backend development. I'm always eager to learn new
          technologies and take on challenging opportunities that push the boundaries of my knowledge.
        </p>
        <p>
          When I'm not immersed in code or exploring new tech trends, I enjoy hiking in nature,
          photography, and contributing to open-source projects.
        </p>
        <SkillsSection>
          <h3>Core Competencies & Skills:</h3>
          <SkillList>
            <SkillItem>React & Redux</SkillItem>
            <SkillItem>Node.js & Express</SkillItem>
            <SkillItem>JavaScript (ESNext)</SkillItem>
            <SkillItem>Python (Django/Flask)</SkillItem>
            <SkillItem>SQL & NoSQL Databases</SkillItem>
            <SkillItem>RESTful APIs & GraphQL</SkillItem>
            <SkillItem>Docker & Kubernetes</SkillItem>
            <SkillItem>AWS/Azure Cloud Services</SkillItem>
            <SkillItem>Agile Methodologies</SkillItem>
            <SkillItem>UI/UX Principles</SkillItem>
            <SkillItem>Version Control (Git)</SkillItem>
            <SkillItem>Responsive Web Design</SkillItem>
          </SkillList>
        </SkillsSection>
        {/* <ResumeButton filePath="/resume_placeholder.pdf" /> Removed ResumeButton from here */}
      </AboutSection>
    </PageContainer>
  );
};

export default About;
