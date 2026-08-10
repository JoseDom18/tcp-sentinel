import React from 'react';
import type { Plc } from '../../../domain/types';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { DataTable, type ColumnDef } from '../../../../common/adapter/in/ui/DataTable';

interface PlcTableProps {
  plcs: Plc[];
  onEdit: (plc: Plc) => void;
  onDelete: (id: string) => void;
}

export const PlcTable: React.FC<PlcTableProps> = ({
  plcs,
  onEdit,
  onDelete,
}) => {
  const columns: ColumnDef<Plc>[] = [
    {
      header: 'Nombre',
      accessorKey: 'name',
      cell: (row) => (
        <span className="font-medium text-gray-900 dark:text-white">{row.name}</span>
      ),
    },
    {
      header: 'Dirección IP',
      accessorKey: 'ipAddress',
    },
    {
      header: 'Puerto',
      accessorKey: 'port',
    },
    {
      header: 'Total Registros',
      accessorKey: 'totalExpectedRegisters',
      cell: (row) => (
        <span className="px-2 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded text-sm">
          {row.totalExpectedRegisters}
        </span>
      ),
    },
    {
      header: 'Mapeos Configurados',
      cell: (row) => (
        <span className="text-gray-500 dark:text-gray-400 text-sm">
          {row.mappings.length}
        </span>
      ),
    },
    {
      header: 'Acciones',
      cell: (row) => (
        <div className="flex space-x-2">
          <button 
            className="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
            title="Editar PLC"
            onClick={() => onEdit(row)}
          >
            <FiEdit2 size={18} />
          </button>
          <button 
            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
            title="Eliminar PLC"
            onClick={() => row.id && onDelete(row.id)}
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      data={plcs}
      columns={columns}
      keyExtractor={(p) => p.id || p.name}
    />
  );
};
