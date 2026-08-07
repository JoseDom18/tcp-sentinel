import React from 'react';
import type { User } from '../../../../domain/User';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { MdRestore } from 'react-icons/md';
import { DataTable, type ColumnDef } from '../../../../../common/adapter/in/ui/DataTable';

interface UsersTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
  onActivate: (id: string) => void;
}

export const UsersTable: React.FC<UsersTableProps> = ({
  users,
  onEdit,
  onDelete,
  onActivate,
}) => {
  const columns: ColumnDef<User>[] = [
    {
      header: 'Usuario',
      accessorKey: 'userName',
      cell: (row) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
            {row.userName.charAt(0).toUpperCase()}
          </div>
          <span className="font-medium">{row.userName}</span>
        </div>
      ),
    },
    {
      header: 'Nombre Completo',
      cell: (row) => (
        <span>{row.name === 'Por definir' ? <span className="text-gray-400 italic">Pendiente de configuración</span> : `${row.name} ${row.lastName}`}</span>
      ),
    },
    {
      header: 'Rol',
      cell: (row) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
          row.role === 'ADMIN' 
            ? 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800' 
            : 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800'
        }`}>
          {row.role}
        </span>
      ),
    },
    {
      header: 'Estado',
      cell: (row) => (
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${row.isActive ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
          <span>{row.isActive ? 'Activo' : 'Inactivo'}</span>
        </div>
      ),
    },
    {
      header: 'Acciones',
      cell: (row) => (
        <div className="flex space-x-2">
          {row.isActive ? (
            <>
              <button 
                className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                title="Editar Usuario"
                onClick={() => onEdit(row)}
              >
                <FiEdit2 size={18} />
              </button>
              <button 
                className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                title="Eliminar Usuario"
                onClick={() => onDelete(row.id)}
              >
                <FiTrash2 size={18} />
              </button>
            </>
          ) : (
            <button 
              className="p-1.5 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg transition-colors"
              title="Reactivar Usuario"
              onClick={() => onActivate(row.id)}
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
      data={users}
      columns={columns}
      keyExtractor={(u) => u.id}
    />
  );
};
