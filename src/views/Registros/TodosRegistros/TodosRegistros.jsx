import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar/Navbar.jsx';
import Sidebar from '../../../components/layout/Sidebar/Sidebar.jsx';
import Table from '../../../components/table/Table.jsx';
import Input from '../../../components/input/Input.jsx';
import FiltroFecha from './modals/FiltroFecha.jsx';
import styles from '../../../styles/view.module.css';
import { useDateFormatter } from '../../../hooks/useDateFormatter.js';
import { registrosService } from '../../../services/registrosService';
import { useToast } from '../../../components/notification/ToastContext';

const TodosRegistros = () => {
  const { formatLiteralDate } = useDateFormatter();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [data, setData] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({});
  const PAGE_SIZE = 20;

  const [isDateModalOpen, setIsDateModalOpen] = useState(false);
  const [dateRange, setDateRange] = useState({ desde: '', hasta: '' });

  const fetchRegistros = async (page = 1, currentFilters = filters, dates = dateRange) => {
    setLoading(true);
    const mergedFilters = { ...currentFilters, desde: dates.desde, hasta: dates.hasta };
    const result = await registrosService.getRegistros(page, PAGE_SIZE, mergedFilters);
    setLoading(false);

    if (result.success) {
      // Format data
      const formatted = result.registros.map(item => ({
        ...item,
        fechaStr: formatLiteralDate(item.fecha),
        originalFecha: item.fecha
      }));
      setData(formatted);
      setTotalRecords(result.total);
    } else {
      addToast({ tipo: 'error', titulo: 'Error', detalle: 'No se pudieron cargar los registros.' });
    }
  };

  useEffect(() => {
    fetchRegistros(currentPage);
  }, [currentPage]);

  const formatDateForDisplay = (dateString) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}-${month}-${year.slice(-2)}`;
  };

  const dateRangeString = dateRange.desde && dateRange.hasta 
    ? `${formatDateForDisplay(dateRange.desde)} a ${formatDateForDisplay(dateRange.hasta)}`
    : (dateRange.desde ? `Desde ${formatDateForDisplay(dateRange.desde)}` : (dateRange.hasta ? `Hasta ${formatDateForDisplay(dateRange.hasta)}` : ''));

  const columns = [
    { key: 'ci', label: 'C. Identidad', width: '15%' },
    { key: 'nombre', label: 'Nombre Completo', width: '30%' },
    { 
      key: 'hora', 
      label: 'Hora', 
      width: '15%', 
      align: 'center',
      render: (val) => {
        if (!val) return '-';
        const [hours, minutes] = val.split(':');
        const h = parseInt(hours, 10);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const displayHours = h % 12 || 12;
        return `${displayHours}:${minutes} ${ampm}`;
      }
    },
    { 
      key: 'tipo', 
      label: 'Tipo', 
      width: '15%', 
      align: 'center',
      render: (val) => {
        if (!val) return '-';
        const isIngreso = val.toLowerCase() === 'ingreso';
        const color = isIngreso ? 'var(--success-color)' : 'var(--error-color)';
        return <span style={{ color, fontWeight: 'bold' }}>{val}</span>;
      }
    },
    { key: 'fechaStr', label: 'Fecha', width: '25%' }
  ];

  const typeOptions = [
    { value: 'Apoyate en Mi', label: 'Apoyate en Mi' },
    { value: 'Punto de Encuentro', label: 'Punto de Encuentro' }
  ];

  const handleNewRecord = () => {
    navigate('/new-register');
  };

  const handleDownloadExcel = () => {
    // Aún no hace nada
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    fetchRegistros(1, newFilters, dateRange);
  };

  return (
    <div className={styles.pageLayout}>
      <Navbar />
      <div className={styles.bodyContainer}>
        <Sidebar />
        <main className={styles.mainContent}>
          <h1 className={styles.title}>Todos Registros</h1>
          <Table
            columns={columns}
            data={data}
            typeOptions={typeOptions}
            buttonLabel="Nuevo Registro"
            onButtonClick={handleNewRecord}
            secondaryButtonLabel="Descargar Excel"
            onSecondaryButtonClick={handleDownloadExcel}
            searchPlaceholder="Buscar registros..."
            hideFieldFilter={true}
            customFilter={
              <Input
                value={dateRangeString}
                onClick={() => setIsDateModalOpen(true)}
                onFocus={() => setIsDateModalOpen(true)}
                placeholder="Filtrar por fecha..."
                style={{ cursor: 'pointer' }}
                clearable={!!dateRangeString}
                onChange={(e) => {
                  if (e.target.value === '') {
                    setDateRange({ desde: '', hasta: '' });
                    setCurrentPage(1);
                    fetchRegistros(1, filters, { desde: '', hasta: '' });
                  }
                }}
              />
            }
            loading={loading}
            serverSide={true}
            totalRecords={totalRecords}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            onFilterChange={handleFilterChange}
          />
        </main>
      </div>
      <FiltroFecha 
        isOpen={isDateModalOpen}
        onClose={() => setIsDateModalOpen(false)}
        onApply={(desde, hasta) => {
          const newDates = { desde, hasta };
          setDateRange(newDates);
          setCurrentPage(1);
          fetchRegistros(1, filters, newDates);
        }}
      />
    </div>
  );
};

export default TodosRegistros;
