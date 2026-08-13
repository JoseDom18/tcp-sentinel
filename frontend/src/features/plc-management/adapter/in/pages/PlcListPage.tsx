import React, { useState, useEffect } from 'react';
import { Page } from '../../../../layout/adapter/in/ui/Page';
import { FiPlus } from 'react-icons/fi';
import { PlcTable } from '../components/PlcTable';
import { PlcFormModal } from '../components/PlcFormModal';
import { ConfirmModal } from '../../../../common/adapter/in/ui/ConfirmModal';
import { usePlcManagement } from '../hooks/usePlcManagement';
import type { Plc } from '../../../domain/types';

export const PlcListPage: React.FC = () => {
  // Custom Hook para orquestación de la feature PLC Management
  const {
    plcs,
    isLoading,
    error,
    fetchPlcs,
    getPlcById,
    createPlc,
    updatePlc,
    deletePlc,
  } = usePlcManagement();

  // Estados de modales e interfaz
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlc, setSelectedPlc] = useState<Plc | undefined>(undefined);
  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const closeConfirm = () => setConfirmConfig((prev) => ({ ...prev, isOpen: false }));

  // Carga inicial al montar la página
  useEffect(() => {
    fetchPlcs();
  }, [fetchPlcs]);

  /**
   * Handler: handleOpenCreateModal
   * Invocado por: Botón "Nuevo PLC" en la cabecera de la página
   * Acción: Resetea el PLC seleccionado y abre el modal <PlcFormModal /> para creación
   */
  const handleOpenCreateModal = () => {
    setSelectedPlc(undefined);
    setIsModalOpen(true);
  };

  /**
   * Handler: handleOpenEditModal
   * Invocado por: Componente <PlcTable /> al hacer clic en editar un PLC
   * Acción: Establece el PLC a editar y abre el modal <PlcFormModal />
   */
  const handleOpenEditModal = (plcToEdit: Plc) => {
    setSelectedPlc(plcToEdit);
    setIsModalOpen(true);
  };

  /**
   * Handler: handleSavePlc
   * Invocado por: Componente <PlcFormModal /> al enviar el formulario
   * Acción: Ejecuta 'updatePlc' o 'createPlc' a través del hook usePlcManagement
   */
  const handleSavePlc = async (plcData: Plc) => {
    if (plcData.id) {
      await updatePlc(plcData.id, plcData);
    } else {
      await createPlc(plcData);
    }
  };

  /**
   * Handler: handleFetchPlcDetails
   * Invocado por: Componente <PlcFormModal /> al abrir en modo edición para refrescar detalles
   * Acción: Ejecuta 'getPlcById' a través del hook usePlcManagement
   */
  const handleFetchPlcDetails = async (id: string) => {
    return await getPlcById(id);
  };

  /**
   * Handler: handleDeletePlc
   * Invocado por: Componente <PlcTable /> al hacer clic en eliminar un PLC
   * Acción: Muestra diálogo de confirmación y ejecuta 'deletePlc' a través del hook
   */
  const handleDeletePlc = (id: string) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Eliminar PLC',
      message: '¿Estás seguro de que deseas eliminar este PLC?',
      onConfirm: async () => {
        try {
          await deletePlc(id);
          closeConfirm();
        } catch {
          // El error es manejado por el hook usePlcManagement
          closeConfirm();
        }
      },
    });
  };

  return (
    <Page
      title="Gestión de PLCs"
      description="Administra los Controladores Lógicos Programables y su mapa de registros."
      action={{
        icon: <FiPlus />,
        label: 'Nuevo PLC',
        onClick: handleOpenCreateModal,
      }}
    >
      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {isLoading && plcs.length === 0 ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            Cargando PLCs...
          </div>
        ) : (
          <PlcTable
            plcs={plcs}
            onEdit={handleOpenEditModal}
            onDelete={handleDeletePlc}
          />
        )}
      </div>

      <PlcFormModal
        isOpen={isModalOpen}
        plc={selectedPlc}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedPlc(undefined);
        }}
        onSuccess={() => setIsModalOpen(false)}
        onSave={handleSavePlc}
        onFetchDetails={handleFetchPlcDetails}
      />

      <ConfirmModal
        isOpen={confirmConfig.isOpen}
        title={confirmConfig.title}
        message={confirmConfig.message}
        onConfirm={confirmConfig.onConfirm}
        onCancel={closeConfirm}
      />
    </Page>
  );
};
