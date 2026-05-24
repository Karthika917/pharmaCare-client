import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiFileText, FiEye, FiX, FiRefreshCcw } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getSalesHistoryApi } from '../../Services/allApi';
import ReturnRequestModal from '../components/ReturnRequestModal';
import ReturnDetailsModal from '../components/ReturnDetailsModal';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [targetBillId, setTargetBillId] = useState(null);

  // ─── Load sales on mount ────────────────────────────────
  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    setLoading(true);
    try {
      const res = await getSalesHistoryApi(startDate, endDate);
      console.log('Sales history:', res);
      if (res?.success === false) {
        toast.error(res.message || 'Failed to load sales history');
        setSales([]);
      } else {
        const data = Array.isArray(res) ? res : (res?.data || []);
        setSales(data);
      }
    } catch (err) {
      console.error('Sales load error:', err);
      toast.error('Error loading sales history');
      setSales([]);
    } finally {
      setLoading(false);
    }
  };

  // ─── Filter by date ─────────────────────────────────────
  const handleFilter = () => {
    if (startDate && endDate) {
      loadSales();
    } else {
      toast.warning('Please select both start and end dates');
    }
  };

  const clearFilter = () => {
    setStartDate('');
    setEndDate('');
    // Reload without date filter
    setTimeout(() => loadSales(), 0);
  };

  // ─── Search filter (client-side by bill ID) ─────────────
  const filteredSales = searchTerm
    ? sales.filter(s =>
        s._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.createdBy?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
      )
    : sales;

  // ─── Payment mode badge color ───────────────────────────
  const getPaymentColor = (mode) => {
    switch (mode) {
      case 'Cash': return 'bg-green-100 text-green-700 border-green-200';
      case 'Card': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'UPI': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    if (status === 'REFUNDED') return 'bg-red-100 text-red-700 border-red-200';
    if (status === 'PARTIALLY_REFUNDED') return 'bg-orange-100 text-orange-700 border-orange-200';
    return status === 'Paid'
      ? 'bg-green-100 text-green-700 border-green-200'
      : 'bg-yellow-100 text-yellow-700 border-yellow-200';
  };

  // ─── UI ─────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Sales History</h2>
          <p className="text-sm text-gray-500">View and manage past invoices</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={loadSales}
            className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl flex items-center space-x-2 transition-colors hover:bg-gray-50 shadow-sm"
          >
            <FiFileText />
            <span className="font-medium">Refresh</span>
          </button>
        </div>
      </div>

      {/* Search + Date Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Bill ID or Cashier name..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-3 items-center flex-wrap">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2 text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
          />
          <span className="text-gray-400 text-sm">to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2 text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
          />
          <button
            onClick={handleFilter}
            className="bg-teal-600 text-white px-4 py-2 rounded-xl flex items-center space-x-2 hover:bg-teal-700 transition-colors"
          >
            <FiFilter />
            <span>Filter</span>
          </button>
          {(startDate || endDate) && (
            <button
              onClick={clearFilter}
              className="bg-gray-100 text-gray-700 px-3 py-2 rounded-xl hover:bg-gray-200 transition-colors text-sm"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Sales Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                <th className="p-4 font-semibold">Bill ID</th>
                <th className="p-4 font-semibold">Date & Time</th>
                <th className="p-4 font-semibold">Items</th>
                <th className="p-4 font-semibold">Total Amount</th>
                <th className="p-4 font-semibold">Discount</th>
                <th className="p-4 font-semibold">Payment</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Cashier</th>
                <th className="p-4 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {loading ? (
                <tr>
                  <td colSpan={9} className="p-10 text-center text-gray-400">Loading sales data...</td>
                </tr>
              ) : filteredSales.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-10 text-center text-gray-400">No sales records found</td>
                </tr>
              ) : (
                filteredSales.map((sale) => (
                  <tr key={sale._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-bold text-teal-700 font-mono text-xs">
                      #{sale._id?.slice(-8)?.toUpperCase()}
                    </td>
                    <td className="p-4 text-gray-600">
                      {new Date(sale.date || sale.createdAt).toLocaleString('en-IN', {
                        dateStyle: 'medium',
                        timeStyle: 'short'
                      })}
                    </td>
                    <td className="p-4 text-gray-600">{sale.items?.length || 0}</td>
                    <td className="p-4 font-bold text-gray-800">₹{sale.totalAmount?.toFixed(2)}</td>
                    <td className="p-4 text-gray-600">{sale.discountPercent || 0}%</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getPaymentColor(sale.paymentMode)}`}>
                        {sale.paymentMode}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(sale.paymentStatus)}`}>
                        {sale.paymentStatus}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600">{sale.createdBy?.name || '—'}</td>
                    <td className="p-4 flex justify-center space-x-2">
                      <button
                        onClick={() => setSelectedBill(sale)}
                        className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 hover:bg-teal-50 text-gray-600 hover:text-teal-600 rounded-lg transition-colors font-medium text-xs"
                      >
                        <FiEye />
                        <span>View</span>
                      </button>
                      <button
                        onClick={() => { setTargetBillId(sale._id); setIsDetailsModalOpen(true); }}
                        className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 rounded-lg transition-colors font-medium text-xs"
                      >
                        <FiRefreshCcw />
                        <span>Returns</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>Showing {filteredSales.length} of {sales.length} records</span>
          {sales.length > 0 && (
            <span>
              Total Revenue: ₹{sales.reduce((sum, s) => sum + (s.totalAmount || 0), 0).toFixed(2)}
            </span>
          )}
        </div>
      </div>

      {/* Bill Detail Modal */}
      {selectedBill && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="text-lg font-bold text-gray-800">
                Bill #{selectedBill._id?.slice(-8)?.toUpperCase()}
              </h3>
              <button onClick={() => setSelectedBill(null)} className="text-gray-400 hover:text-gray-600">
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto text-sm">
              {/* Bill info */}
              <div className="flex justify-between mb-4 pb-4 border-b border-dashed border-gray-200">
                <div>
                  <p className="text-gray-500">Date</p>
                  <p className="font-semibold">{new Date(selectedBill.date || selectedBill.createdAt).toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-500">Cashier</p>
                  <p className="font-semibold">{selectedBill.createdBy?.name || '—'}</p>
                </div>
              </div>

              {/* Items table */}
              <table className="w-full mb-4">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="text-left pb-2 font-semibold">Medicine</th>
                    <th className="text-center pb-2 font-semibold">Qty</th>
                    <th className="text-right pb-2 font-semibold">Price</th>
                    <th className="text-right pb-2 font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedBill.items || []).map((item, idx) => (
                    <tr key={idx} className="border-b border-gray-50">
                      <td className="py-2 text-gray-800">{item.name}</td>
                      <td className="py-2 text-center text-gray-600">{item.quantity}</td>
                      <td className="py-2 text-right text-gray-600">₹{item.discountedPrice?.toFixed(2)}</td>
                      <td className="py-2 text-right font-semibold">₹{(item.discountedPrice * item.quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Summary */}
              <div className="border-t border-dashed border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{selectedBill.subtotal?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Discount ({selectedBill.discountPercent || 0}%)</span>
                  <span>-₹{((selectedBill.subtotal * (selectedBill.discountPercent || 0)) / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-teal-600">₹{selectedBill.totalAmount?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 pt-1">
                  <span>Payment: {selectedBill.paymentMode}</span>
                  <span>Status: {selectedBill.paymentStatus}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-3">
              {selectedBill.paymentStatus !== 'REFUNDED' && (
                <button
                  onClick={() => setIsRequestModalOpen(true)}
                  className="flex-1 bg-white border border-gray-300 text-gray-700 font-bold py-2 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  Request Return
                </button>
              )}
              <button
                onClick={() => setSelectedBill(null)}
                className="flex-1 bg-teal-600 text-white font-bold py-2 rounded-xl hover:bg-teal-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modals */}
      {isRequestModalOpen && selectedBill && (
        <ReturnRequestModal 
          bill={selectedBill} 
          onClose={() => { 
            setIsRequestModalOpen(false); 
            setSelectedBill(null); 
            loadSales(); 
          }} 
        />
      )}

      {isDetailsModalOpen && targetBillId && (
        <ReturnDetailsModal 
          billId={targetBillId} 
          onClose={() => { 
            setIsDetailsModalOpen(false); 
            setTargetBillId(null); 
            loadSales(); 
          }} 
        />
      )}
    </div>
  );
};

export default Sales;
