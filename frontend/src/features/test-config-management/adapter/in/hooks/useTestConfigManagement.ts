import { useState, useCallback } from 'react';
import { getErrorMessage } from '../../../../../shared/api';
import { getTestDefinitionsService } from '../../../application/service/GetTestDefinitionsService';
import { getTestDefinitionByIdService } from '../../../application/service/GetTestDefinitionByIdService';
import { createTestDefinitionService } from '../../../application/service/CreateTestDefinitionService';
import { updateTestDefinitionService } from '../../../application/service/UpdateTestDefinitionService';
import { deleteTestDefinitionService } from '../../../application/service/DeleteTestDefinitionService';
import { reorderCheckpointsService } from '../../../application/service/ReorderCheckpointsService';
import { listPlcsApiClient } from '../../../../plc-management/adapter/out/ListPlcsApiClient';
import type { TestDefinition, CreateTestDefinitionDto, UpdateTestDefinitionDto, ReorderCheckpointsDto } from '../../../domain/types';
import type { Plc } from '../../../../plc-management/domain/types';

export function useTestConfigManagement() {
  const [tests, setTests] = useState<TestDefinition[]>([]);
  const [availablePlcs, setAvailablePlcs] = useState<Plc[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Carga la lista de tests configurados, aplicando filtro opcional de búsqueda.
   */
  const loadTests = useCallback(async (search?: string): Promise<TestDefinition[]> => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTestDefinitionsService.execute(search);
      setTests(data);
      return data;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al cargar las configuraciones de test.');
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Carga la lista de PLCs disponibles para asignación a los tests.
   */
  const loadAvailablePlcs = useCallback(async (): Promise<Plc[]> => {
    try {
      const plcs = await listPlcsApiClient.listPlcs();
      setAvailablePlcs(plcs);
      return plcs;
    } catch (err: unknown) {
      console.error('Error al cargar PLCs:', err);
      return [];
    }
  }, []);

  /**
   * Obtiene la definición completa de un test con sus checkpoints por ID.
   */
  const getTestDetails = useCallback(async (id: string): Promise<TestDefinition> => {
    setLoading(true);
    setError(null);
    try {
      return await getTestDefinitionByIdService.execute(id);
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al obtener los detalles del test.');
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Registra una nueva configuración de test.
   */
  const createTest = useCallback(async (dto: CreateTestDefinitionDto): Promise<TestDefinition> => {
    setLoading(true);
    setError(null);
    try {
      const newTest = await createTestDefinitionService.execute(dto);
      setTests((prev) => [newTest, ...prev]);
      return newTest;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al crear la configuración del test.');
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Actualiza una configuración de test existente.
   */
  const updateTest = useCallback(async (id: string, dto: UpdateTestDefinitionDto): Promise<TestDefinition> => {
    setLoading(true);
    setError(null);
    try {
      const updated = await updateTestDefinitionService.execute(id, dto);
      setTests((prev) => prev.map((t) => (t.id === id ? updated : t)));
      return updated;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al actualizar la configuración del test.');
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Elimina una configuración de test.
   */
  const deleteTest = useCallback(async (id: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      await deleteTestDefinitionService.execute(id);
      setTests((prev) => prev.filter((t) => t.id !== id));
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al eliminar el test.');
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Reordena los checkpoints de una configuración de test.
   */
  const reorderCheckpoints = useCallback(async (testId: string, dto: ReorderCheckpointsDto): Promise<TestDefinition> => {
    setLoading(true);
    setError(null);
    try {
      const updated = await reorderCheckpointsService.execute(testId, dto);
      setTests((prev) => prev.map((t) => (t.id === testId ? updated : t)));
      return updated;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al reordenar los checkpoints.');
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Actualiza el estado (ACTIVE, DRAFT, ARCHIVED) de un test.
   */
  const updateTestStatus = useCallback(async (id: string, status: string): Promise<TestDefinition> => {
    setLoading(true);
    setError(null);
    try {
      const { updateTestStatusService } = await import('../../../application/service/UpdateTestStatusService');
      const updated = await updateTestStatusService.execute(id, status);
      setTests((prev) => prev.map((t) => (t.id === id ? updated : t)));
      return updated;
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al cambiar el estado del test.');
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    tests,
    availablePlcs,
    loading,
    error,
    loadTests,
    loadAvailablePlcs,
    getTestDetails,
    createTest,
    updateTest,
    deleteTest,
    reorderCheckpoints,
    updateTestStatus,
  };
}
