import React, { useState } from 'react';
import ModalCentro from '../../../../components/modals/ModalCentro.jsx';
import Input from '../../../../components/input/Input.jsx';
import Button from '../../../../components/boton/Button.jsx';

const FiltroFecha = ({ isOpen, onClose, onApply }) => {
  const [desde, setDesde] = useState('');
  const [hasta, setHasta] = useState('');

  const handleApply = () => {
    onApply(desde, hasta);
    onClose();
  };

  const handleClear = () => {
    setDesde('');
    setHasta('');
    onApply('', '');
    onClose();
  };

  return (
    <ModalCentro
      isOpen={isOpen}
      onClose={onClose}
      title="Filtrar por Fecha"
      details="Seleccione el rango de fechas para filtrar."
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Input
          type="date"
          label="Desde"
          value={desde}
          onChange={(e) => setDesde(e.target.value)}
        />
        <Input
          type="date"
          label="Hasta"
          value={hasta}
          onChange={(e) => setHasta(e.target.value)}
        />
        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <Button variant="gray" onClick={handleClear} style={{ flex: 1 }}>
            Limpiar
          </Button>
          <Button variant="primary" onClick={handleApply} style={{ flex: 1 }}>
            Aplicar
          </Button>
        </div>
      </div>
    </ModalCentro>
  );
};

export default FiltroFecha;
