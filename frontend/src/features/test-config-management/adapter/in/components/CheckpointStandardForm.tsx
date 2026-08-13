import { type StandardType, STANDARD_TYPE_LABELS } from '../../../domain/EvaluationStandard';


interface CheckpointStandardFormProps {
  standardType?: StandardType;
  targetValue1?: string;
  targetValue2?: string;
  onChange: (updates: { standardType?: StandardType; targetValue1?: string; targetValue2?: string }) => void;
}

export const CheckpointStandardForm: React.FC<CheckpointStandardFormProps> = ({
  standardType = 'STATE',
  targetValue1 = '',
  targetValue2 = '',
  onChange,
}) => {
  return (
    <div className="bg-gray-800/60 p-4 rounded-lg border border-gray-700 space-y-3 mt-3">
      <h5 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
        Estándar de Evaluación de la Variable
      </h5>

      <div>
        <label className="block text-xs font-medium text-gray-300 mb-1">
          Tipo de Prueba / Regla de Evaluación
        </label>
        <select
          value={standardType}
          onChange={(e) => onChange({ standardType: e.target.value as StandardType })}
          className="w-full bg-gray-900 border border-gray-700 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {(Object.keys(STANDARD_TYPE_LABELS) as StandardType[]).map((key) => (
            <option key={key} value={key}>
              {STANDARD_TYPE_LABELS[key]}
            </option>
          ))}
        </select>

      </div>

      {standardType === 'STATE' && (
        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">
            Valor Buscado (Estado Esperado)
          </label>
          <select
            value={targetValue1 || 'true'}
            onChange={(e) => onChange({ targetValue1: e.target.value })}
            className="w-full bg-gray-900 border border-gray-700 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="true">Verdadero / Verdadero (ON)</option>
            <option value="false">Falso / Falso (OFF)</option>
          </select>
        </div>
      )}

      {standardType !== 'STATE' && standardType !== 'BETWEEN' && (
        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">
            Valor de Referencia / Umbral Numérico
          </label>
          <input
            type="number"
            step="any"
            value={targetValue1}
            onChange={(e) => onChange({ targetValue1: e.target.value })}
            placeholder="Ejemplo: 45.5"
            className="w-full bg-gray-900 border border-gray-700 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {standardType === 'BETWEEN' && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">
              Valor Mínimo
            </label>
            <input
              type="number"
              step="any"
              value={targetValue1}
              onChange={(e) => onChange({ targetValue1: e.target.value })}
              placeholder="Min"
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">
              Valor Máximo
            </label>
            <input
              type="number"
              step="any"
              value={targetValue2}
              onChange={(e) => onChange({ targetValue2: e.target.value })}
              placeholder="Max"
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}
    </div>
  );
};
