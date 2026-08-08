import React, { useEffect, useState, useCallback } from 'react';
import styles from './Toast.module.css';

function Toast({ id, tipo = 'info', titulo, detalle, duracion = 5000, onClose }) {
    const [isVisible, setIsVisible] = useState(false);
    const [isRemoving, setIsRemoving] = useState(false);

    const iconosPorTipo = {
        success: 'bx-check-circle',
        info: 'bx-info-circle',
        danger: 'bx-x-circle',
        warning: 'bx-error'
    };

    const tipoFinal = ['success', 'info', 'danger', 'warning'].includes(tipo) ? tipo : 'info';
    const icono = iconosPorTipo[tipoFinal];

    const handleClose = useCallback(() => {
        setIsRemoving(true);
        setTimeout(() => {
            if (onClose) onClose(id);
        }, 300);
    }, [id, onClose]);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 10);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (duracion > 0 && onClose) {
            const timer = setTimeout(handleClose, duracion);
            return () => clearTimeout(timer);
        }
    }, [duracion, onClose, handleClose]);

    return (
        <div
            className={`${styles.toast} ${styles[tipoFinal]} ${isVisible ? styles.visible : ''} ${isRemoving ? styles.removing : ''}`}
            onClick={handleClose}
        >
            <div className={styles.iconoContainer}>
                <i className={`bx ${icono} ${styles.icono}`}></i>
            </div>
            <div className={styles.contenido}>
                <p className={styles.detalle}>{detalle || titulo}</p>
            </div>
            <button type="button" className={styles.botonCerrar} onClick={(e) => { e.stopPropagation(); handleClose(); }}>
                <i className={`bx bx-x ${styles.iconoCerrar}`}></i>
            </button>
        </div>
    );
}

export default Toast;
