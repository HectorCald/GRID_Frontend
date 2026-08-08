import React, { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar/Navbar.jsx';
import Sidebar from '../../components/layout/Sidebar/Sidebar.jsx';
import Table from '../../components/table/Table.jsx';
import AgregarEditarPersona from './Modales/AgregarEditarPersona.jsx';
import EliminarPersona from './Modales/EliminarPersona.jsx';
import styles from '../../styles/view.module.css';
import { personasService } from '../../services/personasService.js';
import { useToast } from '../../components/notification/ToastContext.jsx';

const Personas = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [data, setData] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({});

  const [editData, setEditData] = useState(null);
  const [deleteData, setDeleteData] = useState(null);
  
  const { addToast } = useToast();
  const PAGE_SIZE = 20;

  const fetchPersonas = async (page = 1, currentFilters = filters) => {
    setLoading(true);
    const result = await personasService.getPersonas(page, PAGE_SIZE, currentFilters);
    setLoading(false);
    
    if (result.success) {
      setData(result.personas);
      setTotalRecords(result.total);
    } else {
      addToast({ tipo: 'error', titulo: 'Error', detalle: 'No se pudieron cargar las personas.' });
    }
  };

  useEffect(() => {
    fetchPersonas(currentPage);
  }, [currentPage]);

  const columns = [
    { key: 'ci', label: 'C. Identidad', width: '15%' },
    { key: 'nombre', label: 'Nombre Completo', width: '25%' },
    { key: 'genero', label: 'Género', width: '15%' },
    { key: 'detalles', label: 'Detalles', width: '45%' } 
  ];

  const typeOptions = [
    { value: 'Apoyate en Mi', label: 'Apoyate en Mi' },
    { value: 'Punto de Encuentro', label: 'Punto de Encuentro' }
  ];

  const handleLocalUpdate = (payload, action) => {
    if (action === 'create') {
      setData((prev) => [payload, ...prev].slice(0, PAGE_SIZE));
      setTotalRecords((prev) => prev + 1);
    } else if (action === 'update') {
      setData((prev) => prev.map((item) => (item.id === payload.id ? payload : item)));
    } else if (action === 'delete') {
      setData((prev) => prev.filter((item) => item.id !== payload));
      setTotalRecords((prev) => prev - 1);
    }
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    fetchPersonas(1, newFilters);
  };

  const handleEditClick = (row) => {
    setEditData(row);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (row) => {
    setDeleteData(row);
  };

  const rowActions = [
    { label: 'Editar', onClick: handleEditClick },
    { label: 'Eliminar', onClick: handleDeleteClick, variant: 'danger' }
  ];

  return (
    <div className={styles.pageLayout}>
      <Navbar />
      <div className={styles.bodyContainer}>
        <Sidebar />
        <main className={styles.mainContent}>
          <h1 className={styles.title}>Todas Las Personas</h1>
          <Table
            columns={columns}
            data={data}
            typeOptions={typeOptions}
            pageSize={PAGE_SIZE}
            buttonLabel="Nueva Persona"
            onButtonClick={() => {
              setEditData(null);
              setIsModalOpen(true);
            }}
            searchPlaceholder="Buscar por nombre o documento..."
            rowActions={rowActions}
            loading={loading}
            serverSide={true}
            totalRecords={totalRecords}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            onFilterChange={handleFilterChange}
          />
        </main>
      </div>

      <AgregarEditarPersona
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditData(null);
        }}
        onSuccess={handleLocalUpdate}
        initialData={editData}
      />

      <EliminarPersona
        isOpen={!!deleteData}
        onClose={() => setDeleteData(null)}
        onSuccess={handleLocalUpdate}
        data={deleteData}
      />
    </div>
  );
};

export default Personas;
