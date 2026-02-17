import React from 'react';
import { Link } from 'react-scroll';
import '../styles/Home.css';

const Home = () => {
  return (
    <section id='home' className='home'>
      <div className='home-container'>
        <div className='home-content'>
          <h1>Hi, I'm Rahul Kumar</h1>
          <h2>Frontend Developer</h2>
          <p>I build exceptional digital experiences with modern web technologies.</p>
          <div className='home-btns'>
            <Link
              to='contact'
              className='btn btn-primary'
              smooth={true}
              duration={500}
              spy={true}
              exact='true'
              offset={-80}
            >
              Get In Touch
            </Link>
            <a
              href='#!'
              className='btn btn-secondary'
              onClick={(e) => {
                e.preventDefault();
                // Add your resume download link here
                window.open('path-to-your-resume.pdf', '_blank');
              }}
            >
              Download CV
            </a>
          </div>
        </div>
        <div className='home-img'>
          <div className='img-container'>
            {/* Replace with your profile image */}
            <div className='img-placeholder'></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
