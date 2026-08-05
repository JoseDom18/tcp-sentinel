import React, { useEffect, useState } from 'react';
import { DataTable } from '../../../../common/adapter/in/ui/DataTable';
import type { ColumnDef } from '../../../../common/adapter/in/ui/DataTable';
import { UsersApi } from '../../out/api/UsersApi';
import type { UserResponse } from '../../out/api/UsersApiTypes';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';
import { MdRestore } from 'react-icons/md';
import { CreateUserModal } from './CreateUserModal';
import { EditUserModal } from './EditUserModal';
import { ConfirmModal } from '../../../../common/adapter/in/ui/ConfirmModal';

export const UsersView: React.FC = () => {
  const [users, setUsers] = useState<UserResponse[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUserForEdit, setSelectedUserForEdit] = useState<UserResponse | null>(null);
  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const closeConfirm = () => setConfirmConfig({ ...confirmConfig, isOpen: false });

  const fetchUsers = async () => {
    try {
      const data = await UsersApi.listUsers();
      setUsers(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar la lista de usuarios.');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = (id: string) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Eliminar Usuario',
      message: '¿Estás seguro de eliminar este usuario? (Soft delete)',
      onConfirm: async () => {
        try {
          await UsersApi.deleteUser(id);
          fetchUsers();
          closeConfirm();
        } catch (err) {
          alert('Error al eliminar usuario');
        }
      }
    });
  };

  const handleActivate = (id: string) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Reactivar Usuario',
      message: '¿Estás seguro de reactivar este usuario?',
      onConfirm: async () => {
        try {
          await UsersApi.activateUser(id);
          fetchUsers();
          closeConfirm();
        } catch (err) {
          alert('Error al reactivar usuario');
        }
      }
    });
  };

  const handleEdit = (user: UserResponse) => {
    setSelectedUserForEdit(user);
    setIsEditModalOpen(true);
  };

  const columns: ColumnDef<UserResponse>[] = [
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
                onClick={() => handleEdit(row)}
              >
                <FiEdit2 size={18} />
              </button>
              <button 
                className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                title="Eliminar Usuario"
                onClick={() => handleDelete(row.id)}
              >
                <FiTrash2 size={18} />
              </button>
            </>
          ) : (
            <button 
              className="p-1.5 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg transition-colors"
              title="Reactivar Usuario"
              onClick={() => handleActivate(row.id)}
            >
              <MdRestore size={20} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Gestión de Usuarios</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Administra los accesos y roles del sistema.</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-lg shadow-indigo-500/30 transition-all active:scale-95"
        >
          <FiPlus className="mr-2" size={20} />
          Nuevo Usuario
        </button>
      </div>

      {error ? (
        <div className="p-4 bg-red-50 dark:bg-red-900/30 text-red-600 rounded-xl">{error}</div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <DataTable
            data={users}
            columns={columns}
            keyExtractor={(u) => u.id}
          />
        </div>
      )}

      <CreateUserModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={fetchUsers}
      />
      
      <EditUserModal
        isOpen={isEditModalOpen}
        user={selectedUserForEdit}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={fetchUsers}
      />

      <ConfirmModal
        isOpen={confirmConfig.isOpen}
        title={confirmConfig.title}
        message={confirmConfig.message}
        onConfirm={confirmConfig.onConfirm}
        onCancel={closeConfirm}
      />
    </div>
  );
};
