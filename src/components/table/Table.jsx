import React, { useState } from 'react';
import Input from '../input/Input.jsx';
import InputSelect from '../input/InputSelect.jsx';
import Button from '../boton/Button.jsx';
import styles from './Table.module.css';

const Table = ({
  columns = [],
  data = [],
  typeOptions = [],
  buttonLabel = 'Nuevo',
  onButtonClick,
  secondaryButtonLabel,
  secondaryButtonVariant = 'success',
  onSecondaryButtonClick,
  searchPlaceholder = 'Buscar...',
  pageSize = 20,
  hideFieldFilter = false,
  customFilter = null,
  rowActions = [],
  loading = false,
  serverSide = false,
  totalRecords: externalTotal = 0,
  currentPage: externalPage = 1,
  onPageChange,
  onFilterChange
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState(typeOptions.length > 0 ? typeOptions[0].value : '');

  const fieldOptions = columns.map((col) => ({ value: col.key, label: col.label }));
  const [selectedField, setSelectedField] = useState(fieldOptions.length > 0 ? fieldOptions[0].value : '');
  const [currentPage, setCurrentPage] = useState(1);

  React.useEffect(() => {
    if (!selectedType && typeOptions.length > 0) {
      setSelectedType(typeOptions[0].value);
    }
    if (!selectedField && fieldOptions.length > 0) {
      setSelectedField(fieldOptions[0].value);
    }
  }, [typeOptions, fieldOptions, selectedType, selectedField]);

  React.useEffect(() => {
    if (serverSide && onFilterChange) {
      // Usar un setTimeout para evitar llamadas excesivas al escribir (debounce básico)
      const timer = setTimeout(() => {
        onFilterChange({ searchTerm, type: selectedType, field: selectedField });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [searchTerm, selectedType, selectedField, serverSide]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    if (!serverSide) setCurrentPage(1);
  };

  const handleTypeChange = (e) => {
    setSelectedType(e.target.value);
    if (!serverSide) setCurrentPage(1);
  };

  const filteredData = data.filter((row) => {
    const matchesType = !selectedType || String(row.tipo).toLowerCase() === String(selectedType).toLowerCase();
    if (!matchesType) return false;
    if (!searchTerm) return true;

    let val = row[selectedField];
    if (val === undefined || val === null) {
      if (selectedField === 'email' || selectedField === 'telefono' || selectedField === 'telefonoTutor') {
        val = row.contacto;
      } else if (selectedField === 'tutor' || selectedField === 'documento') {
        val = row.documento;
      } else if (selectedField === 'fechaNacimiento') {
        val = row.fecha;
      }
    }

    return val ? String(val).toLowerCase().includes(searchTerm.toLowerCase()) : false;
  });

  const displayCurrentPage = serverSide ? externalPage : currentPage;
  const totalRecords = serverSide ? externalTotal : filteredData.length;
  const totalPages = Math.ceil(totalRecords / pageSize) || 1;
  const startIndex = (displayCurrentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + (serverSide ? data.length : pageSize), totalRecords);
  const paginatedData = serverSide ? data : filteredData.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (newPage) => {
    if (serverSide && onPageChange) {
      onPageChange(newPage);
    } else {
      setCurrentPage(newPage);
    }
  };

  const ActionMenu = ({ actions, row, isLastRow }) => {
    const [open, setOpen] = useState(false);
    const menuRef = React.useRef();

    React.useEffect(() => {
      const handleClick = (e) => {
        if (menuRef.current && !menuRef.current.contains(e.target)) {
          setOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClick);
      return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    return (
      <div ref={menuRef} style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <button onClick={() => setOpen(!open)} className={styles.actionButton}>
          <i className="bx bx-dots-vertical-rounded"></i>
        </button>
        {open && (
          <div className={styles.dropdownMenu} style={isLastRow ? { top: 'auto', bottom: '100%' } : {}}>
            {actions.map((action, i) => (
              <button
                key={i}
                className={`${styles.dropdownItem} ${action.variant === 'danger' ? styles.danger : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(false);
                  action.onClick(row);
                }}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableHeader}>
        <div style={{ display: 'flex', gap: '12px', flex: 1, maxWidth: '750px', alignItems: 'center' }}>
          <div className={styles.searchBox}>
            <Input
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          <div className={styles.filterBox} style={{ width: '180px', flexShrink: 0 }}>
            <InputSelect
              value={selectedType}
              onChange={handleTypeChange}
              options={typeOptions}
              placeholder="Filtrar por tipo..."
              clearable={false}
            />
          </div>
          {!hideFieldFilter && (
            <div className={styles.filterBox} style={{ width: '200px', flexShrink: 0 }}>
              <InputSelect
                value={selectedField}
                onChange={(e) => {
                  setSelectedField(e.target.value);
                  setCurrentPage(1);
                }}
                options={fieldOptions}
                placeholder="Campo a buscar..."
                clearable={false}
              />
            </div>
          )}
          {customFilter && (
            <div className={styles.filterBox} style={{ width: '200px', flexShrink: 0 }}>
              {customFilter}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          {secondaryButtonLabel && (
            <Button variant={secondaryButtonVariant} onClick={onSecondaryButtonClick}>
              {secondaryButtonLabel}
            </Button>
          )}
          {buttonLabel && (
            <Button variant="primary" onClick={onButtonClick}>
              {buttonLabel}
            </Button>
          )}
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th style={{ width: '60px' }}>#</th>
              {columns.map((col) => (
                <th key={col.key} style={{ ...(col.width ? { width: col.width } : {}), ...(col.align ? { textAlign: col.align } : {}) }}>
                  {col.label}
                </th>
              ))}
              {rowActions.length > 0 && <th style={{ width: '100px', textAlign: 'center', whiteSpace: 'nowrap' }}>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length + (rowActions.length > 0 ? 2 : 1)} style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ display: 'inline-block', width: '30px', height: '30px', border: '3px solid #f3f3f3', borderTop: '3px solid #0056b3', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                  <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </td>
              </tr>
            ) : paginatedData.length > 0 ? (
              paginatedData.map((row, index) => (
                <tr key={row.id || index}>
                  <td>{startIndex + index + 1}</td>
                  {columns.map((col) => (
                    <td key={col.key} style={col.align ? { textAlign: col.align } : {}}>
                      {col.render ? col.render(row[col.key], row) : (row[col.key] || '-')}
                    </td>
                  ))}
                  {rowActions.length > 0 && (
                    <td>
                      <ActionMenu actions={rowActions} row={row} isLastRow={index >= paginatedData.length - 2 && paginatedData.length > 2} />
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className={styles.emptyState}>
                  No se encontraron resultados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.tableFooter}>
        <div className={styles.paginationInfo}>
          {totalRecords > 0
            ? `Mostrando ${startIndex + 1} - ${endIndex} de ${totalRecords} registros`
            : '0 registros'}
        </div>
        <div className={styles.paginationControls}>
          <button
            className={styles.pageButton}
            onClick={() => handlePageChange(Math.max(displayCurrentPage - 1, 1))}
            disabled={displayCurrentPage === 1 || loading}
          >
            Anterior
          </button>
          <span>
            Página {displayCurrentPage} de {totalPages}
          </span>
          <button
            className={styles.pageButton}
            onClick={() => handlePageChange(Math.min(displayCurrentPage + 1, totalPages))}
            disabled={displayCurrentPage === totalPages || loading || totalPages === 0}
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

export default Table;
