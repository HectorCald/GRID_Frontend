import React from 'react';
import { BoxIcon } from 'boxicons-react';
import styles from './Input.module.css';

const InputCheckbox = ({ label, checked = false, onChange, name, disabled = false }) => {
  const handleClick = () => {
    if (disabled) return;
    if (onChange) {
      onChange({ target: { name, checked: !checked } });
    }
  };

  return (
    <div className={styles.checkboxContainer} onClick={handleClick}>
      <BoxIcon
        name={checked ? 'check-square' : 'square'}
        className={`${styles.checkboxIcon} ${checked ? styles.checkboxChecked : ''}`}
      />
      {label && <span className={styles.checkboxLabel}>{label}</span>}
    </div>
  );
};

export default InputCheckbox;
