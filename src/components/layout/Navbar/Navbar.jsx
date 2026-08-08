import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <header className={styles.navbar}>
      <Link to="/home" className={styles.brand} style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
        <img src="/icons/icon.png" alt="Grid Logo" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span className={styles.brandDark}>GR</span>
          <span className={styles.brandOrange}>ID</span>
        </div>
      </Link>
    </header>
  );
};

export default Navbar;
