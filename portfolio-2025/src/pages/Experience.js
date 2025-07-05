// src/pages/Experience.js
import React from 'react';
import styled from 'styled-components';
import PageContainer from '../components/PageContainer';

const ExperienceWrapper = styled.div`
  h2 {
    text-align: center;
    margin-bottom: 2.5rem;
    font-size: 2.2rem;
  }
`;

const ExperienceTimeline = styled.div`
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 0;

  &::after { /* The timeline vertical line */
    content: '';
    position: absolute;
    width: 4px;
    background-color: ${props => props.theme.primaryColor};
    top: 0;
    bottom: 0;
    left: 50%;
    margin-left: -2px;
    border-radius: 2px;

    @media (max-width: 768px) {
      left: 30px; /* Shift timeline to the left for mobile */
    }
  }
`;

const TimelineItem = styled.div`
  padding: 10px 40px;
  position: relative;
  background-color: inherit;
  width: 50%;

  /* The circles on the timeline */
  &::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    right: -10px;
    background-color: white;
    border: 4px solid ${props => props.theme.secondaryColor};
    top: 28px;
    border-radius: 50%;
    z-index: 1;
  }

  /* Place the item to the left */
  &:nth-child(odd) {
    left: 0;
    padding-right: 70px; /* Space for the circle and line */
     &::after {
      right: -10px; /* Adjust based on circle size */
    }
  }

  /* Place the item to the right */
  &:nth-child(even) {
    left: 50%;
    padding-left: 70px; /* Space for the circle and line */
    &::after {
      left: -10px; /* Adjust based on circle size */
    }
  }

  /* Mobile adjustments */
  @media (max-width: 768px) {
    width: 100%;
    padding-left: 70px; /* Consistent padding from the left timeline */
    padding-right: 25px;
    left: 0% !important; /* Override inline style from even/odd */

    &:nth-child(odd), &:nth-child(even) {
      left: 0; /* Reset left positioning */
       &::after {
        left: 20px; /* Position circle relative to the shifted timeline */
      }
    }
  }
`;

const ExperienceCard = styled.div`
  padding: 1.5rem 2rem;
  background-color: ${props => props.theme.cardBackgroundColor};
  position: relative;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  border: 1px solid ${props => props.theme.borderColor};

  h3 {
    margin-top: 0;
    color: ${props => props.theme.primaryColor};
    font-size: 1.5rem;
  }

  h4 {
    color: ${props => props.theme.secondaryColor};
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    font-style: italic;
  }

  p.duration {
    font-size: 0.9rem;
    color: ${props => props.theme.textColor};
    opacity: 0.7;
    margin-bottom: 1rem;
  }

  ul {
    list-style-type: disc;
    padding-left: 20px;
    margin-top: 0.5rem;
    li {
      margin-bottom: 0.5rem;
      line-height: 1.6;
    }
  }
`;

const experienceData = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Tech Solutions Inc.",
    duration: "Jan 2022 - Present",
    responsibilities: [
      "Led the development of scalable web applications using React, Node.js, and Python.",
      "Mentored junior engineers and conducted code reviews to maintain code quality.",
      "Collaborated with product managers and designers to define project requirements and timelines.",
      "Implemented CI/CD pipelines for automated testing and deployment.",
    ]
  },
  {
    id: 2,
    title: "Software Developer",
    company: "Innovatech Ltd.",
    duration: "Jun 2019 - Dec 2021",
    responsibilities: [
      "Developed and maintained frontend components using Angular and TypeScript.",
      "Worked on backend services with Java Spring Boot.",
      "Participated in Agile ceremonies, including sprint planning and daily stand-ups.",
      "Contributed to database design and optimization (SQL & NoSQL)."
    ]
  },
  {
    id: 3,
    title: "Junior Developer",
    company: "Web Wizards Co.",
    duration: "Aug 2017 - May 2019",
    responsibilities: [
      "Assisted in building responsive websites using HTML, CSS, and JavaScript.",
      "Learned and applied version control (Git) in a team environment.",
      "Provided support for existing web applications and fixed bugs.",
      "Gained experience with various CMS platforms."
    ]
  }
];

const Experience = () => {
  return (
    <PageContainer>
      <ExperienceWrapper>
        <h2>Work Experience</h2>
        <ExperienceTimeline>
          {experienceData.map((exp, index) => (
            <TimelineItem key={exp.id} style={{ animationDelay: `${index * 0.2}s` }}
                          className={index % 2 === 0 ? 'timeline-left' : 'timeline-right'}>
              <ExperienceCard>
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                <p className="duration">{exp.duration}</p>
                <ul>
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i}>{resp}</li>
                  ))}
                </ul>
              </ExperienceCard>
            </TimelineItem>
          ))}
        </ExperienceTimeline>
      </ExperienceWrapper>
    </PageContainer>
  );
};

export default Experience;
