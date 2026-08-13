import type { StandardType } from '../../test-config-management/domain/EvaluationStandard';


export const evaluateStandard = (
  measuredValue: string | null | undefined,
  standardType?: StandardType | string | null,
  targetValue1?: string | null,
  targetValue2?: string | null
): boolean => {
  if (!measuredValue || !standardType) {
    return false;
  }
  const val = measuredValue.trim();

  try {
    switch (standardType) {
      case 'STATE':
        return val.toLowerCase() === (targetValue1 || 'true').toLowerCase();

      case 'GREATER_THAN':
        return parseFloat(val) > parseFloat(targetValue1 || '0');

      case 'LESS_THAN':
        return parseFloat(val) < parseFloat(targetValue1 || '0');

      case 'EQUAL':
        return parseFloat(val) === parseFloat(targetValue1 || '0');

      case 'GREATER_OR_EQUAL':
        return parseFloat(val) >= parseFloat(targetValue1 || '0');

      case 'LESS_OR_EQUAL':
        return parseFloat(val) <= parseFloat(targetValue1 || '0');

      case 'BETWEEN': {
        const num = parseFloat(val);
        const min = parseFloat(targetValue1 || '0');
        const max = parseFloat(targetValue2 || '0');
        return num >= min && num <= max;
      }

      default:
        return false;
    }
  } catch {
    return false;
  }
};
