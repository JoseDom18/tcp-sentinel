import React, { useEffect, useState } from 'react';
import type { Auxiliary, CreateAuxiliaryPayload, UpdateAuxiliaryPayload } from '../../../../domain/Auxiliary';
import { AuxiliaryTable } from '../components/AuxiliaryTable';
import { AuxiliaryModal } from '../components/AuxiliaryModal';
import { ConfirmModal } from '../../../../../common/adapter/in/ui/ConfirmModal';
import { Page } from '../../../../../layout/adapter/in/ui/Page';
import { listAuxiliariesService } from '../../../../application/service/ListAuxiliariesService';
import { createAuxiliaryService } from '../../../../application/service/CreateAuxiliaryService';
import { updateAuxiliaryService } from '../../../../application/service/UpdateAuxiliaryService';
import { deleteAuxiliaryService } from '../../../../application/service/DeleteAuxiliaryService';
import { FiPlus } from 'react-icons/fi';

export const AuxiliariesPage: React.FC = () => {
  const [auxiliaries, setAuxiliaries] = useState<Auxiliary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAuxiliary, setSelectedAuxiliary] = useState<Auxiliary | undefined>(undefined);
  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const closeConfirm = () => setConfirmConfig({ ...confirmConfig, isOpen: false });

  const loadAuxiliaries = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await listAuxiliariesService.execute();
      setAuxiliaries(data);
    } catch (err: any) {
      setError(err.message || 'Error al cargar los auxiliares.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAuxiliaries();
  }, []);

  const handleOpenCreateModal = () => {
    setSelectedAuxiliary(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (aux: Auxiliary) => {
    setSelectedAuxiliary(aux);
    setIsModalOpen(true);
  };

  const handleDelete = (aux: Auxiliary) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Eliminar Auxiliar',
      message: `¿Está seguro que desea eliminar a ${aux.fullName}?`,
      onConfirm: async () => {
        try {
          await deleteAuxiliaryService.execute(aux.id);
          await loadAuxiliaries();
          closeConfirm();
        } catch (err: any) {
          setError(err.message || 'Error al eliminar el auxiliar.');
          closeConfirm();
        }
      }
    });
  };

  const handleReactivate = (aux: Auxiliary) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Reactivar Auxiliar',
      message: `¿Está seguro que desea reactivar a ${aux.fullName}?`,
      onConfirm: async () => {
        try {
          await updateAuxiliaryService.execute(aux.id, {
            fullName: aux.fullName,
            isActive: true
          });
          await loadAuxiliaries();
          closeConfirm();
        } catch (err: any) {
          setError(err.message || 'Error al reactivar el auxiliar.');
          closeConfirm();
        }
      }
    });
  };

  const handleSave = async (payload: CreateAuxiliaryPayload | UpdateAuxiliaryPayload) => {
    if (selectedAuxiliary) {
      await updateAuxiliaryService.execute(selectedAuxiliary.id, payload as UpdateAuxiliaryPayload);
    } else {
      await createAuxiliaryService.execute(payload as CreateAuxiliaryPayload);
    }
    await loadAuxiliaries();
  };

  return (
    <Page
      title="Auxiliares"
      description="Gestión de módulos auxiliares."
      actionElement={
        <button
          onClick={handleOpenCreateModal}
          className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-lg shadow-indigo-500/30 transition-all active:scale-95"
        >
          <FiPlus className="mr-2" size={20} />
          Nuevo Auxiliar
        </button>
      }
    >
      {error && (
        <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4 text-red-700 rounded-md shadow-sm">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <AuxiliaryTable
            auxiliaries={auxiliaries}
            onEdit={handleOpenEditModal}
            onDelete={handleDelete}
            onReactivate={handleReactivate}
          />
        </div>
      )}

      <AuxiliaryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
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
