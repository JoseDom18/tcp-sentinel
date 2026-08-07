import React, { useEffect, useState } from 'react';
import type { User } from '../../../../domain/User';
import { FiPlus } from 'react-icons/fi';
import { UsersTable } from '../components/UsersTable';
import { CreateUserModal } from '../components/CreateUserModal';
import { EditUserModal } from '../components/EditUserModal';
import { ConfirmModal } from '../../../../../common/adapter/in/ui/ConfirmModal';
import { Page } from '../../../../../layout/adapter/in/ui/Page';
import { listUsersService } from '../../../../application/service/ListUsersService';
import { deleteUserService } from '../../../../application/service/DeleteUserService';
import { activateUserService } from '../../../../application/service/ActivateUserService';

export const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUserForEdit, setSelectedUserForEdit] = useState<User | null>(null);
  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const closeConfirm = () => setConfirmConfig({ ...confirmConfig, isOpen: false });

  const fetchUsers = async () => {
    try {
      const data = await listUsersService.execute();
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
          await deleteUserService.execute(id);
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
          await activateUserService.execute(id);
          fetchUsers();
          closeConfirm();
        } catch (err) {
          alert('Error al reactivar usuario');
        }
      }
    });
  };

  const handleEdit = (user: User) => {
    setSelectedUserForEdit(user);
    setIsEditModalOpen(true);
  };

  return (
    <Page 
      title="Gestión de Usuarios" 
      description="Administra los accesos y roles del sistema."
      actionElement={
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-lg shadow-indigo-500/30 transition-all active:scale-95"
        >
          <FiPlus className="mr-2" size={20} />
          Nuevo Usuario
        </button>
      }
    >
      {error ? (
        <div className="p-4 bg-red-50 dark:bg-red-900/30 text-red-600 rounded-xl">{error}</div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <UsersTable 
            users={users} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
            onActivate={handleActivate} 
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
    </Page>
  );
};
