// dummyData.js

export const initialMedicines = [
  { id: 1, name: 'Paracetamol 500mg', category: 'Analgesic', stock: 120, status: 'healthy', batchNo: 'BTH-101', expiryDate: '2027-10-15', supplier: 'PharmaCorp', price: 5.50 },
  { id: 2, name: 'Amoxicillin 250mg', category: 'Antibiotic', stock: 15, status: 'low', batchNo: 'BTH-102', expiryDate: '2026-05-20', supplier: 'HealthMeds', price: 12.00 },
  { id: 3, name: 'Ibuprofen 400mg', category: 'Analgesic', stock: 5, status: 'critical', batchNo: 'BTH-103', expiryDate: '2026-11-10', supplier: 'PharmaCorp', price: 8.50 },
  { id: 4, name: 'Cetirizine 10mg', category: 'Antihistamine', stock: 85, status: 'healthy', batchNo: 'BTH-104', expiryDate: '2028-02-01', supplier: 'LifeMakers', price: 4.25 },
  { id: 5, name: 'Omeprazole 20mg', category: 'Antacid', stock: 2, status: 'critical', batchNo: 'BTH-105', expiryDate: '2026-06-15', supplier: 'DigestiveCare', price: 15.00 },
  { id: 6, name: 'Azithromycin 500mg', category: 'Antibiotic', stock: 25, status: 'low', batchNo: 'BTH-106', expiryDate: '2026-08-30', supplier: 'HealthMeds', price: 20.00 },
  { id: 7, name: 'Metformin 500mg', category: 'Antidiabetic', stock: 200, status: 'healthy', batchNo: 'BTH-107', expiryDate: '2027-12-05', supplier: 'DiabetesPlus', price: 6.75 },
];

export const suppliers = [
  'PharmaCorp',
  'HealthMeds',
  'LifeMakers',
  'DigestiveCare',
  'DiabetesPlus'
];

export const userRoles = {
  ADMIN: 'Admin',
  PHARMACIST: 'Pharmacist'
};

// Summary for dashboard
export const dashboardSummary = {
  totalMedicines: 1245,
  lowStockCount: 18,
  todaysSales: 48,
  revenue: 12450.50
};

export const dailySalesData = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 5000 },
  { name: 'Thu', sales: 4500 },
  { name: 'Fri', sales: 6000 },
  { name: 'Sat', sales: 7000 },
  { name: 'Sun', sales: 4200 },
];

export const monthlyRevenueData = [
  { name: 'Jan', revenue: 45000 },
  { name: 'Feb', revenue: 52000 },
  { name: 'Mar', revenue: 48000 },
  { name: 'Apr', revenue: 61000 },
  { name: 'May', revenue: 59000 },
  { name: 'Jun', revenue: 65000 },
];

export const topSellingMedicines = [
  { id: 1, name: 'Paracetamol 500mg', sold: 450 },
  { id: 2, name: 'Azithromycin 500mg', sold: 310 },
  { id: 3, name: 'Cetirizine 10mg', sold: 280 },
  { id: 4, name: 'Ibuprofen 400mg', sold: 210 },
];

export const lowStockQuickView = [
  { id: 3, name: 'Ibuprofen 400mg', stock: 5 },
  { id: 5, name: 'Omeprazole 20mg', stock: 2 },
  { id: 2, name: 'Amoxicillin 250mg', stock: 15 },
];

export const expiringSoon = [
  { id: 2, name: 'Amoxicillin 250mg', expiryDate: '2026-05-20' },
  { id: 5, name: 'Omeprazole 20mg', expiryDate: '2026-06-15' },
];

export const alertsData = [
  { id: 1, severity: 'urgent', message: 'Omeprazole 20mg stock below threshold (2 left)' },
  { id: 2, severity: 'urgent', message: 'Ibuprofen 400mg stock below threshold (5 left)' },
  { id: 3, severity: 'warning', message: 'Batch BTH-102 (Amoxicillin) expires in 33 days' },
  { id: 4, severity: 'warning', message: 'Batch BTH-105 (Omeprazole) expires in 59 days' },
];

export const salesHistoryData = [
  { id: 'INV-1001', date: '2026-04-17 10:30', itemsCount: 3, totalAmount: 45.50, paymentMode: 'Card' },
  { id: 'INV-1002', date: '2026-04-17 11:15', itemsCount: 1, totalAmount: 12.00, paymentMode: 'Cash' },
  { id: 'INV-1003', date: '2026-04-16 16:45', itemsCount: 4, totalAmount: 85.00, paymentMode: 'UPI' },
  { id: 'INV-1004', date: '2026-04-16 14:20', itemsCount: 2, totalAmount: 25.00, paymentMode: 'Cash' },
  { id: 'INV-1005', date: '2026-04-15 09:10', itemsCount: 5, totalAmount: 110.25, paymentMode: 'Card' },
];
