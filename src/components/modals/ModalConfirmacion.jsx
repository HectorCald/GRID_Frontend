import React from 'react';
import ModalCentro from './ModalCentro.jsx';
import Button from '../boton/Button.jsx';

const ModalConfirmacion = ({ isOpen, onClose, onConfirm, title, message }) => {
  return (
    <ModalCentro
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      details={message}
    >
      <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-end' }}>
        <Button variant="gray" onClick={onClose} style={{ flex: 1 }}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm} style={{ flex: 1 }}>
          Eliminar
        </Button>
      </div>
    </ModalCentro>
  );
};

export default ModalConfirmacion;
