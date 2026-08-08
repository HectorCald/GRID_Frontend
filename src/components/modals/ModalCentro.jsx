import React from 'react';
import styles from './ModalCentro.module.css';

const ModalCentro = ({ isOpen, onClose, title, details, children, isFrozen = false }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={() => !isFrozen && onClose && onClose()}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {!isFrozen && (
          <button className={styles.closeButton} onClick={onClose} aria-label="Cerrar">
            &times;
          </button>
        )}
        {title && <h2 className={styles.title}>{title}</h2>}
        {details && <p className={styles.details}>{details}</p>}
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
};

export default ModalCentro;
