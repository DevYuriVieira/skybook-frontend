import type { BoardingPass } from '@/core/types/api';
import { formatCabinLabel, formatDateShort, formatTimeUtc } from '@/shared/utils/formatters';

export async function exportBoardingPassPdf(pass: BoardingPass): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: [100, 210] });

  doc.setFillColor(14, 16, 22);
  doc.rect(0, 0, 210, 100, 'F');

  doc.setFillColor(212, 180, 131);
  doc.rect(0, 0, 210, 14, 'F');

  doc.setTextColor(17, 19, 24);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('SKYBOOK  |  DIGITAL BOARDING PASS', 12, 9.5);
  doc.text(formatCabinLabel(pass.cabinClass).toUpperCase(), 198, 9.5, { align: 'right' });

  doc.setTextColor(247, 244, 239);
  doc.setFontSize(30);
  doc.text(`${pass.originCode}   ->   ${pass.destinationCode}`, 12, 34);

  doc.setTextColor(234, 210, 172);
  doc.setFontSize(26);
  doc.text(pass.seatNumber, 198, 34, { align: 'right' });

  doc.setTextColor(156, 163, 175);
  doc.setFontSize(8);
  doc.text('PASSENGER', 12, 48);
  doc.text('FLIGHT', 82, 48);
  doc.text('DEPARTURE (UTC)', 118, 48);
  doc.text('GATE', 165, 48);

  doc.setTextColor(247, 244, 239);
  doc.setFontSize(12);
  doc.text(pass.passengerName.toUpperCase(), 12, 56);
  doc.text(pass.flightNumber, 82, 56);
  doc.text(`${formatDateShort(pass.departureUtc)} ${formatTimeUtc(pass.departureUtc)}`, 118, 56);
  doc.text(pass.gate, 165, 56);

  doc.setTextColor(156, 163, 175);
  doc.setFontSize(8);
  doc.text('BOOKING REF (PNR)', 12, 72);
  doc.text('BOARDING GROUP', 60, 72);
  doc.text('DEMO QR PAYLOAD', 118, 72);

  doc.setTextColor(234, 210, 172);
  doc.setFontSize(11);
  doc.text(pass.bookingCode, 12, 80);
  doc.text(pass.boardingGroup, 60, 80);
  doc.setFontSize(7.5);
  doc.setTextColor(200, 200, 200);
  doc.text(pass.qrPayload, 118, 80);

  doc.save(`Skybook-Pass-${pass.bookingCode}-${pass.seatNumber}.pdf`);
}
