import QRCode from 'qrcode';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { format } from 'date-fns';

interface ReceiptItem {
  [key: string]: string | number;
}

// Type declaration for jsPDF with autoTable
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => void;
    lastAutoTable: {
      finalY: number;
    };
  }
}

const formatDate = (date: Date): string => {
  return format(date, 'dd/MM/yyyy HH:mm:ss');
};

const createQRCode = async (data: string): Promise<string> => {
  try {
    return await QRCode.toDataURL(data);
  } catch (err) {
    console.error('QR Code generation failed:', err);
    return '';
  }
};

export const createReceipt = async (
  data: ReceiptItem,
  companyLabel: string = 'MY COMPANY NAME',
  filename?: string
): Promise<void> => {
  const currentDate = new Date();
  const formattedDateTime = formatDate(currentDate);
  const receiptNumber = Math.random().toString(36).substring(2, 10).toUpperCase();

  const verificationData = {
    receiptNumber,
    dateTime: formattedDateTime,
    companyLabel,
    data,
    hash: btoa(JSON.stringify(data)),
  };

  const qrCodeDataURL = await createQRCode(JSON.stringify(verificationData));
  
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  try {
    doc.addImage('/images/bingham.png', 'PNG', 75, 10, 60, 30);
  } catch (err) {
    console.error('Logo loading failed:', err);
  }

  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(companyLabel, 105, 50, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Receipt #${receiptNumber}`, 105, 60, { align: 'center' });
  doc.text(`Date: ${formattedDateTime}`, 105, 65, { align: 'center' });

  const tableData = Object.entries(data).map(([key, value]) => {
    const formattedKey = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
    return [formattedKey, value.toString()];
  });

  doc.autoTable({
    startY: 75,
    head: [['Item', 'Value']],
    body: tableData,
    theme: 'grid',
    styles: {
      fontSize: 10,
      cellPadding: 5,
    },
    headStyles: {
      fillColor: [66, 66, 66],
      textColor: 255,
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [245, 245, 245],
    },
  });

  const finalY = doc.lastAutoTable.finalY || 120;
  doc.addImage(qrCodeDataURL, 'PNG', 80, finalY + 10, 50, 50);
  
  doc.setFontSize(10);
  doc.text('Scan to verify receipt authenticity', 105, finalY + 65, { align: 'center' });

  doc.setFontSize(11);
  doc.setFont('helvetica', 'italic');
  doc.text('Thank you for your business!', 105, finalY + 75, { align: 'center' });

  const defaultFilename = `Receipt-${receiptNumber}.pdf`;
  doc.save(filename || defaultFilename);
};