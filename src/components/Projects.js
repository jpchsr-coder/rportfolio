import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import styled from 'styled-components';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      description: 'A full-stack e-commerce platform with user authentication, product catalog, shopping cart, and payment integration.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/username/ecommerce-platform',
      demo: 'https://ecommerce-demo.com',
      image: 'https://via.placeholder.com/600x400/0a192f/4b59f7?text=E-commerce+Platform'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop interface, and team collaboration features.',
      tags: ['React', 'Firebase', 'Redux', 'Material-UI'],
      github: 'https://github.com/username/task-management-app',
      demo: 'https://task-manager-demo.com',
      image: 'https://dribbble.com/shots/5279698-Task-Manager-icon-logo-concept'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A weather application that displays current weather conditions and forecasts using a weather API with location detection.',
      tags: ['JavaScript', 'OpenWeather API', 'CSS3', 'HTML5'],
      github: 'https://github.com/username/weather-dashboard',
      demo: 'https://weather-demo.com',
      image: 'https://via.placeholder.com/600x400/0a192f/4b59f7?text=Weather+Dashboard'
    },
    {
      id: 4,
      title: 'Recipe Finder',
      description: 'A recipe search application that allows users to find recipes based on ingredients, dietary restrictions, and meal types.',
      tags: ['React', 'Edamam API', 'Context API', 'Styled Components'],
      github: 'https://github.com/username/recipe-finder',
      demo: 'https://recipe-finder-demo.com',
      image: 'https://via.placeholder.com/600x400/0a192f/4b59f7?text=Recipe+Finder'
    }
  ];

  return (
    <ProjectsSection id='projects'>
      <div className='container'>
        <div className='section-title'>
          <h2>My Projects</h2>
          <div className='underline'></div>
        </div>
        
        <div className='projects-grid'>
          {projects.map((project) => (
            <ProjectCard key={project.id} className='project-card'>
              <div className='project-image'>
                <img src={project.image} alt={project.title} />
                <div className='project-links'>
                  {project.github && (
                    <a 
                      href={project.github} 
                      target='_blank' 
                      rel='noopener noreferrer'
                      aria-label='GitHub Repository'
                    >
                      <FaGithub />
                    </a>
                  )}
                  {project.demo && (
                    <a 
                      href={project.demo} 
                      target='_blank' 
                      rel='noopener noreferrer'
                      aria-label='Live Demo'
                    >
                      <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </div>
              <div className='project-content'>
                <h3>{project.title}</h3>
                <div className='project-description'>
                  <p>{project.description}</p>
                </div>
                <div className='project-tags'>
                  {project.tags.map((tag, index) => (
                    <span key={index} className='tag'>{tag}</span>
                  ))}
                </div>
              </div>
            </ProjectCard>
          ))}
        </div>
      </div>
    </ProjectsSection>
  );
};

const ProjectsSection = styled.section`
  background-color: #0a192f;
  color: #fff;
  padding: 10rem 0;
  
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 3rem;
    margin-top: 5rem;
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }
`;

const ProjectCard = styled.div`
  background-color: #112240;
  border-radius: 0.5rem;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 30px -15px rgba(2, 12, 27, 0.7);
    
    .project-image img {
      transform: scale(1.05);
    }
    
    .project-links {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .project-image {
    position: relative;
    height: 200px;
    overflow: hidden;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    
    .project-links {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(10, 25, 47, 0.85);
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2rem;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.3s ease;
      
      a {
        color: #fff;
        font-size: 2.5rem;
        transition: all 0.3s ease;
        
        &:hover {
          color: #4b59f7;
          transform: translateY(-3px);
        }
      }
    }
  }
  
  .project-content {
    padding: 2.5rem;
    
    h3 {
      color: #fff;
      font-size: 2.2rem;
      margin-bottom: 1.5rem;
    }
    
    .project-description {
      margin-bottom: 2rem;
      
      p {
        color: #8892b0;
        font-size: 1.5rem;
        line-height: 1.6;
      }
    }
    
    .project-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      
      .tag {
        background-color: rgba(75, 89, 247, 0.1);
        color: #4b59f7;
        padding: 0.5rem 1.2rem;
        border-radius: 2rem;
        font-size: 1.2rem;
        font-weight: 500;
      }
    }
  }
`;

export default Projects;
