// src/components/ResumeButton.js
import React from 'react';
import styled from 'styled-components';

const Button = styled.a`
  display: inline-block;
  padding: 0.8rem 1.8rem; /* Slightly larger padding */
  background-color: ${props => props.theme.secondaryColor};
  color: white;
  border: none;
  border-radius: 6px; /* Softer radius */
  text-decoration: none;
  font-size: 1.05rem; /* Slightly larger font */
  font-weight: bold;
  text-align: center;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease, box-shadow 0.2s ease;
  margin-top: 1rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);

  &:hover {
    background-color: ${props => props.theme.primaryColor};
    transform: translateY(-3px); /* More pronounced hover effect */
    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  }

  &:active {
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  svg {
    margin-right: 0.6rem; /* More space for icon */
    vertical-align: middle;
    width: 18px; /* Slightly larger icon */
    height: 18px; /* Slightly larger icon */
  }
`;

// Default filePath points to a placeholder. User should replace this or provide the prop.
const ResumeButton = ({ filePath = "/resume_placeholder.pdf", downloadName = "AlexDeveloper_Resume.pdf" }) => {
  return (
    <Button href={filePath} download={downloadName}>
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
        <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
        <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
      </svg>
      Download Resume
    </Button>
  );
};

export default ResumeButton;
