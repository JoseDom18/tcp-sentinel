import React, { useState, useEffect } from 'react';
import { BaseModal } from '../../../../common/adapter/in/ui/BaseModal';
import { plcService } from '../../../application/service/PlcService';
import { updatePlcService } from '../../../application/service/UpdatePlcService';
import { getPlcService } from '../../../application/service/GetPlcService';
import type { Plc, RegisterMapping, DataType } from '../../../domain/types';
import { FiEdit2 } from 'react-icons/fi';

interface PlcFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  plc?: Plc;
}

interface MappingRowState {
  id?: string;
  registerNumber: number;
  dataType: DataType;
  name: string;
  description: string;
  isExpanded: boolean; // For BOOLEAN type expansion
  bits: {
    [bitNumber: number]: { id?: string; name: string; description: string };
  };
}

interface ReservedInfo {
  reservedByRegister: number;
  reservedByType: DataType;
}

const computeReservedRegisters = (rows: MappingRowState[], totalRegisters: number): { [reg: number]: ReservedInfo } => {
  const reservedMap: { [reg: number]: ReservedInfo } = {};
  const sorted = [...rows].sort((a, b) => a.registerNumber - b.registerNumber);

  for (let i = 0; i < sorted.length; i++) {
    const row = sorted[i];
    const regNum = row.registerNumber;
    if (regNum >= totalRegisters) continue;

    if (reservedMap[regNum]) continue;

    if (row.dataType === 'INT32' || row.dataType === 'FLOAT32') {
      const nextReg = regNum + 1;
      if (nextReg < totalRegisters) {
        reservedMap[nextReg] = {
          reservedByRegister: regNum,
          reservedByType: row.dataType
        };
      }
    }
  }

  return reservedMap;
};

const buildMappingRowsFromPlc = (totalRegisters: number, mappings: RegisterMapping[] = []): MappingRowState[] => {
  const rows: MappingRowState[] = [];
  const safeMappings = mappings || [];

  for (let i = 0; i < totalRegisters; i++) {
    const regMappings = safeMappings.filter(m => Number(m.registerNumber) === i);
    const booleanMapping = regMappings.find(m => m.dataType === 'BOOLEAN');
    const hasBitNumber = regMappings.some(m => m.bitNumber !== undefined && m.bitNumber !== null);

    if (booleanMapping || hasBitNumber) {
      const bits: { [bitNumber: number]: { id?: string; name: string; description: string } } = {};
      regMappings.forEach(m => {
        if (m.bitNumber !== undefined && m.bitNumber !== null) {
          const bitIdx = Number(m.bitNumber);
          if (!isNaN(bitIdx) && bitIdx >= 0 && bitIdx < 16) {
            bits[bitIdx] = {
              id: m.id,
              name: m.name || '',
              description: m.description || ''
            };
          }
        }
      });
      rows.push({
        id: booleanMapping?.id,
        registerNumber: i,
        dataType: 'BOOLEAN',
        name: '',
        description: '',
        isExpanded: Object.keys(bits).length > 0,
        bits
      });
    } else if (regMappings.length > 0) {
      const first = regMappings[0];
      rows.push({
        id: first.id,
        registerNumber: i,
        dataType: first.dataType,
        name: first.name || '',
        description: first.description || '',
        isExpanded: false,
        bits: {}
      });
    } else {
      rows.push({
        registerNumber: i,
        dataType: 'INT16',
        name: '',
        description: '',
        isExpanded: false,
        bits: {}
      });
    }
  }
  return rows;
};

