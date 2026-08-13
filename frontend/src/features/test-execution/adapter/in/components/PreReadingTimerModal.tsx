import React, { useState, useEffect } from 'react';
import { FiClock, FiPlay, FiVolume2 } from 'react-icons/fi';
import { playCheckpointAlertTone } from '../../../domain/audio';

interface PreReadingTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTimerComplete: () => void;
}

export const PreReadingTimerModal: React.FC<PreReadingTimerModalProps> = ({
  isOpen,
  onClose,
  onTimerComplete,
}) => {
  const [delaySeconds, setDelaySeconds] = useState<number>(5);
  const [isCountingDown, setIsCountingDown] = useState<boolean>(false);
  const [remaining, setRemaining] = useState<number>(5);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (isCountingDown && remaining > 0) {
      timer = setTimeout(() => {
        setRemaining((r) => r - 1);
      }, 1000);
    } else if (isCountingDown && remaining === 0) {
      setIsCountingDown(false);
      playCheckpointAlertTone();
      onTimerComplete();
    }
    return () => clearTimeout(timer);
  }, [isCountingDown, remaining, onTimerComplete]);

  if (!isOpen) return null;

  const handleStartCountdown = () => {
    setRemaining(delaySeconds);
    setIsCountingDown(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5">
        <div className="flex items-center gap-3 text-indigo-400">
          <FiClock className="w-6 h-6" />
          <h3 className="text-lg font-bold text-white">Temporizador Previas Lectura PLC</h3>
        </div>

        {!isCountingDown ? (
          <div className="space-y-4">
            <p className="text-xs text-gray-300">
              Establezca los segundos de retraso requeridos para la estabilización física del equipo antes de consultar la variable en el PLC.
            </p>
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">
                Tiempo de Espera (segundos)
              </label>
              <input
                type="number"
                min={1}
                max={120}
                value={delaySeconds}
                onChange={(e) => setDelaySeconds(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-medium text-gray-400 hover:bg-gray-700 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleStartCountdown}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg transition-all"
              >
                <FiPlay className="w-4 h-4" /> Iniciar Conteo
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-4 py-6">
            <div className="relative flex items-center justify-center w-28 h-28 rounded-full border-4 border-indigo-500 bg-indigo-950/40 shadow-[0_0_20px_#6366f1]">
              <span className="text-4xl font-extrabold text-white font-mono">{remaining}</span>
              <span className="absolute -bottom-2 text-[10px] font-semibold tracking-widest text-indigo-300 uppercase">
                Segundos
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-indigo-300 font-medium">
              <FiVolume2 className="w-4 h-4 animate-bounce" /> Un tono sonoro avisará al finalizar el conteo.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
