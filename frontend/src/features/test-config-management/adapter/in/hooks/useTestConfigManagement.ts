import { useState, useCallback } from 'react';
import { getErrorMessage } from '../../../../../shared/api';
import { getTestDefinitionsService } from '../../../application/service/GetTestDefinitionsService';


import { getTestDefinitionByIdService } from '../../../application/service/GetTestDefinitionByIdService';
import { createTestDefinitionService } from '../../../application/service/CreateTestDefinitionService';
import { updateTestDefinitionService } from '../../../application/service/UpdateTestDefinitionService';
import { deleteTestDefinitionService } from '../../../application/service/DeleteTestDefinitionService';
import { reorderCheckpointsService } from '../../../application/service/ReorderCheckpointsService';
import type { TestDefinition, CreateTestDefinitionDto, UpdateTestDefinitionDto, ReorderCheckpointsDto } from '../../../domain/types';

export function useTestConfigManagement() {
  const [tests, setTests] = useState<TestDefinition[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    loading,
    error,
    loadTests,
    getTestDetails,
    createTest,
    updateTest,
    deleteTest,
    reorderCheckpoints,
    updateTestStatus,
  };
}

