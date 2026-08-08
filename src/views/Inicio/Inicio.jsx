import React from 'react';
import Navbar from '../../components/layout/Navbar/Navbar.jsx';
import Sidebar from '../../components/layout/Sidebar/Sidebar.jsx';
import styles from '../../styles/view.module.css';

const Inicio = () => {
  return (
    <div className={styles.pageLayout}>
      <Navbar />
      <div className={styles.bodyContainer}>
        <Sidebar />
        <main className={styles.mainContent}>
          <h1 className={styles.title}>Inicio</h1>
        </main>
      </div>
    </div>
  );
};

export default Inicio;
