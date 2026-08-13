import { useState, useCallback } from 'react';
import type { User, CreateUserPayload, UpdateUserPayload } from '../../../../domain/User';
import { listUsersService } from '../../../../application/service/ListUsersService';
import { createUserService } from '../../../../application/service/CreateUserService';
import { updateUserService } from '../../../../application/service/UpdateUserService';
import { deleteUserService } from '../../../../application/service/DeleteUserService';
import { activateUserService } from '../../../../application/service/ActivateUserService';
import { getErrorMessage } from '../../../../../../shared/api';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Carga la lista completa de usuarios registrados.
   */
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await listUsersService.execute();
      setUsers(data);
      return data;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al cargar la lista de usuarios.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Crea un nuevo usuario en la plataforma.
   */
  const createUser = useCallback(async (dto: CreateUserPayload) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await createUserService.execute(dto);
      await fetchUsers();
      return result;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al registrar el usuario.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchUsers]);

  /**
   * Actualiza los datos de un usuario existente.
   */
  const updateUser = useCallback(async (id: string, dto: UpdateUserPayload) => {
    setIsLoading(true);
    setError(null);
    try {
      const updated = await updateUserService.execute(id, dto);
      await fetchUsers();
      return updated;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al actualizar el usuario.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchUsers]);

  /**
   * Realiza eliminación lógica (soft delete) de un usuario.
   */
  const deleteUser = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await deleteUserService.execute(id);
      await fetchUsers();
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al eliminar el usuario.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchUsers]);

  /**
   * Reactiva un usuario deshabilitado.
   */
  const activateUser = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await activateUserService.execute(id);
      await fetchUsers();
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al reactivar el usuario.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchUsers]);

  return {
    users,
    isLoading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    activateUser,
  };
};
