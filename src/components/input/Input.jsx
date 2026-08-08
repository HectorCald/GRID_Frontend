import React, { useRef } from 'react';
import styles from './Input.module.css';

const Input = ({
  label,
  type = 'text',
  value = '',
  onChange,
  placeholder,
  name,
  error,
  required = false,
  clearable = true,
  readOnly = false,
  ...props
}) => {
  const inputRef = useRef(null);

  const handleClear = (e) => {
    e.stopPropagation();
    if (onChange) {
      onChange({ target: { name, value: '' } });
    }
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label}>
          {label}
          {required && <span className={styles.requiredAsterisk}>*</span>}
        </label>
      )}
      <div className={`${styles.inputWrapper} ${readOnly ? styles.readOnly : ''}`}>
        {type === 'textarea' ? (
          <textarea
            ref={inputRef}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            rows={2}
            readOnly={readOnly}
            disabled={readOnly}
            className={`${styles.input} ${error ? styles.error : ''}`}
            style={{ resize: 'vertical', fontFamily: 'inherit', paddingTop: '10px' }}
            {...props}
          />
        ) : (
          <input
            ref={inputRef}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            readOnly={readOnly}
            disabled={readOnly}
            className={`${styles.input} ${error ? styles.error : ''}`}
            inputMode={type === 'number' ? 'numeric' : undefined}
            pattern={type === 'number' ? '[0-9]*' : undefined}
            {...props}
          />
        )}
        {clearable && value && !readOnly && (
          <button type="button" className={styles.clearButton} onClick={handleClear} aria-label="Borrar">
            &times;
          </button>
        )}
      </div>
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default Input;
