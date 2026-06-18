import React, { useContext } from 'react';
import ThemeContext from '../../context/ThemeContext';

const Header = () => {
  // Grab the current theme and the toggle function from context
 const {theme, toggleTheme} = useContext(ThemeContext)

  // Inline styles for quick setup and theme responsiveness
  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: theme === 'light' ? '#f0f0f0' : '#1a1a1a',
    color: theme === 'light' ? '#333' : '#fff',
    borderBottom: `1px solid ${theme === 'light' ? '#ccc' : '#444'}`,
    transition: 'all 0.3s ease', // Smooth color transition when toggling
  };

  const buttonStyle = {
    padding: '0.5rem 1rem',
    cursor: 'pointer',
    backgroundColor: theme === 'light' ? '#333' : '#fff',
    color: theme === 'light' ? '#fff' : '#333',
    border: 'none',
    borderRadius: '4px',
    fontWeight: 'bold',
  };

  return (
    <header style={headerStyle}>
      {/* Left Side: Logo */}
      <div style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>
         LogoTheme
      </div>

      <div>
        <button onClick={toggleTheme} style={buttonStyle}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}      {/* ternary operator */}

        </button>
      </div>
    </header>
  );
};

export default Header;