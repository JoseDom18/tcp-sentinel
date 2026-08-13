import React, { useState, useEffect } from 'react';
import type { TestDefinition, TestCheckpoint, CreateTestDefinitionDto, UpdateTestDefinitionDto } from '../../../domain/types';
import type { Plc } from '../../../../plc-management/domain/types';
import { BaseModal } from '../../../../common/adapter/in/ui/BaseModal';
import { CheckpointList } from './CheckpointList';
import { FiPlus, FiAlertCircle, FiCheck, FiEdit2 } from 'react-icons/fi';

import { getErrorMessage } from '../../../../../shared/api';
import type { StandardType } from '../../../domain/EvaluationStandard';
import { CheckpointStandardForm } from './CheckpointStandardForm';


interface TestConfigFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (dto: CreateTestDefinitionDto | UpdateTestDefinitionDto) => Promise<void>;
  initialData?: TestDefinition | null;
  availablePlcs: Plc[];
}

export const TestConfigFormModal: React.FC<TestConfigFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  availablePlcs
}) => {
  const isEditMode = Boolean(initialData);
  const [isEditingUnlocked, setIsEditingUnlocked] = useState(false);
  const isFormDisabled = isEditMode && !isEditingUnlocked;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [assignedPlcIds, setAssignedPlcIds] = useState<string[]>([]);
  const [checkpoints, setCheckpoints] = useState<TestCheckpoint[]>([]);

  // Checkpoint creation draft state
  const [chkPrompt, setChkPrompt] = useState('');
  const [chkIsPlcRequired, setChkIsPlcRequired] = useState(false);
  const [chkMappedPlcId, setChkMappedPlcId] = useState('');
  const [chkMappedPlcVarId, setChkMappedPlcVarId] = useState('');
  const [chkStandardType, setChkStandardType] = useState<StandardType>('STATE');
  const [chkTargetValue1, setChkTargetValue1] = useState('true');
  const [chkTargetValue2, setChkTargetValue2] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setDescription(initialData.description || '');
      setAssignedPlcIds(initialData.assignedPlcIds || []);
      setCheckpoints(initialData.checkpoints || []);
    } else {
      setName('');
      setDescription('');
      setAssignedPlcIds([]);
      setCheckpoints([]);
    }
    setChkPrompt('');
    setChkIsPlcRequired(false);
    setChkMappedPlcId('');
    setChkMappedPlcVarId('');
    setChkStandardType('STATE');
    setChkTargetValue1('true');
    setChkTargetValue2('');
    setErrorMsg(null);
    setIsEditingUnlocked(false);
  }, [initialData, isOpen]);


  const handleTogglePlc = (plcId: string) => {
    if (isFormDisabled) return;
    setAssignedPlcIds((prev) => {
      const exists = prev.includes(plcId);
      const updated = exists ? prev.filter((id) => id !== plcId) : [...prev, plcId];

      // If a PLC was removed, clear mapping from checkpoints referencing that PLC
      if (exists) {
        setCheckpoints((curCheckpoints) =>
          curCheckpoints.map((chk) => {
            if (chk.mappedPlcId === plcId) {
              return { ...chk, mappedPlcId: null, mappedPlcVariableId: null, isPlcRequired: false };
            }
            return chk;
          })
        );
      }
      return updated;
    });
  };

  const handleAddCheckpoint = () => {
    if (isFormDisabled) return;
    setErrorMsg(null);
    if (!chkPrompt.trim()) {
      setErrorMsg('El texto de la pregunta / checkpoint es obligatorio.');
      return;
    }
    if (chkPrompt.length > 300) {
      setErrorMsg('El prompt del checkpoint no puede superar los 300 caracteres.');
      return;
    }
    if (chkIsPlcRequired) {
      if (!chkMappedPlcId || !chkMappedPlcVarId) {
        setErrorMsg('Debe seleccionar el PLC y la variable consultada si requiere PLC.');
        return;
      }
      if (!assignedPlcIds.includes(chkMappedPlcId)) {
        setErrorMsg('El PLC seleccionado debe estar asignado en la lista de PLCs del test.');
        return;
      }
      if (chkStandardType === 'STATE') {
        if (!chkTargetValue1) {
          setErrorMsg('Seleccione el estado esperado (Verdadero o Falso).');
          return;
        }
      } else if (chkStandardType === 'BETWEEN') {
        if (!chkTargetValue1 || !chkTargetValue2) {
          setErrorMsg('Debe especificar tanto el valor mínimo como el máximo para la evaluación en rango.');
          return;
        }
        if (Number(chkTargetValue1) > Number(chkTargetValue2)) {
          setErrorMsg('El valor mínimo no puede ser mayor que el valor máximo.');
          return;
        }
      } else {
        if (!chkTargetValue1) {
          setErrorMsg('Debe ingresar el valor de referencia para la evaluación.');
          return;
        }
      }
    }

    const newCheckpoint: TestCheckpoint = {
      prompt: chkPrompt.trim(),
      sequenceOrder: checkpoints.length + 1,
      isPlcRequired: chkIsPlcRequired,
      mappedPlcId: chkIsPlcRequired ? chkMappedPlcId : null,
      mappedPlcVariableId: chkIsPlcRequired ? chkMappedPlcVarId : null,
      standardType: chkIsPlcRequired ? chkStandardType : null,
      targetValue1: chkIsPlcRequired ? (chkTargetValue1 || (chkStandardType === 'STATE' ? 'true' : null)) : null,
      targetValue2: chkIsPlcRequired ? (chkTargetValue2 || null) : null,
    };

    setCheckpoints([...checkpoints, newCheckpoint]);
    setChkPrompt('');
    setChkIsPlcRequired(false);
    setChkMappedPlcId('');
    setChkMappedPlcVarId('');
    setChkStandardType('STATE');
    setChkTargetValue1('true');
    setChkTargetValue2('');
  };


  const handleUpdateCheckpoint = (index: number, updated: TestCheckpoint) => {
    if (isFormDisabled) return;
    const updatedList = [...checkpoints];
    updatedList[index] = updated;
    setCheckpoints(updatedList);
  };

  const handleMoveUp = (index: number) => {
    if (isFormDisabled || index === 0) return;
    const updated = [...checkpoints];
    const temp = updated[index - 1];
    updated[index - 1] = updated[index];
    updated[index] = temp;
    const reindexed = updated.map((c, i) => ({ ...c, sequenceOrder: i + 1 }));
    setCheckpoints(reindexed);
  };

  const handleMoveDown = (index: number) => {
    if (isFormDisabled || index === checkpoints.length - 1) return;
    const updated = [...checkpoints];
    const temp = updated[index + 1];
    updated[index + 1] = updated[index];
    updated[index] = temp;
    const reindexed = updated.map((c, i) => ({ ...c, sequenceOrder: i + 1 }));
    setCheckpoints(reindexed);
  };

  const handleDeleteCheckpoint = (index: number) => {
    if (isFormDisabled) return;
    const updated = checkpoints.filter((_, i) => i !== index);
    const reindexed = updated.map((c, i) => ({ ...c, sequenceOrder: i + 1 }));
    setCheckpoints(reindexed);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditMode && !isEditingUnlocked) {
      return;
    }
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg('El nombre del test es obligatorio.');
      return;
    }
    if (checkpoints.length === 0) {
      setErrorMsg('Debe ingresar al menos 1 checkpoint para crear la prueba.');
      return;
    }

    setIsSubmitting(true);
    try {
      const dto: CreateTestDefinitionDto | UpdateTestDefinitionDto = {
        name: name.trim(),
        description: description.trim(),
        assignedPlcIds,
        checkpoints: checkpoints.map((c, idx) => ({
          ...(c.id ? { id: c.id } : {}),
          prompt: c.prompt,
          sequenceOrder: idx + 1,
          isPlcRequired: c.isPlcRequired,
          mappedPlcId: c.isPlcRequired ? c.mappedPlcId : null,
          mappedPlcVariableId: c.isPlcRequired ? c.mappedPlcVariableId : null,
          standardType: c.isPlcRequired ? (c.standardType || 'STATE') : null,
          targetValue1: c.isPlcRequired ? (c.targetValue1 || 'true') : null,
          targetValue2: c.isPlcRequired ? (c.targetValue2 || null) : null,
        }))
      };


      await onSave(dto);
      onClose();
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al guardar la configuración del test.');
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };


  const selectedPlcForDraft = availablePlcs.find((p) => p.id === chkMappedPlcId);
  const assignedPlcObjects = availablePlcs.filter((p) => p.id && assignedPlcIds.includes(p.id));

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? `Editar Test: ${initialData.name}` : 'Crear nuevo test'}
      maxWidthClass="max-w-4xl"
    >
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {errorMsg && (
          <div className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 rounded-xl text-sm">
            <FiAlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Section 1: Test Metadata */}
        <div className="space-y-4">
          <h3 className="text-md font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-700 pb-2">
            1. Información General del Test
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Nombre del Test *
              </label>
              <input
                type="text"
                required
                maxLength={100}
                disabled={isFormDisabled}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Test Anticolisión"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Descripción
              </label>
              <input
                type="text"
                maxLength={500}
                disabled={isFormDisabled}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descripción de la prueba..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Asignar PLCs Requeridos para este Test
            </label>
            <div className="flex flex-wrap gap-2">
              {availablePlcs.length === 0 ? (
                <p className="text-xs text-gray-500 dark:text-gray-400">No hay PLCs registrados en el sistema.</p>
              ) : (
                availablePlcs.map((plc) => {
                  const isSelected = plc.id ? assignedPlcIds.includes(plc.id) : false;
                  return (
                    <button
                      type="button"
                      key={plc.id}
                      disabled={isFormDisabled}
                      onClick={() => plc.id && handleTogglePlc(plc.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all disabled:opacity-60 disabled:cursor-not-allowed ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-indigo-300'
                      }`}
                    >
                      {isSelected && <FiCheck className="w-3.5 h-3.5" />}
                      {plc.name} ({plc.ipAddress})
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Section 2: Add Checkpoints */}
        <div className="space-y-4">
          <h3 className="text-md font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-700 pb-2">
            2. Configurar Checkpoints / Preguntas del Test
          </h3>

          <div className="p-4 bg-gray-50/80 dark:bg-gray-800/50 rounded-2xl border border-gray-200/60 dark:border-gray-700/60 space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                Pregunta o Instrucción del Checkpoint *
              </label>
              <input
                type="text"
                maxLength={300}
                disabled={isFormDisabled}
                value={chkPrompt}
                onChange={(e) => setChkPrompt(e.target.value)}
                placeholder="Ej. ¿Se encuentra la zona libre de obstáculos visuales?"
                className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="chkIsPlcRequired"
                disabled={isFormDisabled}
                checked={chkIsPlcRequired}
                onChange={(e) => {
                  setChkIsPlcRequired(e.target.checked);
                  if (!e.target.checked) {
                    setChkMappedPlcId('');
                    setChkMappedPlcVarId('');
                  }
                }}
                className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed"
              />
              <label htmlFor="chkIsPlcRequired" className="text-xs font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                ¿Requiere consultar variable de un PLC asignado?
              </label>
            </div>

            {chkIsPlcRequired && (
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Seleccionar PLC (Filtrado por PLCs Asignados)
                    </label>
                    <select
                      disabled={isFormDisabled}
                      value={chkMappedPlcId}
                      onChange={(e) => {
                        setChkMappedPlcId(e.target.value);
                        setChkMappedPlcVarId('');
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-xs focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <option value="">-- Seleccionar PLC --</option>
                      {assignedPlcObjects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Seleccionar Variable del PLC
                    </label>
                    <select
                      disabled={isFormDisabled || !chkMappedPlcId}
                      value={chkMappedPlcVarId}
                      onChange={(e) => setChkMappedPlcVarId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-xs focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <option value="">-- Seleccionar Variable --</option>
                      {selectedPlcForDraft?.mappings.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} (Reg: #{m.registerNumber}, {m.dataType})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <CheckpointStandardForm
                  standardType={chkStandardType}
                  targetValue1={chkTargetValue1}
                  targetValue2={chkTargetValue2}
                  onChange={(updates) => {
                    if (updates.standardType !== undefined) setChkStandardType(updates.standardType);
                    if (updates.targetValue1 !== undefined) setChkTargetValue1(updates.targetValue1);
                    if (updates.targetValue2 !== undefined) setChkTargetValue2(updates.targetValue2);
                  }}
                />
              </div>
            )}


            <div className="flex justify-end">
              <button
                type="button"
                disabled={isFormDisabled}
                onClick={handleAddCheckpoint}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 font-medium text-xs rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiPlus className="w-4 h-4" />
                Agregar Checkpoint
              </button>
            </div>
          </div>

          <CheckpointList
            checkpoints={checkpoints}
            assignedPlcs={availablePlcs}
            onMoveUp={handleMoveUp}
            onMoveDown={handleMoveDown}
            onDelete={handleDeleteCheckpoint}
            onUpdate={handleUpdateCheckpoint}
            disabled={isFormDisabled}
          />
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
          >
            Cancelar
          </button>

          {isEditMode && !isEditingUnlocked ? (
            <button
              key="btn-unlock"
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsEditingUnlocked(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-medium text-sm shadow-md shadow-amber-500/20 flex items-center gap-2 transition-all cursor-pointer"
            >
              <FiEdit2 className="w-4 h-4" />
              <span>Editar</span>
            </button>
          ) : (
            <button
              key="btn-submit"
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-medium text-sm shadow-md shadow-indigo-500/20 disabled:opacity-50 transition-all cursor-pointer"
            >
              {isSubmitting ? 'Guardando...' : (isEditMode ? 'Guardar Cambios' : 'Crear Test')}
            </button>
          )}
        </div>
      </form>
    </BaseModal>
  );
};
