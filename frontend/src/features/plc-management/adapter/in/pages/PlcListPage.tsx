import React, { useState, useEffect } from 'react';
import { Page } from '../../../../layout/adapter/in/ui/Page';
import { FiPlus } from 'react-icons/fi';
import { PlcTable } from '../components/PlcTable';
import { PlcFormModal } from '../components/PlcFormModal';
import { listPlcsService } from '../../../application/service/ListPlcsService';
import { deletePlcService } from '../../../application/service/DeletePlcService';
import type { Plc } from '../../../domain/types';

export const PlcListPage: React.FC = () => {
  const [plcs, setPlcs] = useState<Plc[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const fetchPlcs = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await listPlcsService.listPlcs();
      setPlcs(data);
    } catch (err: any) {
      setError('Error al cargar la lista de PLCs.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPlcs();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este PLC?')) return;
    
    try {
      await deletePlcService.deletePlc(id);
      fetchPlcs();
    } catch (err: any) {
      alert(err.message || 'Error al eliminar el PLC.');
    }
  };

  const handleEdit = (_plc: Plc) => {
    alert('Funcionalidad de edición en construcción. Serás notificado cuando esté lista.');
  };

  return (
    <Page 
      title="Gestión de PLCs" 
      description="Administra los Controladores Lógicos Programables y su mapa de registros."
      action={{
        icon: <FiPlus />,
        label: "Nuevo PLC",
        onClick: () => setIsModalOpen(true)
      }}
    >
      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            Cargando PLCs...
          </div>
        ) : (
          <PlcTable 
            plcs={plcs} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        )}
      </div>

      <PlcFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchPlcs}
      />
    </Page>
  );
};
