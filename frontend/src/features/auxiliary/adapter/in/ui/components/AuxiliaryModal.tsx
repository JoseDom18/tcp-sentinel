import React, { useState, useEffect } from 'react';
import type { Auxiliary, CreateAuxiliaryPayload, UpdateAuxiliaryPayload } from '../../../../domain/Auxiliary';
import { BaseModal } from '../../../../../common/adapter/in/ui/BaseModal';

interface AuxiliaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (payload: CreateAuxiliaryPayload | UpdateAuxiliaryPayload) => Promise<void>;
  auxiliary?: Auxiliary; // Si está presente, estamos en modo edición
}

export const AuxiliaryModal: React.FC<AuxiliaryModalProps> = ({
  isOpen,
  onClose,
  onSave,
  auxiliary,
}) => {
  const [fullName, setFullName] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditMode = !!auxiliary;

  useEffect(() => {
    if (isOpen) {
      if (auxiliary) {
        setFullName(auxiliary.fullName);
        setIsActive(auxiliary.isActive);
      } else {
        setFullName('');
        setIsActive(true);
      }
      setError(null);
    }
  }, [isOpen, auxiliary]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('El nombre completo es obligatorio.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    
    try {
      if (isEditMode) {
        await onSave({ fullName, isActive } as UpdateAuxiliaryPayload);
      } else {
        await onSave({ fullName } as CreateAuxiliaryPayload);
      }
      onClose();
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado al guardar.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Editar Auxiliar' : 'Registrar Nuevo Auxiliar'}
    >
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {error && (
          <div className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-900/30 rounded-lg">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Nombre Completo
          </label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all outline-none"
            placeholder="Ej. Juan Pérez"
            disabled={isSubmitting}
          />
        </div>

        {isEditMode && (
          <>
            <div className="flex flex-col justify-center items-start pt-2">
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} disabled={isSubmitting} />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                <span className="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                  Estado: {isActive ? 'Activo' : 'Inactivo'}
                </span>
              </label>
            </div>

            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 space-y-2">
              <div className="flex justify-between">
                <span>Fecha de Creación:</span>
                <span>{new Date(auxiliary.createdAt).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Última Modificación:</span>
                <span>{new Date(auxiliary.modifiedAt).toLocaleString()}</span>
              </div>
            </div>
          </>
        )}

        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-5 py-2.5 text-sm font-medium cursor-pointer text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors mr-3"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2.5 text-sm font-medium text-white cursor-pointer bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-lg transition-colors shadow-lg shadow-indigo-500/30"
          >
            {isSubmitting ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </form>
    </BaseModal>
  );
};