export const PlcFormModal: React.FC<PlcFormModalProps> = ({ isOpen, onClose, onSuccess, plc }) => {
  const [name, setName] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [port, setPort] = useState<number>(502);
  const [totalExpectedRegisters, setTotalExpectedRegisters] = useState<number>(1);

  const [mappingRows, setMappingRows] = useState<MappingRowState[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isEditingUnlocked, setIsEditingUnlocked] = useState(false);

  const isEditMode = !!plc;
  const isFormDisabled = (isEditMode && !isEditingUnlocked) || isSubmitting;

  useEffect(() => {
    let isMounted = true;
    if (isOpen) {
      setIsEditingUnlocked(false);
      if (plc) {
        setName(plc.name);
        setIpAddress(plc.ipAddress);
        setPort(plc.port);
        setTotalExpectedRegisters(plc.totalExpectedRegisters);
        setMappingRows(buildMappingRowsFromPlc(plc.totalExpectedRegisters, plc.mappings));

        if (plc.id) {
          getPlcService.getPlc(plc.id).then(freshPlc => {
            if (isMounted && freshPlc) {
              setName(freshPlc.name);
              setIpAddress(freshPlc.ipAddress);
              setPort(freshPlc.port);
              setTotalExpectedRegisters(freshPlc.totalExpectedRegisters);
              setMappingRows(buildMappingRowsFromPlc(freshPlc.totalExpectedRegisters, freshPlc.mappings));
            }
          }).catch(() => {
            // Ignore error if fallback from props worked
          });
        }
      } else {
        setName('');
        setIpAddress('');
        setPort(502);
        setTotalExpectedRegisters(1);
        setMappingRows(buildMappingRowsFromPlc(1, []));
      }
      setError(null);
      setSuccess(false);
    }
    return () => {
      isMounted = false;
    };
  }, [isOpen, plc]);

  const handleTotalRegistersChange = (newTotal: number) => {
    setTotalExpectedRegisters(newTotal);
    if (isNaN(newTotal) || newTotal < 1) return;

    setMappingRows(prevRows => {
      const newRows = [...prevRows];
      for (let i = 0; i < newTotal; i++) {
        if (!newRows.some(r => r.registerNumber === i)) {
          newRows.push({
            registerNumber: i,
            dataType: 'INT16',
            name: '',
            description: '',
            isExpanded: false,
            bits: {}
          });
        }
      }
      newRows.forEach(r => {
        if (r.registerNumber === newTotal - 1 && (r.dataType === 'INT32' || r.dataType === 'FLOAT32')) {
          r.dataType = 'INT16';
        }
      });
      newRows.sort((a, b) => a.registerNumber - b.registerNumber);
      return newRows;
    });
  };

  if (!isOpen) return null;

  const handleRowChange = (index: number, field: keyof MappingRowState, value: any) => {
    const newRows = [...mappingRows];
    const currentRow = newRows[index];

    if (field === 'dataType') {
      const isLastRegister = currentRow.registerNumber === totalExpectedRegisters - 1;
      if ((value === 'INT32' || value === 'FLOAT32') && isLastRegister) {
        setError(`El registro #${currentRow.registerNumber} es el último disponible y no admite tipos de 32 bits (requiere 2 registros).`);
        return;
      }
    }

    newRows[index] = { ...currentRow, [field]: value };
    if (field === 'dataType' && value === 'BOOLEAN') {
      newRows[index].isExpanded = true;
    } else if (field === 'dataType') {
      newRows[index].isExpanded = false;
    }
    setMappingRows(newRows);
  };

  const handleBitChange = (rowIndex: number, bitNumber: number, field: 'name' | 'description', value: string) => {
    const newRows = [...mappingRows];
    const bits = { ...newRows[rowIndex].bits };
    if (!bits[bitNumber]) {
      bits[bitNumber] = { name: '', description: '' };
    }
    bits[bitNumber] = { ...bits[bitNumber], [field]: value };
    newRows[rowIndex].bits = bits;
    setMappingRows(newRows);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditMode && !isEditingUnlocked) {
      return;
    }
    setIsSubmitting(true);
    setError(null);

    try {
      const finalMappings: RegisterMapping[] = [];
      const visibleMappingRows = mappingRows.filter(row => row.registerNumber < totalExpectedRegisters);
      const reservedMap = computeReservedRegisters(visibleMappingRows, totalExpectedRegisters);

      for (const row of visibleMappingRows) {
        if (reservedMap[row.registerNumber]) {
          continue;
        }

        if ((row.dataType === 'INT32' || row.dataType === 'FLOAT32') && row.registerNumber === totalExpectedRegisters - 1) {
          throw new Error(`El registro #${row.registerNumber} no admite un tipo de 32 bits por ser el último registro.`);
        }

        if (row.dataType === 'BOOLEAN') {
          for (let bit = 0; bit < 16; bit++) {
            const bitData = row.bits[bit];
            if (bitData && bitData.name.trim() !== '') {
              finalMappings.push({
                ...(bitData.id ? { id: bitData.id } : {}),
                name: bitData.name.trim(),
                registerNumber: row.registerNumber,
                dataType: row.dataType,
                bitNumber: bit,
                description: bitData.description ? bitData.description.trim() : undefined
              });
            }
          }
        } else {
          if (row.name.trim() !== '') {
            finalMappings.push({
              ...(row.id ? { id: row.id } : {}),
              name: row.name.trim(),
              registerNumber: row.registerNumber,
              dataType: row.dataType,
              description: row.description ? row.description.trim() : undefined
            });
          }
        }
      }

      const plcData: Plc = {
        ...(plc?.id ? { id: plc.id } : {}),
        name,
        ipAddress,
        port,
        totalExpectedRegisters,
        mappings: finalMappings
      };

      if (isEditMode && plc?.id) {
        await updatePlcService.updatePlc(plc.id, plcData);
      } else {
        await plcService.createPlc(plcData);
      }

      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        resetForm();
      }, 1500);
    } catch (err: any) {
      setError(err.message || `Error al ${isEditMode ? 'actualizar' : 'registrar'} el PLC.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setIpAddress('');
    setPort(502);
    setTotalExpectedRegisters(1);
    setMappingRows([]);
    setSuccess(false);
    setError(null);
    setIsEditingUnlocked(false);
  };

  const visibleMappingRows = mappingRows.filter(row => row.registerNumber < totalExpectedRegisters);
  const reservedMap = computeReservedRegisters(visibleMappingRows, totalExpectedRegisters);

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={() => { onClose(); resetForm(); }}
      title={isEditMode ? 'Editar PLC' : 'Nuevo PLC'}
      success={success}
      successMessage={isEditMode ? 'PLC actualizado exitosamente' : 'PLC registrado exitosamente'}
    >
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {error && (
          <div className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-900/30 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Nombre
            </label>
            <input
              type="text"
              required
              disabled={isFormDisabled}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all outline-none disabled:opacity-60 disabled:cursor-not-allowed"
              placeholder="Ej. PLC Principal"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Dirección IP
            </label>
            <input
              type="text"
              required
              disabled={isFormDisabled}
              value={ipAddress}
              onChange={(e) => setIpAddress(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all outline-none disabled:opacity-60 disabled:cursor-not-allowed"
              placeholder="192.168.1.10"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Puerto
            </label>
            <input
              type="number"
              required
              disabled={isFormDisabled}
              value={port}
              onChange={(e) => setPort(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all outline-none disabled:opacity-60 disabled:cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Total de Registros
            </label>
            <input
              type="number"
              required
              min={1}
              disabled={isFormDisabled}
              value={totalExpectedRegisters}
              onChange={(e) => handleTotalRegistersChange(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all outline-none disabled:opacity-60 disabled:cursor-not-allowed"
            />
          </div>
        </div>

        {isEditMode && plc && plc.creationDate && (
          <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 space-y-2">
            <div className="flex justify-between">
              <span>Fecha de Creación:</span>
              <span>{new Date(plc.creationDate).toLocaleString()}</span>
            </div>
            {plc.modifiedAt && (
              <div className="flex justify-between">
                <span>Última Modificación:</span>
                <span>{new Date(plc.modifiedAt).toLocaleString()}</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-4 max-h-96 overflow-y-auto">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Mapeo de Registros</h3>

          <div className="space-y-4">
            {visibleMappingRows.map((row, index) => {
              const reservedInfo = reservedMap[row.registerNumber];
              const isLastRegister = row.registerNumber === totalExpectedRegisters - 1;

              if (reservedInfo) {
                return (
                  <div key={index} className="border border-amber-200 dark:border-amber-900/50 rounded-lg p-4 bg-amber-50/50 dark:bg-amber-950/20 opacity-90 transition-all">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-amber-700 dark:text-amber-400 font-mono">
                          #{row.registerNumber}
                        </span>
                        <span className="text-amber-800 dark:text-amber-300 font-medium">
                          Reservado (Palabra secundaria de 32 bits)
                        </span>
                      </div>
                      <span className="text-xs text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/50 px-3 py-1 rounded-full font-medium border border-amber-200 dark:border-amber-800">
                        Ocupado por {reservedInfo.reservedByType} en Registro #{reservedInfo.reservedByRegister}
                      </span>
                    </div>
                  </div>
                );
              }

              return (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-1 text-center font-semibold text-gray-500 dark:text-gray-400">
                      #{row.registerNumber}
                    </div>
                    <div className="col-span-3">
                      <select
                        value={row.dataType}
                        disabled={isFormDisabled}
                        onChange={(e) => handleRowChange(index, 'dataType', e.target.value as DataType)}
                        className="w-full px-3 py-1.5 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white outline-none disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <option value="INT16">INT16</option>
                        <option value="INT32" disabled={isLastRegister}>
                          INT32 {isLastRegister ? '(No cabe)' : ''}
                        </option>
                        <option value="FLOAT32" disabled={isLastRegister}>
                          FLOAT32 {isLastRegister ? '(No cabe)' : ''}
                        </option>
                        <option value="BOOLEAN">BOOLEAN (16 bits)</option>
                      </select>
                    </div>

                    {row.dataType !== 'BOOLEAN' ? (
                      <>
                        <div className="col-span-4">
                          <input
                            type="text"
                            disabled={isFormDisabled}
                            value={row.name}
                            onChange={(e) => handleRowChange(index, 'name', e.target.value)}
                            placeholder="Nombre del registro"
                            className="w-full px-3 py-1.5 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-sm dark:text-white outline-none disabled:opacity-60 disabled:cursor-not-allowed"
                          />
                        </div>
                        <div className="col-span-4">
                          <input
                            type="text"
                            disabled={isFormDisabled}
                            value={row.description}
                            onChange={(e) => handleRowChange(index, 'description', e.target.value)}
                            placeholder="Descripción (opcional)"
                            className="w-full px-3 py-1.5 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-sm dark:text-white outline-none disabled:opacity-60 disabled:cursor-not-allowed"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="col-span-8 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleRowChange(index, 'isExpanded', !row.isExpanded)}
                          className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          {row.isExpanded ? 'Ocultar Bits' : 'Configurar Bits'}
                        </button>
                      </div>
                    )}
                  </div>

                  {row.dataType === 'BOOLEAN' && row.isExpanded && (
                    <div className="mt-4 pl-8 space-y-2 border-l-2 border-indigo-100 dark:border-indigo-900">
                      {Array.from({ length: 16 }).map((_, bitIndex) => (
                        <div key={bitIndex} className="grid grid-cols-12 gap-2 items-center text-sm">
                          <div className="col-span-2 text-right text-gray-500 dark:text-gray-400 pr-2">
                            Bit {bitIndex}
                          </div>
                          <div className="col-span-5">
                            <input
                              type="text"
                              disabled={isFormDisabled}
                              value={row.bits[bitIndex]?.name || ''}
                              onChange={(e) => handleBitChange(index, bitIndex, 'name', e.target.value)}
                              placeholder="Nombre alarma/estado"
                              className="w-full px-2 py-1 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded text-sm dark:text-white outline-none disabled:opacity-60 disabled:cursor-not-allowed"
                            />
                          </div>
                          <div className="col-span-5">
                            <input
                              type="text"
                              disabled={isFormDisabled}
                              value={row.bits[bitIndex]?.description || ''}
                              onChange={(e) => handleBitChange(index, bitIndex, 'description', e.target.value)}
                              placeholder="Descripción"
                              className="w-full px-2 py-1 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded text-sm dark:text-white outline-none disabled:opacity-60 disabled:cursor-not-allowed"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end pt-4 space-x-3">
          <button
            type="button"
            onClick={() => { onClose(); resetForm(); }}
            disabled={isSubmitting}
            className="px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer"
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
              className="px-5 py-2.5 text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors shadow-lg shadow-amber-500/30 flex items-center space-x-2 cursor-pointer"
            >
              <FiEdit2 size={16} />
              <span>Editar</span>
            </button>
          ) : (
            <button
              key="btn-submit"
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-lg transition-colors shadow-lg shadow-indigo-500/30 cursor-pointer"
            >
              {isSubmitting ? 'Guardando...' : (isEditMode ? 'Guardar Cambios' : 'Crear PLC')}
            </button>
          )}
        </div>
      </form>
    </BaseModal>
  );
};
