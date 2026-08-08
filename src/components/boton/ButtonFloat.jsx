import React from 'react';
import { BoxIcon } from 'boxicons-react';
import styles from './Button.module.css';

const ButtonFloat = ({
  icon = 'plus',
  onClick,
  type = 'button',
  variant = 'primary',
  bottom = 32,
  right = 32,
  top,
  left,
  title,
  style = {},
  className = '',
  ...props
}) => {
  const variantClass = styles[variant] || styles.primary;

  const positionStyle = {
    ...(bottom !== undefined && { bottom: typeof bottom === 'number' ? `${bottom}px` : bottom }),
    ...(right !== undefined && { right: typeof right === 'number' ? `${right}px` : right }),
    ...(top !== undefined && { top: typeof top === 'number' ? `${top}px` : top }),
    ...(left !== undefined && { left: typeof left === 'number' ? `${left}px` : left }),
    ...style
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.buttonFloat} ${variantClass} ${className}`}
      style={positionStyle}
      title={title}
      {...props}
    >
      {icon && <BoxIcon name={icon} style={{ fill: 'currentColor', fontSize: '24px' }} />}
    </button>
  );
};

export default ButtonFloat;
