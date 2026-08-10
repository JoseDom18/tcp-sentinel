import React, { useState, useEffect } from 'react';
import { BaseModal } from '../../../../common/adapter/in/ui/BaseModal';
import { plcService } from '../../../application/service/PlcService';
import type { Plc, RegisterMapping, DataType } from '../../../domain/types';

interface PlcFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface MappingRowState {
  registerNumber: number;
  dataType: DataType;
  name: string;
  description: string;
  isExpanded: boolean; // For BOOLEAN type expansion
  bits: {
    [bitNumber: number]: { name: string; description: string };
  };
}

export const PlcFormModal: React.FC<PlcFormModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [name, setName] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [port, setPort] = useState<number>(502);
  const [totalExpectedRegisters, setTotalExpectedRegisters] = useState<number>(1);
  
  const [mappingRows, setMappingRows] = useState<MappingRowState[]>([]);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Initialize or adjust mapping rows based on totalExpectedRegisters
      const newRows: MappingRowState[] = [];
      for (let i = 0; i < totalExpectedRegisters; i++) {
        const existingRow = mappingRows.find(r => r.registerNumber === i);
        if (existingRow) {
          newRows.push(existingRow);
        } else {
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
      setMappingRows(newRows);
    }
  }, [totalExpectedRegisters, isOpen]); // removed mappingRows from dependencies to avoid infinite loop

  if (!isOpen) return null;

  const handleRowChange = (index: number, field: keyof MappingRowState, value: any) => {
    const newRows = [...mappingRows];
    newRows[index] = { ...newRows[index], [field]: value };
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
    bits[bitNumber][field] = value;
    newRows[rowIndex].bits = bits;
    setMappingRows(newRows);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      const finalMappings: RegisterMapping[] = [];
      
      for (const row of mappingRows) {
        if (row.dataType === 'BOOLEAN') {
          // Add bits that have a name
          for (let bit = 0; bit < 16; bit++) {
            const bitData = row.bits[bit];
            if (bitData && bitData.name.trim() !== '') {
              finalMappings.push({
                name: bitData.name,
                registerNumber: row.registerNumber,
                dataType: row.dataType,
                bitNumber: bit,
                description: bitData.description
              });
            }
          }
        } else {
          if (row.name.trim() !== '') {
            finalMappings.push({
              name: row.name,
              registerNumber: row.registerNumber,
              dataType: row.dataType,
              description: row.description
            });
          }
        }
      }
      
      const plc: Plc = {
        name,
        ipAddress,
        port,
        totalExpectedRegisters,
        mappings: finalMappings
      };
      
      await plcService.createPlc(plc);
      
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        resetForm();
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Error al registrar el PLC.');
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
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={() => { onClose(); resetForm(); }}
      title="Nuevo PLC"
      success={success}
      successMessage="PLC registrado exitosamente"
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
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all outline-none"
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
              value={ipAddress}
              onChange={(e) => setIpAddress(e.target.value)}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all outline-none"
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
              value={port}
              onChange={(e) => setPort(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all outline-none"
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
              value={totalExpectedRegisters}
              onChange={(e) => setTotalExpectedRegisters(Number(e.target.value))}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:text-white transition-all outline-none"
            />
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-4 max-h-96 overflow-y-auto">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Mapeo de Registros</h3>
          
          <div className="space-y-4">
            {mappingRows.map((row, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-1 text-center font-semibold text-gray-500 dark:text-gray-400">
                    #{row.registerNumber}
                  </div>
                  <div className="col-span-3">
                    <select
                      value={row.dataType}
                      onChange={(e) => handleRowChange(index, 'dataType', e.target.value)}
                      className="w-full px-3 py-1.5 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 dark:text-white outline-none"
                    >
                      <option value="INT16">INT16</option>
                      <option value="INT32">INT32</option>
                      <option value="FLOAT32">FLOAT32</option>
                      <option value="BOOLEAN">BOOLEAN (16 bits)</option>
                    </select>
                  </div>
                  
                  {row.dataType !== 'BOOLEAN' ? (
                    <>
                      <div className="col-span-4">
                        <input
                          type="text"
                          value={row.name}
                          onChange={(e) => handleRowChange(index, 'name', e.target.value)}
                          placeholder="Nombre del registro"
                          className="w-full px-3 py-1.5 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-sm dark:text-white outline-none"
                        />
                      </div>
                      <div className="col-span-4">
                        <input
                          type="text"
                          value={row.description}
                          onChange={(e) => handleRowChange(index, 'description', e.target.value)}
                          placeholder="Descripción (opcional)"
                          className="w-full px-3 py-1.5 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-sm dark:text-white outline-none"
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
                            value={row.bits[bitIndex]?.name || ''}
                            onChange={(e) => handleBitChange(index, bitIndex, 'name', e.target.value)}
                            placeholder="Nombre alarma/estado"
                            className="w-full px-2 py-1 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded text-sm dark:text-white outline-none"
                          />
                        </div>
                        <div className="col-span-5">
                          <input
                            type="text"
                            value={row.bits[bitIndex]?.description || ''}
                            onChange={(e) => handleBitChange(index, bitIndex, 'description', e.target.value)}
                            placeholder="Descripción"
                            className="w-full px-2 py-1 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded text-sm dark:text-white outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={() => { onClose(); resetForm(); }}
            className="px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors mr-3"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-lg transition-colors shadow-lg shadow-indigo-500/30"
          >
            {isSubmitting ? 'Guardando...' : 'Crear PLC'}
          </button>
        </div>
      </form>
    </BaseModal>
  );
};
