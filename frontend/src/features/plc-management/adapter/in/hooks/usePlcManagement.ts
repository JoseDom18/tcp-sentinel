import { useState, useCallback } from 'react';
import type { Plc } from '../../../domain/types';
import { listPlcsService } from '../../../application/service/ListPlcsService';
import { getPlcService } from '../../../application/service/GetPlcService';
import { plcService } from '../../../application/service/PlcService';
import { updatePlcService } from '../../../application/service/UpdatePlcService';
import { deletePlcService } from '../../../application/service/DeletePlcService';
import { getErrorMessage } from '../../../../../shared/api';

export const usePlcManagement = () => {
  const [plcs, setPlcs] = useState<Plc[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Carga la lista de PLCs configurados.
   */
  const fetchPlcs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await listPlcsService.listPlcs();
      setPlcs(data);
      return data;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al cargar la lista de PLCs.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Obtiene la información detallada de un PLC por su ID.
   */
  const getPlcById = useCallback(async (id: string) => {
    try {
      return await getPlcService.getPlc(id);
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al obtener detalles del PLC.');
      setError(msg);
      throw err;
    }
  }, []);

  /**
   * Registra un nuevo PLC en el sistema.
   */
  const createPlc = useCallback(async (plcData: Plc) => {
    setIsLoading(true);
    setError(null);
    try {
      const created = await plcService.createPlc(plcData);
      await fetchPlcs();
      return created;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al registrar el PLC.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchPlcs]);

  /**
   * Actualiza los datos o mapa de registros de un PLC existente.
   */
  const updatePlc = useCallback(async (id: string, plcData: Plc) => {
    setIsLoading(true);
    setError(null);
    try {
      const updated = await updatePlcService.updatePlc(id, plcData);
      await fetchPlcs();
      return updated;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al actualizar el PLC.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchPlcs]);

  /**
   * Elimina un PLC por su ID.
   */
  const deletePlc = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await deletePlcService.deletePlc(id);
      await fetchPlcs();
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al eliminar el PLC.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchPlcs]);

  return {
    plcs,
    isLoading,
    error,
    fetchPlcs,
    getPlcById,
    createPlc,
    updatePlc,
    deletePlc,
  };
};
