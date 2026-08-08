import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '', loading = false, disabled = false, style, ...props }) => {
  const variantClass = styles[variant] || styles.primary;
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.button} ${variantClass} ${className}`}
      style={style}
      disabled={loading || disabled}
      {...props}
    >
      {loading ? (
        <div className={styles.dotsContainer}>
          <div className={styles.dot}></div>
          <div className={styles.dot}></div>
          <div className={styles.dot}></div>
        </div>
      ) : children}
    </button>
  );
};

export default Button;
