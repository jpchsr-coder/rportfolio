import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  :root {
    --font-primary: 'Poppins', sans-serif;
    --font-secondary: 'Roboto Mono', monospace;
    
    --color-primary: #4b59f7;
    --color-secondary: #4bf7d2;
    --color-dark: #0a192f;
    --color-light: #e6f1ff;
    --color-gray: #8892b0;
    --color-dark-gray: #495670;
    --color-light-gray: #ccd6f6;
    --color-white: #ffffff;
    --color-black: #000000;
    --color-overlay: rgba(10, 25, 47, 0.85);
    
    --transition: all 0.3s ease-in-out;
  }
  
  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  html {
    font-size: 62.5%;
    scroll-behavior: smooth;
    height: 100%;
  }
  
  body {
    font-family: var(--font-primary);
    font-size: 1.6rem;
    line-height: 1.5;
    color: var(--color-gray);
    background-color: var(--color-dark);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }
  
  h1, h2, h3, h4, h5, h6 {
    color: var(--color-light);
    font-weight: 700;
    line-height: 1.1;
    margin-bottom: 1.5rem;
  }
  
  h1 {
    font-size: clamp(3.5rem, 8vw, 8rem);
  }
  
  h2 {
    font-size: clamp(2.5rem, 6vw, 5rem);
  }
  
  h3 {
    font-size: clamp(2rem, 4vw, 3.5rem);
  }
  
  p {
    margin-bottom: 1.5rem;
    font-size: 1.8rem;
    line-height: 1.6;
  }
  
  a {
    color: var(--color-primary);
    text-decoration: none;
    transition: var(--transition);
    
    &:hover {
      color: var(--color-secondary);
    }
  }
  
  ul, ol {
    list-style: none;
  }
  
  img {
    max-width: 100%;
    height: auto;
    display: block;
  }
  
  button, 
  input, 
  textarea, 
  select {
    font: inherit;
    color: inherit;
    border: none;
    background: none;
    outline: none;
  }
  
  button {
    cursor: pointer;
  }
  
  section {
    padding: 10rem 0;
    
    @media (max-width: 768px) {
      padding: 8rem 0;
    }
    
    @media (max-width: 480px) {
      padding: 6rem 0;
    }
  }
  
  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    
    @media (max-width: 768px) {
      padding: 0 1.5rem;
    }
  }
  
  .section-title {
    margin-bottom: 6rem;
    text-align: center;
    
    h2 {
      position: relative;
      display: inline-block;
      margin-bottom: 2rem;
      
      &::after {
        content: '';
        position: absolute;
        bottom: -1rem;
        left: 50%;
        transform: translateX(-50%);
        width: 80px;
        height: 4px;
        background-color: var(--color-primary);
        border-radius: 2px;
      }
    }
  }
  
  .btn {
    display: inline-block;
    padding: 1.2rem 2.5rem;
    background-color: var(--color-primary);
    color: var(--color-white);
    font-size: 1.6rem;
    font-weight: 500;
    border-radius: 4px;
    transition: var(--transition);
    
    &:hover {
      background-color: var(--color-secondary);
      color: var(--color-dark);
      transform: translateY(-3px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    }
    
    &-outline {
      background-color: transparent;
      border: 1px solid var(--color-primary);
      color: var(--color-primary);
      
      &:hover {
        background-color: var(--color-primary);
        color: var(--color-white);
      }
    }
  }
`;
