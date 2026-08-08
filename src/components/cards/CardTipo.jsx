import React from 'react';
import { BoxIcon } from 'boxicons-react';
import ButtonIcon from '../boton/ButtonIcon.jsx';
import styles from './CardTipo.module.css';

const CardTipo = ({ icon, title, details, onEdit, onDelete }) => {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardInner}>
        <div className={styles.cardFront}>
          {icon && <BoxIcon name={icon} className={styles.icon} />}
          {title && <h3 className={styles.title}>{title}</h3>}
          {details && <p className={styles.details}>{details}</p>}
        </div>

        <div className={styles.cardBack}>
          <span className={styles.backTitle}>{title}</span>
          <div className={styles.actionButtons}>
            <ButtonIcon
              icon="edit"
              variant="info"
              title="Editar"
              onClick={onEdit || (() => {})}
            />
            <ButtonIcon
              icon="trash"
              variant="error"
              title="Eliminar"
              onClick={onDelete || (() => {})}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardTipo;
