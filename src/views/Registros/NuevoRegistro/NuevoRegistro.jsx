import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../components/input/Input.jsx';
import InputSelect from '../../../components/input/InputSelect.jsx';
import Button from '../../../components/boton/Button.jsx';
import styles from '../../../styles/view.module.css';
import { authService } from '../../../services/authService';
import { registrosService } from '../../../services/registrosService';
import { useToast } from '../../../components/notification/ToastContext';

const NuevoRegistro = () => {
  const [ci, setCi] = useState('');
  const [tipo, setTipo] = useState('Ingreso');
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    // Si entra a esta vista, se elimina el token para bloquear de nuevo la app
    localStorage.removeItem('lock_token');

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const tipoOptions = [
    { value: 'Ingreso', label: 'Ingreso' },
    { value: 'Salida', label: 'Salida' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ci) return;

    setLoading(true);
    
    // Verificar código secreto
    const response = await authService.verifyCi(ci);

    if (response.success) {
      localStorage.setItem('lock_token', response.token);
      navigate('/all-records');
    } else {
      // Registrar asistencia normal
      const regResponse = await registrosService.createRegistro({ ci, tipo });
      setLoading(false);
      
      if (regResponse.success) {
        addToast({ tipo: 'success', titulo: 'Éxito', detalle: 'Registro exitoso' });
        setCi('');
        setTipo('Ingreso');
      } else {
        addToast({ tipo: 'danger', titulo: 'Error', detalle: regResponse.message || 'Error al registrar' });
        setCi('');
      }
    }
  };

  let h = currentTime.getHours();
  const m = currentTime.getMinutes().toString().padStart(2, '0');
  const s = currentTime.getSeconds().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  const hoursStr = h.toString().padStart(2, '0');

  return (
    <div className={styles.pageLayout} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
      <div className={styles.registroCard}>
        <h1 style={{ textAlign: 'center', marginBottom: '24px', color: 'var(--dark-color)' }}>BIOMETRICO</h1>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--primary-color)', marginBottom: '16px', gap: '8px' }}>
            <span style={{ fontSize: '48px', fontWeight: 'bold', lineHeight: '1' }}>{hoursStr}:{m}</span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '18px', fontWeight: 'bold', lineHeight: '1' }}>{s}</span>
              <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#ffffff' }}>{ampm}</span>
            </div>
          </div>

          <Input
            label="Carnet de Identidad"
            type="number"
            value={ci}
            onChange={(e) => setCi(e.target.value)}
            placeholder="Ingrese su CI"
            required
            readOnly={loading}
          />
          
          <InputSelect
            label="Tipo de Registro"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            options={tipoOptions}
            clearable={false}
            readOnly={loading}
          />

          <Button type="submit" variant="primary" loading={loading} style={{ marginTop: '16px' }}>
            Registrar
          </Button>
        </form>
      </div>
      
      <div style={{ position: 'absolute', bottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.7 }}>
        <img src="/icons/icon.png" alt="Grid Logo" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
        <div style={{ fontSize: '20px', fontWeight: '900', letterSpacing: '1px' }}>
          <span style={{ color: 'var(--dark-color)' }}>GR</span>
          <span style={{ color: 'var(--primary-color)' }}>ID</span>
        </div>
      </div>
    </div>
  );
};

export default NuevoRegistro;
