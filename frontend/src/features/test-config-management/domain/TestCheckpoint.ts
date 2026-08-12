import type { TestCheckpoint } from './types';

export function validateCheckpoint(chk: Partial<TestCheckpoint>, assignedPlcIds: string[]): string | null {
  if (!chk.prompt || chk.prompt.trim() === '') {
    return 'La pregunta/prompt no puede estar vacía.';
  }
  if (chk.prompt.length > 300) {
    return 'La pregunta/prompt no puede exceder los 300 caracteres.';
  }
  if (chk.isPlcRequired) {
    if (!chk.mappedPlcId || !chk.mappedPlcVariableId) {
      return 'Debe seleccionar el PLC y la variable requerida.';
    }
    if (!assignedPlcIds.includes(chk.mappedPlcId)) {
      return 'El PLC seleccionado no pertenece a los PLCs asignados al test.';
    }
  }
  return null;
}
