// src/pages/Contact.js
import React from 'react';
import styled from 'styled-components';
import PageContainer from '../components/PageContainer';
import ResumeButton from '../components/ResumeButton';

const ContactWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.5rem; /* Increased gap */
`;

const ContactSection = styled.section`
  background-color: ${props => props.theme.cardBackgroundColor};
  padding: 2.5rem; /* Increased padding */
  border-radius: 12px; /* Softer radius */
  box-shadow: 0 6px 18px rgba(0,0,0,0.08); /* Softer shadow */
  max-width: 700px;
  width: 100%;

  h2 {
    text-align: center;
    margin-top: 0;
    margin-bottom: 2rem; /* More space below title */
    font-size: 2rem; /* Larger title */
  }
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem; /* Increased gap between form elements */
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  margin-bottom: 0.6rem; /* More space for label */
  font-weight: bold;
  color: ${props => props.theme.textColor};
  opacity: 0.9;
  font-size: 0.95rem;
`;

const Input = styled.input`
  padding: 0.9rem 1rem; /* Increased padding */
  border: 1px solid ${props => props.theme.borderColor};
  border-radius: 6px; /* Softer radius */
  font-size: 1rem;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primaryColor};
    box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2); /* Focus ring */
  }
`;

const TextArea = styled.textarea`
  padding: 0.9rem 1rem; /* Increased padding */
  border: 1px solid ${props => props.theme.borderColor};
  border-radius: 6px; /* Softer radius */
  min-height: 160px; /* Slightly taller */
  font-size: 1rem;
  resize: vertical;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primaryColor};
    box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2); /* Focus ring */
  }
`;

const SubmitButton = styled.button`
  padding: 1rem 1.8rem; /* Larger button */
  background-color: ${props => props.theme.primaryColor};
  color: white;
  border: none;
  border-radius: 6px; /* Softer radius */
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: bold;
  transition: background-color 0.3s ease, transform 0.2s ease;
  margin-top: 0.8rem;

  &:hover {
    background-color: ${props => props.theme.secondaryColor};
    transform: translateY(-2px);
  }
  &:active {
    transform: translateY(0);
  }
`;

const SocialLinksSection = styled.div`
  text-align: center;
  margin-top: 2.5rem; /* Increased margin */
  padding-top: 1.5rem; /* Add padding for separation */
  border-top: 1px solid ${props => props.theme.borderColor}; /* Separator line */

  h3 {
    color: ${props => props.theme.textColor};
    opacity: 0.8;
    margin-bottom: 1.5rem; /* Increased margin */
    font-size: 1.3rem; /* Slightly larger */
  }
`;

const SocialLink = styled.a`
  margin: 0 1rem; /* Increased margin */
  color: ${props => props.theme.primaryColor};
  text-decoration: none;
  font-size: 1.8rem; /* Larger icons if using icon fonts, or adjust as needed */
  transition: color 0.3s ease, transform 0.2s ease;

  &:hover {
    color: ${props => props.theme.secondaryColor};
    transform: scale(1.1);
  }
`;


const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! This is a placeholder form and does not send emails yet. Please replace with a real form submission service like Formspree, Netlify Forms, or a custom backend.");
    e.target.reset();
  };

  return (
    <PageContainer>
      <ContactWrapper>
        <ContactSection>
          <h2>Let's Connect!</h2>
          <p style={{textAlign: 'center', marginBottom: '2.5rem', opacity: 0.85, fontSize: '1.05rem'}}>
            Have a project in mind, a question, or just want to say hi? Feel free to reach out.
            I'm always open to discussing new opportunities and collaborations.
          </p>
          <ContactForm onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="name">Full Name</Label>
              <Input type="text" id="name" name="name" placeholder="e.g., Alex Developer" required />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="email">Email Address</Label>
              <Input type="email" id="email" name="email" placeholder="e.g., alex.dev@example.com" required />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="message">Your Message</Label>
              <TextArea id="message" name="message" placeholder="Tell me about your project or inquiry..." required />
            </FormGroup>
            <SubmitButton type="submit">Send Message</SubmitButton>
          </ContactForm>
          <SocialLinksSection>
            <h3>Find me on:</h3>
            {/* Replace # with your actual social media links.
                For actual icons, you would use an icon library like react-icons:
                import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
                <SocialLink href="#"><FaLinkedin /></SocialLink>
            */}
            <SocialLink href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
              LinkedIn
            </SocialLink>
            <SocialLink href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
              GitHub
            </SocialLink>
            <SocialLink href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="Twitter Profile">
              Twitter
            </SocialLink>
          </SocialLinksSection>
        </ContactSection>
        <ResumeButton filePath="/resume_placeholder.pdf" />
      </ContactWrapper>
    </PageContainer>
  );
};

export default Contact;
