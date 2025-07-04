// src/components/PageContainer.js
import styled from 'styled-components';

const PageContainer = styled.div`
  width: 100%;
  max-width: 1200px; /* Max width for content */
  margin: 0 auto; /* Center the container */
  padding: 2rem; /* Padding inside the container */

  @media (max-width: 768px) {
    padding: 1rem; /* Less padding on smaller screens */
  }
`;

export default PageContainer;
