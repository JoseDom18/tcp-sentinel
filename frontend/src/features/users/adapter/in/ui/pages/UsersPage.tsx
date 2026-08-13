import React, { useEffect, useState } from 'react';
import type { User, CreateUserPayload, UpdateUserPayload } from '../../../../domain/User';
import { FiPlus } from 'react-icons/fi';
import { UsersTable } from '../components/UsersTable';
import { CreateUserModal } from '../components/CreateUserModal';
import { EditUserModal } from '../components/EditUserModal';
import { ConfirmModal } from '../../../../../common/adapter/in/ui/ConfirmModal';
import { Page } from '../../../../../layout/adapter/in/ui/Page';
import { useUsers } from '../hooks/useUsers';

export const UsersPage: React.FC = () => {
  // Custom Hook de React para la orquestación y gestión de estado de Usuarios
  const {
    users,
    isLoading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    activateUser,
  } = useUsers();

  // Estados de modales y diálogos de confirmación
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUserForEdit, setSelectedUserForEdit] = useState<User | null>(null);
  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const closeConfirm = () => setConfirmConfig((prev) => ({ ...prev, isOpen: false }));

  // Carga inicial de usuarios al montar el componente
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  /**
   * Handler: handleCreateUser
   * Invocado por: Componente <CreateUserModal /> al enviar el formulario
   * Acción: Ejecuta 'createUser' (CreateUserService) a través del hook useUsers
   */
  const handleCreateUser = async (dto: CreateUserPayload) => {
    await createUser(dto);
  };

  /**
   * Handler: handleUpdateUser
   * Invocado por: Componente <EditUserModal /> al guardar los cambios de un usuario
   * Acción: Ejecuta 'updateUser' (UpdateUserService) a través del hook useUsers
   */
  const handleUpdateUser = async (id: string, dto: UpdateUserPayload) => {
    await updateUser(id, dto);
  };

  /**
   * Handler: handleDeleteUser
   * Invocado por: Componente <UsersTable /> al presionar la acción de eliminar
   * Acción: Abre el modal de confirmación y ejecuta 'deleteUser' (DeleteUserService)
   */
  const handleDeleteUser = (id: string) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Eliminar Usuario',
      message: '¿Estás seguro de eliminar este usuario? (Soft delete)',
      onConfirm: async () => {
        try {
          await deleteUser(id);
          closeConfirm();
        } catch {
          // El error es manejado por el hook useUsers
        }
      },
    });
  };

  /**
   * Handler: handleActivateUser
   * Invocado por: Componente <UsersTable /> al presionar la acción de reactivar
   * Acción: Abre el modal de confirmación y ejecuta 'activateUser' (ActivateUserService)
   */
  const handleActivateUser = (id: string) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Reactivar Usuario',
      message: '¿Estás seguro de reactivar este usuario?',
      onConfirm: async () => {
        try {
          await activateUser(id);
          closeConfirm();
        } catch {
          // El error es manejado por el hook useUsers
        }
      },
    });
  };

  /**
   * Handler: handleEditClick
   * Invocado por: Componente <UsersTable /> al presionar el botón de editar
   * Acción: Selecciona el usuario y abre el modal <EditUserModal />
   */
  const handleEditClick = (user: User) => {
    setSelectedUserForEdit(user);
    setIsEditModalOpen(true);
  };

  return (
    <Page
      title="Gestión de Usuarios"
      description="Administra los accesos y roles del sistema."
      action={{
        icon: <FiPlus />,
        label: 'Nuevo Usuario',
        onClick: () => setIsCreateModalOpen(true),
      }}
    >
      {error ? (
        <div className="p-4 bg-red-50 dark:bg-red-900/30 text-red-600 rounded-xl">{error}</div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {isLoading && users.length === 0 ? (
            <div className="p-8 text-center text-gray-500">Cargando usuarios...</div>
          ) : (
            <UsersTable
              users={users}
              onEdit={handleEditClick}
              onDelete={handleDeleteUser}
              onActivate={handleActivateUser}
            />
          )}
        </div>
      )}

      <CreateUserModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateUser}
      />

      <EditUserModal
        isOpen={isEditModalOpen}
        user={selectedUserForEdit}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={() => setIsEditModalOpen(false)}
        onSubmit={handleUpdateUser}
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
