import React from 'react';
import { FiCpu, FiRefreshCw, FiCheckCircle, FiXCircle, FiGlobe } from 'react-icons/fi';

export interface PlcStatusItem {
  plcId: string;
  plcName: string;
  ipAddress?: string;
  port?: number;
  connected: boolean;
  testing: boolean;
}

interface PlcConnectionIndicatorProps {
  plcStatuses: PlcStatusItem[];
  onTestConnections: () => void;
  isTestingAll: boolean;
}

export const PlcConnectionIndicator: React.FC<PlcConnectionIndicatorProps> = ({
  plcStatuses,
  onTestConnections,
  isTestingAll,
}) => {
  const allConnected = plcStatuses.length > 0 && plcStatuses.every((s) => s.connected);

  return (
    <div className="bg-gray-800/80 border border-gray-700/80 rounded-xl p-4 space-y-3 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FiCpu className="w-5 h-5 text-indigo-400" />
          <h4 className="text-sm font-semibold text-white">Estado de Conexión con PLC</h4>
        </div>
        <button
          type="button"
          onClick={onTestConnections}
          disabled={isTestingAll || plcStatuses.length === 0}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-all disabled:opacity-50 cursor-pointer"
        >
          <FiRefreshCw className={`w-3.5 h-3.5 ${isTestingAll ? 'animate-spin' : ''}`} />
          {isTestingAll ? 'Probando...' : 'Probar conexión con PLC'}
        </button>
      </div>

      {plcStatuses.length === 0 ? (
        <p className="text-xs text-gray-400 italic">
          El test seleccionado no requiere PLCs o no hay PLCs asignados.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {plcStatuses.map((plc) => (
            <div
              key={plc.plcId}
              className="flex items-center justify-between p-3 rounded-lg bg-gray-900/60 border border-gray-700/50"
            >
              <div className="space-y-1">
                <span className="text-xs font-bold text-gray-100 block">{plc.plcName}</span>
                {plc.ipAddress && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-indigo-300 bg-gray-800 px-2 py-0.5 rounded border border-gray-700">
                    <FiGlobe className="w-3 h-3 text-indigo-400" />
                    {plc.ipAddress}:{plc.port || 502}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {/* Red/Green status light bulb (foco) */}
                <div className="relative flex items-center justify-center">
                  <span
                    className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                      plc.connected
                        ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]'
                        : 'bg-red-500 shadow-[0_0_10px_#ef4444]'
                    }`}
                  />
                  {plc.testing && (
                    <span className="absolute w-5 h-5 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
                  )}
                </div>
                <span
                  className={`text-xs font-semibold ${
                    plc.connected ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {plc.connected ? 'Conectado' : 'Sin conexión'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {plcStatuses.length > 0 && (
        <div className="flex items-center gap-2 pt-1 border-t border-gray-700/50 text-xs">
          {allConnected ? (
            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
              <FiCheckCircle className="w-4 h-4" /> Todos los PLCs responden correctamente. Listo para iniciar.
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
              <FiXCircle className="w-4 h-4" /> Debe verificar la conexión de todos los PLCs antes de iniciar el test.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
