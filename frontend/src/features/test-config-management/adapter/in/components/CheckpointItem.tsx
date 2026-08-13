import React, { useState, useEffect } from 'react';
import type { TestCheckpoint } from '../../../domain/types';
import type { Plc } from '../../../../plc-management/domain/types';
import type { StandardType } from '../../../domain/EvaluationStandard';
import { CheckpointStandardForm } from './CheckpointStandardForm';
import { FiArrowUp, FiArrowDown, FiTrash2, FiCpu, FiCheckCircle, FiEdit2, FiCheck, FiX } from 'react-icons/fi';

interface CheckpointItemProps {
  checkpoint: TestCheckpoint;
  index: number;
  total: number;
  assignedPlcs: Plc[];
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  onDelete: (index: number) => void;
  onUpdate?: (index: number, updated: TestCheckpoint) => void;
  disabled?: boolean;
}

export const CheckpointItem: React.FC<CheckpointItemProps> = ({
  checkpoint,
  index,
  total,
  assignedPlcs,
  onMoveUp,
  onMoveDown,
  onDelete,
  onUpdate,
  disabled = false
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editPrompt, setEditPrompt] = useState(checkpoint.prompt);
  const [editIsPlcRequired, setEditIsPlcRequired] = useState(checkpoint.isPlcRequired);
  const [editMappedPlcId, setEditMappedPlcId] = useState(checkpoint.mappedPlcId || '');
  const [editMappedPlcVarId, setEditMappedPlcVarId] = useState(checkpoint.mappedPlcVariableId || '');
  const [editStandardType, setEditStandardType] = useState<StandardType>(checkpoint.standardType || 'STATE');
  const [editTargetValue1, setEditTargetValue1] = useState(checkpoint.targetValue1 || '');
  const [editTargetValue2, setEditTargetValue2] = useState(checkpoint.targetValue2 || '');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setEditPrompt(checkpoint.prompt);
    setEditIsPlcRequired(checkpoint.isPlcRequired);
    setEditMappedPlcId(checkpoint.mappedPlcId || '');
    setEditMappedPlcVarId(checkpoint.mappedPlcVariableId || '');
    setEditStandardType(checkpoint.standardType || 'STATE');
    setEditTargetValue1(checkpoint.targetValue1 || '');
    setEditTargetValue2(checkpoint.targetValue2 || '');
  }, [checkpoint]);


  const selectedPlc = assignedPlcs.find((p) => p.id === checkpoint.mappedPlcId);
  const selectedVariable = selectedPlc?.mappings.find((m) => m.id === checkpoint.mappedPlcVariableId);

  const selectedPlcForEdit = assignedPlcs.find((p) => p.id === editMappedPlcId);

  const handleStartEdit = () => {
    if (disabled) return;
    setEditPrompt(checkpoint.prompt);
    setEditIsPlcRequired(checkpoint.isPlcRequired);
    setEditMappedPlcId(checkpoint.mappedPlcId || '');
    setEditMappedPlcVarId(checkpoint.mappedPlcVariableId || '');
    setErrorMsg(null);
    setIsEditing(true);
  };

  const handleSaveInline = () => {
    setErrorMsg(null);
    if (!editPrompt.trim()) {
      setErrorMsg('La pregunta no puede estar vacía.');
      return;
    }
    if (editPrompt.length > 300) {
      setErrorMsg('La pregunta no puede superar los 300 caracteres.');
      return;
    }
    if (editIsPlcRequired) {
      if (!editMappedPlcId || !editMappedPlcVarId) {
        setErrorMsg('Debe seleccionar el PLC y la variable.');
        return;
      }
    }
    if (onUpdate) {
      onUpdate(index, {
        ...checkpoint,
        prompt: editPrompt.trim(),
        isPlcRequired: editIsPlcRequired,
        mappedPlcId: editIsPlcRequired ? editMappedPlcId : null,
        mappedPlcVariableId: editIsPlcRequired ? editMappedPlcVarId : null,
        standardType: editIsPlcRequired ? editStandardType : null,
        targetValue1: editIsPlcRequired ? editTargetValue1 : null,
        targetValue2: editIsPlcRequired ? editTargetValue2 : null,
      });
    }
    setIsEditing(false);
  };

  const renderStandardSummary = () => {
    if (!checkpoint.standardType) return null;
    switch (checkpoint.standardType) {
      case 'STATE':
        return checkpoint.targetValue1 === 'false' ? 'Estado: Falso (OFF)' : 'Estado: Verdadero (ON)';
      case 'EQUAL':
        return `Igual a ${checkpoint.targetValue1}`;
      case 'GREATER_THAN':
        return `> ${checkpoint.targetValue1}`;
      case 'LESS_THAN':
        return `< ${checkpoint.targetValue1}`;
      case 'GREATER_OR_EQUAL':
        return `>= ${checkpoint.targetValue1}`;
      case 'LESS_OR_EQUAL':
        return `<= ${checkpoint.targetValue1}`;
      case 'BETWEEN':
        return `Rango [${checkpoint.targetValue1} - ${checkpoint.targetValue2}]`;
      default:
        return checkpoint.standardType;
    }
  };

  if (isEditing) {
    return (
      <div className="p-4 bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
            Editando Checkpoint #{checkpoint.sequenceOrder}
          </span>
        </div>

        {errorMsg && (
          <div className="p-2 text-xs text-red-600 bg-red-50 dark:bg-red-900/30 rounded-lg">
            {errorMsg}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
            Pregunta / Instrucción *
          </label>
          <input
            type="text"
            maxLength={300}
            value={editPrompt}
            onChange={(e) => setEditPrompt(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id={`chk-edit-plc-${index}`}
            checked={editIsPlcRequired}
            onChange={(e) => {
              setEditIsPlcRequired(e.target.checked);
              if (!e.target.checked) {
                setEditMappedPlcId('');
                setEditMappedPlcVarId('');
              }
            }}
            className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
          />
          <label htmlFor={`chk-edit-plc-${index}`} className="text-xs text-gray-700 dark:text-gray-300 cursor-pointer">
            ¿Requiere consultar PLC?
          </label>
        </div>

        {editIsPlcRequired && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 dark:text-gray-400 mb-1">
                  PLC
                </label>
                <select
                  value={editMappedPlcId}
                  onChange={(e) => {
                    setEditMappedPlcId(e.target.value);
                    setEditMappedPlcVarId('');
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs outline-none"
                >
                  <option value="">-- Seleccionar PLC --</option>
                  {assignedPlcs.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 dark:text-gray-400 mb-1">
                  Variable
                </label>
                <select
                  disabled={!editMappedPlcId}
                  value={editMappedPlcVarId}
                  onChange={(e) => setEditMappedPlcVarId(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs outline-none disabled:opacity-50"
                >
                  <option value="">-- Seleccionar Variable --</option>
                  {selectedPlcForEdit?.mappings.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} (#{m.registerNumber})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <CheckpointStandardForm
              standardType={editStandardType}
              targetValue1={editTargetValue1}
              targetValue2={editTargetValue2}
              onChange={(updates) => {
                if (updates.standardType !== undefined) setEditStandardType(updates.standardType);
                if (updates.targetValue1 !== undefined) setEditTargetValue1(updates.targetValue1);
                if (updates.targetValue2 !== undefined) setEditTargetValue2(updates.targetValue2);
              }}
            />
          </>
        )}

        <div className="flex justify-end items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            <FiX className="w-3.5 h-3.5" /> Cancelar
          </button>
          <button
            type="button"
            onClick={handleSaveInline}
            className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            <FiCheck className="w-3.5 h-3.5" /> Guardar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between p-4 bg-white/70 dark:bg-gray-800/70 border border-gray-200/80 dark:border-gray-700/80 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-bold text-sm">
          #{checkpoint.sequenceOrder}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
            {checkpoint.prompt}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            {checkpoint.isPlcRequired ? (
              <>
                <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full font-medium bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300">
                  <FiCpu className="w-3 h-3" />
                  PLC: {selectedPlc?.name || 'Asignado'} ({selectedVariable?.name || 'Var. consultada'})
                </span>
                {checkpoint.standardType && (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full font-medium bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300">
                    Estándar: {renderStandardSummary()}
                  </span>
                )}
              </>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full font-medium bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300">
                <FiCheckCircle className="w-3 h-3" />
                Verificación Manual (Sin PLC)
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 ml-4">

        <button
          type="button"
          disabled={disabled || index === 0}
          onClick={() => onMoveUp(index)}
          className="p-1.5 rounded-lg text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          title="Mover arriba"
        >
          <FiArrowUp className="w-4 h-4" />
        </button>
        <button
          type="button"
          disabled={disabled || index === total - 1}
          onClick={() => onMoveDown(index)}
          className="p-1.5 rounded-lg text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          title="Mover abajo"
        >
          <FiArrowDown className="w-4 h-4" />
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={handleStartEdit}
          className="p-1.5 rounded-lg text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors ml-1"
          title="Editar checkpoint"
        >
          <FiEdit2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onDelete(index)}
          className="p-1.5 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          title="Eliminar checkpoint"
        >
          <FiTrash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
