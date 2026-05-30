import React, { useState } from 'react';
import { FiX, FiInfo } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { createReturnApi } from '../../Services/allApi';

const ReturnRequestModal = ({ bill, onClose }) => {
  const [selectedItemIdx, setSelectedItemIdx] = useState('');
  const [returnQty, setReturnQty] = useState('');
  const [reason, setReason] = useState('');
  const [isResellable, setIsResellable] = useState(false);
  const [loading, setLoading] = useState(false);

  const selectedItem = selectedItemIdx !== '' ? bill.items[selectedItemIdx] : null;
  const maxQty = selectedItem ? selectedItem.quantity : 0;
  const estimatedRefund = selectedItem && returnQty ? (Number(returnQty) * selectedItem.discountedPrice).toFixed(2) : '0.00';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedItem) return toast.warning('Please select an item to return');
    if (!returnQty || returnQty <= 0 || returnQty > maxQty) return toast.warning(`Quantity must be between 1 and ${maxQty}`);
    if (!reason.trim()) return toast.warning('Please provide a reason for the return');

    setLoading(true);
    try {
      const payload = {
        billId: bill._id,
        medicineId: selectedItem.medicine || selectedItem.medicineId || selectedItem._id, 
        quantity: Number(returnQty),
        reason,
        isResellable
      };
      
      const res = await createReturnApi(payload);
      if (res?.success === false) {
        toast.error(res.message || 'Failed to submit return request');
      } else {
        toast.success('Return request submitted successfully');
        onClose(); // This explicitly calls loadSales() in parent
      }
    } catch (err) {
      console.error(err);
      toast.error('Error submitting return request');
    } finally {
      setLoading(false);
    }
  };

  const safeBillId = typeof bill._id === 'string' ? bill._id : String(bill._id || '');

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50">
          <h3 className="text-lg font-bold text-gray-800">
            Return Request - <span className="font-mono uppercase">#{safeBillId.slice(-8)}</span>
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <FiX className="text-xl" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Select Item</label>
            <select
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              value={selectedItemIdx}
              onChange={(e) => {
                setSelectedItemIdx(e.target.value);
                setReturnQty('');
              }}
            >
              <option value="">-- Choose Item --</option>
              {bill.items?.map((item, idx) => (
                <option key={idx} value={idx}>
                  {item.name || item.medicineName || 'Item'} (Sold: {item.quantity}) - ₹{item.discountedPrice?.toFixed(2)}
                </option>
              ))}
            </select>
          </div>
          
          {selectedItem && (
            <div>
              <label className="block text-gray-700 font-medium mb-1">Return Quantity (Max: {maxQty})</label>
              <input
                type="number"
                min="1"
                max={maxQty}
                className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={returnQty}
                onChange={(e) => setReturnQty(e.target.value)}
              />
            </div>
          )}

          <div className="bg-teal-50 border border-teal-100 p-3 rounded-xl flex items-start space-x-2 text-teal-800">
            <FiInfo className="mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold">Estimated Refund</p>
              <p className="text-xl font-bold">₹{estimatedRefund}</p>
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Return Reason <span className="text-red-500">*</span></label>
            <textarea
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              rows="2"
              placeholder="Why is this item being returned?"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            ></textarea>
          </div>

          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
              checked={isResellable}
              onChange={(e) => setIsResellable(e.target.checked)}
            />
            <span className="text-gray-700 font-medium">Item is resellable (add back to store stock)</span>
          </label>

          <div className="pt-4 border-t border-gray-100 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 font-bold py-2 rounded-xl hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-teal-600 text-white font-bold py-2 rounded-xl hover:bg-teal-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReturnRequestModal;
