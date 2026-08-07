import React from 'react';
import type { Auxiliary } from '../../../../domain/Auxiliary';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { MdRestore } from 'react-icons/md';
import { DataTable, type ColumnDef } from '../../../../../common/adapter/in/ui/DataTable';

interface AuxiliaryTableProps {
  auxiliaries: Auxiliary[];
  onEdit: (auxiliary: Auxiliary) => void;
  onDelete: (auxiliary: Auxiliary) => void;
  onReactivate: (auxiliary: Auxiliary) => void;
}

export const AuxiliaryTable: React.FC<AuxiliaryTableProps> = ({
  auxiliaries,
  onEdit,
  onDelete,
  onReactivate,
}) => {
  const columns: ColumnDef<Auxiliary>[] = [
    {
      header: 'Nombre Completo',
      accessorKey: 'fullName',
    },
    {
      header: 'Estado',
      cell: (aux) => (
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${aux.isActive ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
          <span>{aux.isActive ? 'Activo' : 'Inactivo'}</span>
        </div>
      ),
    },
    {
      header: 'Creado el',
      cell: (aux) => new Date(aux.createdAt).toLocaleDateString(),
    },
    {
      header: 'Acciones',
      cell: (aux) => (
        <div className="flex space-x-2">
          {aux.isActive ? (
            <>
              <button 
                className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                title="Editar Auxiliar"
                onClick={() => onEdit(aux)}
              >
                <FiEdit2 size={18} />
              </button>
              <button 
                className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                title="Eliminar Auxiliar"
                onClick={() => onDelete(aux)}
              >
                <FiTrash2 size={18} />
              </button>
            </>
          ) : (
            <button 
              className="p-1.5 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg transition-colors"
              title="Reactivar Auxiliar"
              onClick={() => onReactivate(aux)}
            >
              <MdRestore size={20} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <DataTable
      data={auxiliaries}
      columns={columns}
      keyExtractor={(aux) => aux.id}
    />
  );
};
