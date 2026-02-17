import React from 'react';
import { FaLaptopCode, FaGraduationCap, FaBriefcase } from 'react-icons/fa';
import styled from 'styled-components';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'Tech Solutions Inc.',
      duration: '2022 - Present',
      description: [
        'Developed and maintained responsive web applications using React.js and Next.js',
        'Collaborated with UI/UX designers to implement pixel-perfect designs',
        'Optimized application performance and improved loading times by 40%',
        'Mentored junior developers and conducted code reviews'
      ],
      icon: <FaBriefcase />,
      type: 'work'
    },
    {
      id: 2,
      title: 'Web Development Intern',
      company: 'Digital Creations',
      duration: '2021 - 2022',
      description: [
        'Assisted in developing and maintaining client websites',
        'Implemented new features and fixed bugs in existing applications',
        'Worked with RESTful APIs to fetch and display data',
        'Participated in daily stand-ups and sprint planning meetings'
      ],
      icon: <FaLaptopCode />,
      type: 'internship'
    },
    {
      id: 3,
      title: 'B.Tech in Computer Science',
      company: 'Guru Gobind Singh Indraprastha University',
      duration: '2018 - 2022',
      description: [
        'Specialized in Web Development and Data Structures',
        'Participated in various hackathons and coding competitions',
        'Completed coursework in Algorithms, Database Management, and Web Technologies',
        'Graduated with 8.5 CGPA'
      ],
      icon: <FaGraduationCap />,
      type: 'education'
    }
  ];

  return (
    <ExperienceSection id='experience'>
      <div className='container'>
        <div className='section-title'>
          <h2>Experience & Education</h2>
          <div className='underline'></div>
        </div>
        
        <div className='timeline'>
          {experiences.map((exp) => (
            <div key={exp.id} className={`timeline-item ${exp.type}`}>
              <div className='timeline-icon'>{exp.icon}</div>
              <div className='timeline-content'>
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                <span className='date'>{exp.duration}</span>
                <ul>
                  {exp.description.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ExperienceSection>
  );
};

const ExperienceSection = styled.section`
  background-color: #0a192f;
  color: #fff;
  padding: 10rem 0;
  
  .timeline {
    position: relative;
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem 0;
    
    &::before {
      content: '';
      position: absolute;
      width: 2px;
      background-color: #4b59f7;
      top: 0;
      bottom: 0;
      left: 50%;
      margin-left: -1px;
      
      @media (max-width: 768px) {
        left: 2rem;
      }
    }
  }
  
  .timeline-item {
    padding: 1rem 4rem;
    position: relative;
    width: 50%;
    margin-bottom: 3rem;
    
    @media (max-width: 768px) {
      width: 100%;
      padding-left: 6rem;
      padding-right: 1rem;
    }
    
    &::after {
      content: '';
      position: absolute;
      width: 2rem;
      height: 2rem;
      background-color: #4b59f7;
      border-radius: 50%;
      top: 1.5rem;
      right: -1rem;
      z-index: 1;
      
      @media (max-width: 768px) {
        left: 1rem;
        right: auto;
      }
    }
    
    &.work::after {
      background-color: #4b59f7;
    }
    
    &.internship::after {
      background-color: #4bf7d2;
    }
    
    &.education::after {
      background-color: #f76c6c;
    }
    
    &:nth-child(odd) {
      left: 0;
      
      .timeline-content {
        text-align: right;
        
        @media (max-width: 768px) {
          text-align: left;
        }
      }
    }
    
    &:nth-child(even) {
      left: 50%;
      
      @media (max-width: 768px) {
        left: 0;
      }
    }
  }
  
  .timeline-icon {
    position: absolute;
    width: 5rem;
    height: 5rem;
    background-color: #112240;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 2rem;
    color: #4b59f7;
    right: -2.5rem;
    top: 1rem;
    z-index: 2;
    
    @media (max-width: 768px) {
      left: 0;
      right: auto;
    }
  }
  
  .timeline-content {
    padding: 2rem;
    background-color: #112240;
    border-radius: 0.5rem;
    box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 30px -15px rgba(2, 12, 27, 0.7);
    }
    
    h3 {
      color: #fff;
      font-size: 2.2rem;
      margin-bottom: 0.5rem;
    }
    
    h4 {
      color: #4b59f7;
      font-size: 1.6rem;
      margin-bottom: 1rem;
      font-weight: 500;
    }
    
    .date {
      display: inline-block;
      padding: 0.3rem 1rem;
      background-color: rgba(75, 89, 247, 0.1);
      border-radius: 2rem;
      font-size: 1.2rem;
      margin-bottom: 1.5rem;
      color: #4b59f7;
    }
    
    ul {
      margin-top: 1.5rem;
      
      li {
        position: relative;
        padding-left: 2rem;
        margin-bottom: 0.8rem;
        font-size: 1.4rem;
        color: #8892b0;
        line-height: 1.6;
        
        &::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: #4b59f7;
        }
      }
    }
  }
`;

export default Experience;
