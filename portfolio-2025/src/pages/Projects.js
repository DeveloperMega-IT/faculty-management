// src/pages/Projects.js
import React from 'react';
import styled from 'styled-components';
import PageContainer from '../components/PageContainer';
import ResumeButton from '../components/ResumeButton';

const ProjectsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;

  h2 {
    margin: 0;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;

    h2 {
      margin-bottom: 0.5rem;
    }
    a[download] {
      margin-top: 0;
    }
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); /* Slightly larger minmax */
  gap: 2rem;
`;

const ProjectCard = styled.div`
  background-color: ${props => props.theme.cardBackgroundColor};
  border: 1px solid ${props => props.theme.borderColor};
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08); /* Slightly enhanced shadow */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;


  &:hover {
    transform: translateY(-8px); /* More pronounced hover effect */
    box-shadow: 0 8px 16px rgba(0,0,0,0.12);
  }

  h3 {
    margin-top: 0;
    color: ${props => props.theme.primaryColor};
    font-size: 1.4rem; /* Slightly larger title */
    margin-bottom: 0.75rem;
  }

  p {
    font-size: 1rem; /* Standardized paragraph font size */
    line-height: 1.7; /* Improved readability */
    color: ${props => props.theme.textColor};
    opacity: 0.85;
    margin-bottom: 1.5rem; /* More space before links */
    flex-grow: 1;
  }
`;

const ProjectImagePlaceholder = styled.div`
  height: 180px;
  background-color: #e0e0e0;
  border-radius: 4px;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #757575;
  font-style: italic;
`;

const ProjectLinksContainer = styled.div`
  margin-top: auto;
  display: flex; /* Align links in a row */
  gap: 1rem; /* Space between links */
`;


const ProjectLink = styled.a`
  display: inline-block;
  padding: 0.5rem 1rem; /* Add padding to make it more button-like */
  background-color: ${props => props.theme.secondaryColor};
  color: white;
  text-decoration: none;
  font-weight: bold;
  border-radius: 4px;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.primaryColor}; /* Darken on hover */
    text-decoration: none;
  }
`;

const Projects = () => {
  const projectData = [
    {
      id: 1,
      title: "Project Alpha: Web Application",
      description: "A comprehensive web application developed using the MERN stack (MongoDB, Express.js, React, Node.js). Features include user authentication, real-time data updates, and a responsive design for optimal viewing on all devices. Focused on scalability and performance.",
      imagePlaceholder: "Project Alpha Screenshot",
      liveLink: "N/A",
      repoLink: "N/A"
    },
    {
      id: 2,
      title: "Project Beta: Mobile App",
      description: "A cross-platform mobile application built with React Native and Firebase. It offers intuitive task management capabilities, push notifications, and offline data synchronization. Designed with a user-centric approach to enhance productivity.",
      imagePlaceholder: "Project Beta Screenshot",
      liveLink: "N/A",
      repoLink: "N/A"
    },
    {
      id: 3,
      title: "Project Gamma: Data Visualization Dashboard",
      description: "An interactive data visualization dashboard created with D3.js and a Python (Flask) backend. It processes large datasets to provide insightful charts and graphs, aiding in data-driven decision-making. Features customizable reports and filtering options.",
      imagePlaceholder: "Project Gamma Screenshot",
      liveLink: "N/A",
      repoLink: "N/A"
    }
  ];

  return (
    <PageContainer>
      <ProjectsHeader>
        <h2>Featured Projects</h2>
        <ResumeButton filePath="/resume_placeholder.pdf" />
      </ProjectsHeader>
      <ProjectsGrid>
        {projectData.map(project => (
          <ProjectCard key={project.id}>
            <div>
              <ProjectImagePlaceholder>{project.imagePlaceholder || "Project Image"}</ProjectImagePlaceholder>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <ProjectLinksContainer>
              {project.liveLink && project.liveLink.toLowerCase() !== "n/a" &&
                <ProjectLink href={project.liveLink} target="_blank" rel="noopener noreferrer">
                  View Live
                </ProjectLink>
              }
              {project.repoLink && project.repoLink.toLowerCase() !== "n/a" &&
                <ProjectLink href={project.repoLink} target="_blank" rel="noopener noreferrer">
                  View Code
                </ProjectLink>
              }
            </ProjectLinksContainer>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </PageContainer>
  );
};

export default Projects;
