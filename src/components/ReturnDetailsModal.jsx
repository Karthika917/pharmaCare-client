import React, { useState, useEffect } from 'react';
import { FiX, FiAlertCircle } from 'react-icons/fi';
import { getReturnDetailsByBillApi } from '../../Services/allApi';

const ReturnDetailsModal = ({ billId, onClose }) => {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("LEDGER MODAL TARGET BILL ID:", billId);
    fetchReturns();
  }, [billId]);

  const fetchReturns = async () => {
    try {
      const res = await getReturnDetailsByBillApi(billId);
      console.log("LEDGER MODAL SERVER RESPONSE:", res);
      
      const data = Array.isArray(res) ? res : (Array.isArray(res?.data) ? res.data : []);
      
      if (res?.success === false) {
        setReturns([]);
      } else {
        setReturns(data);
      }
    } catch (err) {
      console.error(err);
      setReturns([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusTheme = (status) => {
    const safeStatus = (status || '').toUpperCase();
    switch (safeStatus) {
      case 'PENDING': return 'bg-amber-50 border-amber-200 text-amber-800';
      case 'APPROVED': return 'bg-emerald-50 border-emerald-200 text-emerald-800';
      case 'REJECTED': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const renderMedicineIdentity = (ret) => {
    return ret.medicineId?.name || ret.medicineName || "ID: " + (ret.medicineId?._id || ret.medicineId || "UNKNOWN");
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50">
          <h3 className="text-lg font-bold text-gray-800">
            Return History - <span className="font-mono uppercase">#{typeof billId === 'string' ? billId.slice(-8) : String(billId).slice(-8)}</span>
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <FiX className="text-xl" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1 text-sm space-y-4">
          {loading ? (
            <div className="text-center text-gray-400 py-8">Loading history...</div>
          ) : (!Array.isArray(returns) || returns.length === 0) ? (
            <div className="text-center text-gray-400 py-8 border-2 border-dashed border-gray-100 rounded-xl">
              No returns have been processed against this bill.
            </div>
          ) : (
            returns.map((ret, idx) => (
              <div key={idx} className={`p-4 rounded-xl border ${getStatusTheme(ret.status)}`}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-base">{renderMedicineIdentity(ret)}</h4>
                    <p className="opacity-80">Qty: {ret.quantity} | Refund: ₹{ret.refundAmount?.toFixed(2) || '0.00'}</p>
                  </div>
                  <span className="px-2 py-1 bg-white/50 rounded-lg text-xs font-bold shadow-sm uppercase">
                    {ret.status || 'UNKNOWN'}
                  </span>
                </div>
                <p className="opacity-90 italic">"{ret.reason || 'No reason provided'}"</p>
                <div className="text-xs opacity-70 mt-2 flex justify-between">
                  <span>Cashier: {ret.requestedBy?.name || 'Unknown'}</span>
                  <span>{new Date(ret.createdAt).toLocaleString('en-IN')}</span>
                </div>
                
                {ret.actionNotes && (
                  <div className="mt-3 p-2 bg-white/60 rounded-lg border border-black/10 flex items-start space-x-2">
                    <FiAlertCircle className="mt-0.5 text-lg flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-xs uppercase tracking-wider">Admin Feedback</p>
                      <p>{ret.actionNotes}</p>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        
        <div className="p-4 bg-gray-50 border-t border-gray-100">
          <button onClick={onClose} className="w-full bg-gray-800 text-white font-bold py-2 rounded-xl hover:bg-gray-900 transition-colors">
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReturnDetailsModal;
