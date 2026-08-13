export type StandardType =
  | 'STATE'
  | 'GREATER_THAN'
  | 'LESS_THAN'
  | 'EQUAL'
  | 'GREATER_OR_EQUAL'
  | 'LESS_OR_EQUAL'
  | 'BETWEEN';

export interface EvaluationStandard {
  standardType: StandardType;
  targetValue1?: string;
  targetValue2?: string;
}

export const STANDARD_TYPE_LABELS: Record<StandardType, string> = {
  STATE: 'Estado / Booleano (Verdadero / Falso)',
  GREATER_THAN: 'Mayor que ( > )',
  LESS_THAN: 'Menor que ( < )',
  EQUAL: 'Igual a ( = )',
  GREATER_OR_EQUAL: 'Mayor o igual a ( >= )',
  LESS_OR_EQUAL: 'Menor o igual a ( <= )',
  BETWEEN: 'Rango entre ( Mínimo y Máximo )',
};
