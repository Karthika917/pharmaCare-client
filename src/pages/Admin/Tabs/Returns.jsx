import React, { useState, useEffect } from 'react';
import { FiCheck, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getAllReturnsApi, approveReturnApi, rejectReturnApi } from '../../../../Services/allApi';

const Returns = () => {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReturns();
  }, []);

  const loadReturns = async () => {
    setLoading(true);
    try {
      const res = await getAllReturnsApi();
      console.log("RAW ADMIN RETURNS RESPONSE:", res);
      
      const data = Array.isArray(res) ? res : (res?.data || []);
      console.log("PARSED ARRAY DATA FOR ADMIN STATE:", data);
      
      if (res?.success === false) {
        toast.error(res.message || 'Failed to load returns');
      } else {
        setReturns(data);
      }
    } catch (err) {
      console.error(err);
      toast.error('Error loading returns');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    if (!window.confirm('Are you sure you want to approve this return? This action cannot be undone.')) return;
    try {
      const res = await approveReturnApi(id);
      if (res?.success === false) {
        toast.error(res.message || 'Failed to approve return');
      } else {
        toast.success('Return approved successfully');
        loadReturns();
      }
    } catch (err) {
      toast.error('Error approving return');
    }
  };

  const handleReject = async (id) => {
    const reason = window.prompt('Please provide a mandatory reason for rejection:');
    if (reason === null) return; // cancelled
    if (!reason.trim()) {
      return toast.warning('Rejection reason is mandatory.');
    }
    
    try {
      const res = await rejectReturnApi(id, reason);
      if (res?.success === false) {
        toast.error(res.message || 'Failed to reject return');
      } else {
        toast.success('Return rejected successfully');
        loadReturns();
      }
    } catch (err) {
      toast.error('Error rejecting return');
    }
  };

  const getStatusBadge = (status) => {
    const safeStatus = (status || '').toUpperCase();
    switch(safeStatus) {
      case 'PENDING': return <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-md text-xs font-bold">PENDING</span>;
      case 'APPROVED': return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs font-bold">APPROVED</span>;
      case 'REJECTED': return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-md text-xs font-bold">REJECTED</span>;
      default: return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-bold">{safeStatus || 'UNKNOWN'}</span>;
    }
  };

  const renderMedicineIdentity = (ret) => {
    return ret.medicineId?.name || ret.medicineName || "ID: " + (ret.medicineId?._id || ret.medicineId || "UNKNOWN");
  };

  const renderInvoiceLink = (ret) => {
    const rawId = ret.billId?._id || ret.billId || '';
    const safeId = typeof rawId === 'string' ? rawId : String(rawId);
    return safeId.slice(-8);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Return & Refund Requests</h2>
          <p className="text-sm text-gray-500">Review and manage store returns</p>
        </div>
        <button onClick={loadReturns} className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl shadow-sm hover:bg-gray-50 transition-colors text-sm font-medium">
          Refresh List
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                <th className="p-4 font-semibold">Invoice Link</th>
                <th className="p-4 font-semibold">Medicine Identity</th>
                <th className="p-4 font-semibold text-center">Return Qty</th>
                <th className="p-4 font-semibold text-right">Total Value</th>
                <th className="p-4 font-semibold">Staff Reason</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {loading ? (
                <tr><td colSpan={7} className="p-10 text-center text-gray-400">Loading requests...</td></tr>
              ) : returns.length === 0 ? (
                <tr><td colSpan={7} className="p-10 text-center text-gray-400">No return requests found</td></tr>
              ) : (
                returns.map(ret => (
                  <tr key={ret._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-mono text-teal-700 font-bold text-xs uppercase">
                      #{renderInvoiceLink(ret)}
                    </td>
                    <td className="p-4 font-medium text-gray-800">
                      {renderMedicineIdentity(ret)}
                    </td>
                    <td className="p-4 text-center text-gray-600 font-medium">
                      {ret.quantity}
                    </td>
                    <td className="p-4 text-right font-bold text-gray-800">
                      ₹{ret.refundAmount?.toFixed(2)}
                    </td>
                    <td className="p-4 text-gray-600 max-w-xs truncate" title={ret.reason}>
                      {ret.reason}
                    </td>
                    <td className="p-4">
                      {getStatusBadge(ret.status)}
                    </td>
                    <td className="p-4 flex justify-center space-x-2">
                      {(ret.status || '').toUpperCase() === 'PENDING' ? (
                        <>
                          <button
                            onClick={() => handleApprove(ret._id)}
                            className="p-1.5 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 rounded-lg transition-colors"
                            title="Approve"
                          >
                            <FiCheck className="text-lg" />
                          </button>
                          <button
                            onClick={() => handleReject(ret._id)}
                            className="p-1.5 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg transition-colors"
                            title="Reject"
                          >
                            <FiX className="text-lg" />
                          </button>
                        </>
                      ) : (
                        <span className="text-gray-400 text-xs italic">Processed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Returns;
