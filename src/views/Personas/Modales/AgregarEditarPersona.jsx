import React, { useState, useEffect } from 'react';
import ModalCentro from '../../../components/modals/ModalCentro.jsx';
import Button from '../../../components/boton/Button.jsx';
import Input from '../../../components/input/Input.jsx';
import InputSelect from '../../../components/input/InputSelect.jsx';
import { useToast } from '../../../components/notification/ToastContext.jsx';
import { personasService } from '../../../services/personasService.js';

const generoOptions = [
  { value: 'Masculino', label: 'Masculino' },
  { value: 'Femenino', label: 'Femenino' },
  { value: 'Otro', label: 'Otro' }
];

const tipoOptions = [
  { value: 'Apoyate en Mi', label: 'Apoyate en Mi' },
  { value: 'Punto de Encuentro', label: 'Punto de Encuentro' }
];

const AgregarEditarPersona = ({ isOpen, onClose, onSuccess, initialData }) => {
  const [formData, setFormData] = useState({
    ci: '',
    nombre: '',
    genero: generoOptions[0].value,
    tipo: tipoOptions[0].value,
    detalles: ''
  });
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData(initialData);
      } else {
        setFormData({
          ci: '',
          nombre: '',
          genero: generoOptions[0].value,
          tipo: tipoOptions[0].value,
          detalles: ''
        });
      }
    }
  }, [isOpen, initialData]);

  const handleClose = () => {
    onClose();
  };

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const personaPayload = {
      ci: formData.ci,
      nombre: formData.nombre,
      genero: formData.genero,
      tipo: formData.tipo,
      detalles: formData.detalles
    };

    let result;
    if (initialData && initialData.id) {
      result = await personasService.updatePersona(initialData.id, personaPayload);
    } else {
      result = await personasService.createPersona(personaPayload);
    }
    
    setLoading(false);
    if (result.success) {
      if (onSuccess) {
        onSuccess(result.persona, initialData ? 'update' : 'create');
      }
      addToast({ tipo: 'success', titulo: 'Éxito', detalle: `Persona ${initialData ? 'actualizada' : 'creada'} exitosamente.` });
      handleClose();
    } else {
      addToast({ tipo: 'error', titulo: 'Error', detalle: result.message || 'Error al procesar la solicitud.' });
    }
  };

  return (
    <ModalCentro
      isOpen={isOpen}
      onClose={handleClose}
      title={initialData ? "Editar Persona" : "Nueva Persona"}
      details={initialData ? "Actualice los datos de la persona." : "Complete los datos para registrar a una nueva persona."}
      isFrozen={loading}
    >
      <form onSubmit={handleSubmit} style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '4px' }}>
        <Input
          label="Carnet de Identidad"
          name="ci"
          type="number"
          value={formData.ci}
          onChange={(e) => handleChange('ci', e.target.value)}
          placeholder="Ingrese el CI"
          required
          readOnly={loading}
        />

        <Input
          label="Nombre Completo"
          name="nombre"
          value={formData.nombre}
          onChange={(e) => handleChange('nombre', e.target.value)}
          placeholder="Ingrese el nombre completo"
          required
          readOnly={loading}
        />

        <InputSelect
          label="Género"
          value={formData.genero}
          onChange={(e) => handleChange('genero', e.target.value)}
          options={generoOptions}
          clearable={false}
          readOnly={loading}
        />

        <InputSelect
          label="Tipo de Formulario"
          value={formData.tipo}
          onChange={(e) => handleChange('tipo', e.target.value)}
          options={tipoOptions}
          clearable={false}
          readOnly={loading}
        />

        <Input
          label="Detalles"
          name="detalles"
          type="textarea"
          value={formData.detalles}
          onChange={(e) => handleChange('detalles', e.target.value)}
          placeholder="Ingrese detalles adicionales..."
          readOnly={loading}
        />

        <div style={{ marginTop: '24px', display: 'flex' }}>
          <Button type="submit" variant="primary" style={{ flex: 1 }} loading={loading}>
            Guardar
          </Button>
        </div>
      </form>
    </ModalCentro>
  );
};

export default AgregarEditarPersona;
