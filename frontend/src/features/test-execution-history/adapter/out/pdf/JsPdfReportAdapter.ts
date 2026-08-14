import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { GenerateTestExecutionPdfPort } from '../../../application/port/out/GenerateTestExecutionPdfPort';
import { type TestExecutionRecord, type RegisterMappingInfo, getRegisterDisplayAddress } from '../../../domain/TestExecutionRecord';

export class JsPdfReportAdapter implements GenerateTestExecutionPdfPort {
  async generateAndDownloadPdf(record: TestExecutionRecord, plcRegisterMap?: Record<string, RegisterMappingInfo>): Promise<void> {
    const doc = new jsPDF();

    // Header Title
    doc.setFillColor(30, 41, 59); // Slate-800
    doc.rect(0, 0, 210, 35, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('TCP SENTINEL II', 14, 18);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('Reporte de Auditoría de Ejecución de Prueba', 14, 26);

    const formattedDate = record.executionDate
      ? new Date(record.executionDate).toLocaleString('es-ES')
      : 'N/A';

    // Summary Card Box
    doc.setFillColor(248, 250, 252); // Slate-50
    doc.roundedRect(14, 42, 182, 45, 3, 3, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(14, 42, 182, 45, 3, 3, 'S');

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(`ID Ejecución: ${record.id}`, 20, 52);

    doc.setFont('helvetica', 'normal');
    doc.text(`Operador: ${record.operatorName || 'Desconocido'}`, 20, 60);
    doc.text(`Fecha: ${formattedDate}`, 20, 68);
    doc.text(`Duración: ${record.executionDurationSeconds ? `${record.executionDurationSeconds}s` : 'N/A'}`, 20, 76);

    // Status Badge text inside PDF
    const resultText = record.overallResult || record.status || 'N/A';
    doc.setFont('helvetica', 'bold');
    doc.text(`Resultado: ${resultText}`, 120, 52);
    doc.setFont('helvetica', 'normal');
    doc.text(`Total Checkpoints: ${record.totalCheckpoints}`, 120, 60);
    doc.text(`Pasados: ${record.passedCount}  |  Fallados: ${record.failedCount}  |  Omitidos: ${record.skippedCount}`, 120, 68);
    if (record.isArchived) {
      doc.setTextColor(225, 29, 72); // Rose-600
      doc.text(`Estado: ARCHIVADO (${record.archivedAt ? new Date(record.archivedAt).toLocaleDateString('es-ES') : 'Sí'})`, 120, 76);
      doc.setTextColor(15, 23, 42);
    }

    // Checkpoint Details Table
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Desglose de Checkpoints', 14, 98);

    const tableRows = (record.checkpointResults || []).map((cp, idx) => {
      const order = cp.sequenceOrder ?? cp.stepOrder ?? idx + 1;
      const prompt = cp.checkpointPrompt || cp.checkpointTitle || 'Checkpoint';
      const variable = cp.plcName || cp.variableName || (cp.isPlcRequired ? 'PLC' : 'Manual');
      const address = getRegisterDisplayAddress(cp.variableAddress || cp.plcRegisterAddress, plcRegisterMap);
      const expected = cp.targetValue1
        ? (cp.targetValue2 ? `${cp.targetValue1} - ${cp.targetValue2}` : cp.targetValue1)
        : (cp.expectedValue || 'N/A');
      const readVal = cp.measuredValue || cp.actualReadValue || cp.userComment || 'N/A';
      const status = (cp.resultStatus || cp.status || 'N/A') as string;

      return [order, prompt, variable, address, expected, readVal, status];
    });

    autoTable(doc, {
      startY: 104,
      head: [['#', 'Checkpoint', 'Variable / PLC', 'Dirección / Reg.', 'Esperado', 'Leído / Medido', 'Resultado']],
      body: tableRows,
      headStyles: {
        fillColor: [30, 41, 59],
        textColor: [255, 255, 255],
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [241, 245, 249]
      },
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 6) {
          const val = String(data.cell.raw);
          if (val === 'PASSED') {
            data.cell.styles.textColor = [22, 163, 74]; // Green-600
            data.cell.styles.fontStyle = 'bold';
          } else if (val === 'FAILED') {
            data.cell.styles.textColor = [220, 38, 38]; // Red-600
            data.cell.styles.fontStyle = 'bold';
          } else if (val === 'SKIPPED' || val === 'ABORTED') {
            data.cell.styles.textColor = [217, 119, 6]; // Amber-600
          }
        }
      }
    });

    // Save File
    const shortId = record.id ? record.id.substring(0, 8) : 'export';
    doc.save(`Reporte_Test_${shortId}.pdf`);
  }
}

export const jsPdfReportAdapter = new JsPdfReportAdapter();
