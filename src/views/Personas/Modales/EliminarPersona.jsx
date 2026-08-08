import React, { useState } from 'react';
import ModalCentro from '../../../components/modals/ModalCentro.jsx';
import Button from '../../../components/boton/Button.jsx';
import { useToast } from '../../../components/notification/ToastContext.jsx';
import { personasService } from '../../../services/personasService.js';

const EliminarPersona = ({ isOpen, onClose, onSuccess, data }) => {
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const handleConfirm = async () => {
    if (!data) return;
    setLoading(true);
    
    const result = await personasService.deletePersona(data.id);
    setLoading(false);
    
    if (result.success) {
      addToast({ tipo: 'success', titulo: 'Éxito', detalle: 'Persona eliminada exitosamente.' });
      if (onSuccess) onSuccess(data.id, 'delete');
      onClose();
    } else {
      addToast({ tipo: 'error', titulo: 'Error', detalle: result.message || 'Error al eliminar la persona.' });
    }
  };

  return (
    <ModalCentro
      isOpen={isOpen}
      onClose={onClose}
      title="Eliminar Persona"
      details={`¿Estás seguro de que deseas eliminar a ${data?.nombre}? Esta acción no se puede deshacer y eliminará sus registros asociados.`}
      isFrozen={loading}
    >
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={handleConfirm} loading={loading}>
          Eliminar
        </Button>
      </div>
    </ModalCentro>
  );
};

export default EliminarPersona;
