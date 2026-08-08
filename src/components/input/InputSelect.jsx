import React, { useState, useRef, useEffect } from 'react';
import { BoxIcon } from 'boxicons-react';
import styles from './Input.module.css';

const InputSelect = ({
  label,
  value = '',
  onChange,
  options = [],
  placeholder = 'Seleccionar...',
  name,
  error,
  required = false,
  clearable = true,
  readOnly = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectOption = (option) => {
    const selectedVal = typeof option === 'object' ? option.value : option;
    if (onChange) {
      onChange({ target: { name, value: selectedVal } });
    }
    setIsOpen(false);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    if (onChange) {
      onChange({ target: { name, value: '' } });
    }
    setIsOpen(true);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const getDisplayValue = () => {
    if (!value) return '';
    const found = options.find((opt) => (typeof opt === 'object' ? opt.value === value : opt === value));
    return found ? (typeof found === 'object' ? found.label : found) : value;
  };

  return (
    <div className={styles.container} ref={containerRef}>
      {label && (
        <label className={styles.label}>
          {label}
          {required && <span className={styles.requiredAsterisk}>*</span>}
        </label>
      )}
      <div className={`${styles.inputWrapper} ${readOnly ? styles.readOnly : ''}`}>
        <input
          ref={inputRef}
          type="text"
          name={name}
          value={getDisplayValue()}
          readOnly
          onClick={() => { if (!readOnly) setIsOpen(!isOpen); }}
          placeholder={placeholder}
          disabled={readOnly}
          className={`${styles.input} ${error ? styles.error : ''}`}
          style={{ cursor: 'pointer' }}
        />
        {clearable && value && !readOnly ? (
          <button type="button" className={styles.clearButton} onClick={handleClear} aria-label="Borrar">
            &times;
          </button>
        ) : (
          <BoxIcon
            name="chevron-down"
            className={isOpen ? styles.arrowOpen : styles.arrowIcon}
          />
        )}
      </div>

      {isOpen && (
        <ul className={styles.selectDropdown}>
          {options.map((opt, idx) => {
            const optVal = typeof opt === 'object' ? opt.value : opt;
            const optLabel = typeof opt === 'object' ? opt.label : opt;
            const isSelected = optVal === value;
            return (
              <li
                key={idx}
                className={`${styles.selectOption} ${isSelected ? styles.selectOptionSelected : ''}`}
                onClick={() => handleSelectOption(opt)}
              >
                {optLabel}
              </li>
            );
          })}
        </ul>
      )}

      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default InputSelect;
