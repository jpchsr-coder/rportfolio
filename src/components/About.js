import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section id='about' className='about'>
      <div className='container'>
        <div className='section-title'>
          <h2>About Me</h2>
          <div className='underline'></div>
        </div>
        
        <div className='about-content'>
          <div className='about-text'>
            <p>
              Hello! I'm Rahul Kumar, a passionate Frontend Developer with expertise in building exceptional digital experiences. 
              I have a strong foundation in web development and a keen eye for design, allowing me to create beautiful and 
              functional websites and applications.
            </p>
            <p>
              My journey in web development started with a curiosity about how things work on the internet. 
              Since then, I've been on a continuous learning path, mastering various technologies and frameworks 
              to build responsive and user-friendly applications.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
              or sharing my knowledge with the developer community. I'm always excited to work on challenging 
              projects that push me out of my comfort zone.
            </p>
            
            <div className='about-info'>
              <div className='info-item'>
                <span className='info-label'>Name:</span>
                <span className='info-value'>Rahul Kumar</span>
              </div>
              <div className='info-item'>
                <span className='info-label'>Email:</span>
                <span className='info-value'>rahul@example.com</span>
              </div>
              <div className='info-item'>
                <span className='info-label'>Experience:</span>
                <span className='info-value'>2+ Years</span>
              </div>
              <div className='info-item'>
                <span className='info-label'>Location:</span>
                <span className='info-value'>Delhi, India</span>
              </div>
            </div>
          </div>
          
          <div className='skills'>
            <h3>My Skills</h3>
            <div className='skills-container'>
              <div className='skill-item'>
                <div className='skill-info'>
                  <span>HTML5 & CSS3</span>
                  <span>90%</span>
                </div>
                <div className='progress-bar'>
                  <div className='progress' style={{ width: '90%' }}></div>
                </div>
              </div>
              
              <div className='skill-item'>
                <div className='skill-info'>
                  <span>JavaScript (ES6+)</span>
                  <span>85%</span>
                </div>
                <div className='progress-bar'>
                  <div className='progress' style={{ width: '85%' }}></div>
                </div>
              </div>
              
              <div className='skill-item'>
                <div className='skill-info'>
                  <span>React.js</span>
                  <span>80%</span>
                </div>
                <div className='progress-bar'>
                  <div className='progress' style={{ width: '80%' }}></div>
                </div>
              </div>
              
              <div className='skill-item'>
                <div className='skill-info'>
                  <span>Responsive Design</span>
                  <span>90%</span>
                </div>
                <div className='progress-bar'>
                  <div className='progress' style={{ width: '90%' }}></div>
                </div>
              </div>
              
              <div className='skill-item'>
                <div className='skill-info'>
                  <span>Git & GitHub</span>
                  <span>80%</span>
                </div>
                <div className='progress-bar'>
                  <div className='progress' style={{ width: '80%' }}></div>
                </div>
              </div>
              
              <div className='skill-item'>
                <div className='skill-info'>
                  <span>UI/UX Design</span>
                  <span>75%</span>
                </div>
                <div className='progress-bar'>
                  <div className='progress' style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className='education'>
          <h3>Education</h3>
          <div className='timeline'>
            <div className='timeline-item'>
              <div className='timeline-content'>
                <h4>Bachelor of Technology in Computer Science & Engineering</h4>
                <p>Guru Gobind Singh Indraprastha University, Delhi</p>
                <span className='date'>2018 - 2022</span>
                <p>CGPA: 8.5/10</p>
              </div>
            </div>
            
            <div className='timeline-item'>
              <div className='timeline-content'>
                <h4>Senior Secondary (XII)</h4>
                <p>CBSE Board</p>
                <span className='date'>2017 - 2018</span>
                <p>Percentage: 85%</p>
              </div>
            </div>
            
            <div className='timeline-item'>
              <div className='timeline-content'>
                <h4>Secondary (X)</h4>
                <p>CBSE Board</p>
                <span className='date'>2015 - 2016</span>
                <p>CGPA: 9.6/10</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
