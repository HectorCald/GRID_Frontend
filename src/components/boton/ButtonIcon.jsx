import React from 'react';
import { BoxIcon } from 'boxicons-react';
import styles from './Button.module.css';

const ButtonIcon = ({ icon, onClick, type = 'button', variant = 'primary', className = '', style, title, ...props }) => {
  const variantClass = styles[variant] || styles.primary;
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.buttonIcon} ${variantClass} ${className}`}
      style={style}
      title={title}
      {...props}
    >
      {icon && <BoxIcon name={icon} style={{ fill: 'currentColor', fontSize: '18px' }} />}
    </button>
  );
};

export default ButtonIcon;
