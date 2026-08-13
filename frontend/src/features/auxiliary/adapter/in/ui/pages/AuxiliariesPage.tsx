import React, { useEffect, useState } from 'react';
import type { Auxiliary, CreateAuxiliaryPayload, UpdateAuxiliaryPayload } from '../../../../domain/Auxiliary';
import { AuxiliaryTable } from '../components/AuxiliaryTable';
import { AuxiliaryModal } from '../components/AuxiliaryModal';
import { ConfirmModal } from '../../../../../common/adapter/in/ui/ConfirmModal';
import { Page } from '../../../../../layout/adapter/in/ui/Page';
import { useAuxiliaries } from '../hooks/useAuxiliaries';
import { FiPlus } from 'react-icons/fi';

export const AuxiliariesPage: React.FC = () => {
  // Custom Hook para orquestación de la feature Auxiliares
  const {
    auxiliaries,
    isLoading,
    error,
    fetchAuxiliaries,
    createAuxiliary,
    updateAuxiliary,
    deleteAuxiliary,
  } = useAuxiliaries();

  // Estados de interfaz y modales
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAuxiliary, setSelectedAuxiliary] = useState<Auxiliary | undefined>(undefined);
  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const closeConfirm = () => setConfirmConfig((prev) => ({ ...prev, isOpen: false }));

  // Carga inicial de auxiliares al montar la página
  useEffect(() => {
    fetchAuxiliaries();
  }, [fetchAuxiliaries]);

  /**
   * Handler: handleOpenCreateModal
   * Invocado por: Botón "Nuevo Auxiliar" en el Header de la página
   * Acción: Limpia la selección y abre el modal <AuxiliaryModal /> para creación
   */
  const handleOpenCreateModal = () => {
    setSelectedAuxiliary(undefined);
    setIsModalOpen(true);
  };

  /**
   * Handler: handleOpenEditModal
   * Invocado por: Componente <AuxiliaryTable /> al hacer clic en editar un registro
   * Acción: Selecciona el auxiliar y abre el modal <AuxiliaryModal /> en modo edición
   */
  const handleOpenEditModal = (aux: Auxiliary) => {
    setSelectedAuxiliary(aux);
    setIsModalOpen(true);
  };

  /**
   * Handler: handleSaveAuxiliary
   * Invocado por: Componente <AuxiliaryModal /> al enviar el formulario
   * Acción: Ejecuta 'createAuxiliary' o 'updateAuxiliary' a través del hook useAuxiliaries
   */
  const handleSaveAuxiliary = async (payload: CreateAuxiliaryPayload | UpdateAuxiliaryPayload) => {
    if (selectedAuxiliary) {
      await updateAuxiliary(selectedAuxiliary.id, payload as UpdateAuxiliaryPayload);
    } else {
      await createAuxiliary(payload as CreateAuxiliaryPayload);
    }
  };

  /**
   * Handler: handleDeleteAuxiliary
   * Invocado por: Componente <AuxiliaryTable /> al presionar la acción de eliminar
   * Acción: Abre diálogo de confirmación y ejecuta 'deleteAuxiliary' a través del hook
   */
  const handleDeleteAuxiliary = (aux: Auxiliary) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Eliminar Auxiliar',
      message: `¿Está seguro que desea eliminar a ${aux.fullName}?`,
      onConfirm: async () => {
        try {
          await deleteAuxiliary(aux.id);
          closeConfirm();
        } catch {
          // El error es gestionado por el hook useAuxiliaries
          closeConfirm();
        }
      },
    });
  };

  /**
   * Handler: handleReactivateAuxiliary
   * Invocado por: Componente <AuxiliaryTable /> al presionar la acción de reactivar
   * Acción: Abre diálogo de confirmación y ejecuta 'updateAuxiliary' reactivando el registro
   */
  const handleReactivateAuxiliary = (aux: Auxiliary) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Reactivar Auxiliar',
      message: `¿Está seguro que desea reactivar a ${aux.fullName}?`,
      onConfirm: async () => {
        try {
          await updateAuxiliary(aux.id, {
            fullName: aux.fullName,
            isActive: true,
          });
          closeConfirm();
        } catch {
          // El error es gestionado por el hook useAuxiliaries
          closeConfirm();
        }
      },
    });
  };

  return (
    <Page
      title="Auxiliares"
      description="Gestión de módulos auxiliares."
      action={{
        icon: <FiPlus />,
        label: 'Nuevo Auxiliar',
        onClick: handleOpenCreateModal,
      }}
    >
      {error && (
        <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4 text-red-700 rounded-md shadow-sm">
          {error}
        </div>
      )}

      {isLoading && auxiliaries.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <AuxiliaryTable
            auxiliaries={auxiliaries}
            onEdit={handleOpenEditModal}
            onDelete={handleDeleteAuxiliary}
            onReactivate={handleReactivateAuxiliary}
          />
        </div>
      )}

      <AuxiliaryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveAuxiliary}
        auxiliary={selectedAuxiliary}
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
