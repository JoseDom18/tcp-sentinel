import React from 'react';
import { FiX, FiCheckCircle } from 'react-icons/fi';

export interface BaseModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  success?: boolean;
  successMessage?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export const BaseModal: React.FC<BaseModalProps> = ({
  isOpen,
  title,
  onClose,
  success = false,
  successMessage = 'Operación exitosa',
  children,
  maxWidthClass = 'max-w-3xl',
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm transition-opacity">
      <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full ${maxWidthClass} max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200`}>
        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-700 shrink-0">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
          <button onClick={onClose} className="cursor-pointer text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
            <FiX size={24} />
          </button>
        </div>
        
        <div className="overflow-y-auto">
          {success ? (
            <div className="p-8 flex flex-col items-center justify-center space-y-4">
              <FiCheckCircle className="text-green-500 w-16 h-16 animate-bounce" />
              <p className="text-lg font-medium text-gray-900 dark:text-white">{successMessage}</p>
            </div>
          ) : (
            children
          )}
        </div>
      </div>
    </div>
  );
};
