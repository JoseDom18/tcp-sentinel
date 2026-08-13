import React, { useState } from 'react';
import { FiUserPlus, FiX, FiCheck } from 'react-icons/fi';
import { createAuxiliaryService } from '../../../../auxiliary/application/service/CreateAuxiliaryService';
import { getErrorMessage } from '../../../../../shared/api';

interface InlineAuxiliaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuxiliaryCreated: (newAux: { id: string; fullName: string }) => void;
}

export const InlineAuxiliaryModal: React.FC<InlineAuxiliaryModalProps> = ({
  isOpen,
  onClose,
  onAuxiliaryCreated,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError('Nombre y apellidos son obligatorios');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const fullName = `${firstName.trim()} ${lastName.trim()}`;
      const created = await createAuxiliaryService.execute({ fullName });
      onAuxiliaryCreated({
        id: created.id,
        fullName: created.fullName,
      });
      setFirstName('');
      setLastName('');
      onClose();
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Error al registrar auxiliar.'));
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-gray-700 pb-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <FiUserPlus className="w-5 h-5" />
            <h3 className="text-base font-bold text-white">Dar de Alta Auxiliar Nuevo</h3>
          </div>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-white">
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="p-3 text-xs text-red-400 bg-red-950/50 border border-red-800 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Nombre(s) *</label>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Apellidos *</label>
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs text-gray-400 hover:bg-gray-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg disabled:opacity-50"
            >
              <FiCheck className="w-4 h-4" /> Registras y Asignar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
