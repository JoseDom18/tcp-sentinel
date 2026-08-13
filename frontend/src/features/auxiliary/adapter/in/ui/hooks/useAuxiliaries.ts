import { useState, useCallback } from 'react';
import type { Auxiliary, CreateAuxiliaryPayload, UpdateAuxiliaryPayload } from '../../../../domain/Auxiliary';
import { listAuxiliariesService } from '../../../../application/service/ListAuxiliariesService';
import { createAuxiliaryService } from '../../../../application/service/CreateAuxiliaryService';
import { updateAuxiliaryService } from '../../../../application/service/UpdateAuxiliaryService';
import { deleteAuxiliaryService } from '../../../../application/service/DeleteAuxiliaryService';
import { getErrorMessage } from '../../../../../../shared/api';

export const useAuxiliaries = () => {
  const [auxiliaries, setAuxiliaries] = useState<Auxiliary[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Carga la lista completa de auxiliares.
   */
  const fetchAuxiliaries = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await listAuxiliariesService.execute();
      setAuxiliaries(data);
      return data;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al cargar los auxiliares.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Crea un nuevo auxiliar.
   */
  const createAuxiliary = useCallback(async (payload: CreateAuxiliaryPayload) => {
    setIsLoading(true);
    setError(null);
    try {
      const created = await createAuxiliaryService.execute(payload);
      await fetchAuxiliaries();
      return created;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al crear el auxiliar.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchAuxiliaries]);

  /**
   * Actualiza los datos o estado de un auxiliar.
   */
  const updateAuxiliary = useCallback(async (id: string, payload: UpdateAuxiliaryPayload) => {
    setIsLoading(true);
    setError(null);
    try {
      const updated = await updateAuxiliaryService.execute(id, payload);
      await fetchAuxiliaries();
      return updated;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al actualizar el auxiliar.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchAuxiliaries]);

  /**
   * Elimina lógicamente a un auxiliar.
   */
  const deleteAuxiliary = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await deleteAuxiliaryService.execute(id);
      await fetchAuxiliaries();
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al eliminar el auxiliar.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchAuxiliaries]);

  return {
    auxiliaries,
    isLoading,
    error,
    fetchAuxiliaries,
    createAuxiliary,
    updateAuxiliary,
    deleteAuxiliary,
  };
};
