export function validateTestDefinition(data: { name: string; description: string }): string | null {
  if (!data.name || data.name.trim() === '') {
    return 'El nombre del test es obligatorio.';
  }
  if (data.name.length > 100) {
    return 'El nombre del test no puede exceder los 100 caracteres.';
  }
  return null;
}
