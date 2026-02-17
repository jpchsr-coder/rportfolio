import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-scroll';
import '../../styles/Navbar.css';

const Navbar = () => {
  const [click, setClick] = useState(false);
  const [scroll, setScroll] = useState(false);

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  const changeNav = () => {
    if (window.scrollY >= 80) {
      setScroll(true);
    } else {
      setScroll(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', changeNav);
    return () => {
      window.removeEventListener('scroll', changeNav);
    };
  }, []);

  return (
    <nav className={scroll ? 'navbar active' : 'navbar'}>
      <div className='navbar-container container'>
        <Link to='home' className='navbar-logo' onClick={closeMobileMenu}>
          RK
        </Link>
        <div className='menu-icon' onClick={handleClick}>
          {click ? <FaTimes /> : <FaBars />}
        </div>
        <ul className={click ? 'nav-menu active' : 'nav-menu'}>
          <li className='nav-item'>
            <Link
              to='home'
              className='nav-links'
              onClick={closeMobileMenu}
              smooth={true}
              duration={500}
              spy={true}
              exact='true'
              offset={-80}
            >
              Home
            </Link>
          </li>
          <li className='nav-item'>
            <Link
              to='about'
              className='nav-links'
              onClick={closeMobileMenu}
              smooth={true}
              duration={500}
              spy={true}
              exact='true'
              offset={-80}
            >
              About
            </Link>
          </li>
          <li className='nav-item'>
            <Link
              to='experience'
              className='nav-links'
              onClick={closeMobileMenu}
              smooth={true}
              duration={500}
              spy={true}
              exact='true'
              offset={-80}
            >
              Experience
            </Link>
          </li>
          <li className='nav-item'>
            <Link
              to='skills'
              className='nav-links'
              onClick={closeMobileMenu}
              smooth={true}
              duration={500}
              spy={true}
              exact='true'
              offset={-80}
            >
              Skills
            </Link>
          </li>
          <li className='nav-item'>
            <Link
              to='contact'
              className='nav-links'
              onClick={closeMobileMenu}
              smooth={true}
              duration={500}
              spy={true}
              exact='true'
              offset={-80}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
