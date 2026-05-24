import { useState, useEffect, useRef } from 'react';
import { FiSearch, FiPlus, FiMinus, FiTrash2, FiPrinter, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { searchMedicineApi, createBillApi } from '../../Services/allApi';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Billing = () => {
  // ─── State ──────────────────────────────────────────────
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [cart, setCart] = useState([]);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [paymentMode, setPaymentMode] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('Paid');
  const [showInvoice, setShowInvoice] = useState(false);
  const [lastBill, setLastBill] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const searchTimeout = useRef(null);

  // ─── Search medicines (debounced) ───────────────────────
  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }

    // Debounce: wait 300ms after user stops typing
    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    searchTimeout.current = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await searchMedicineApi(searchTerm.trim());
        console.log('Search results:', res);
        const data = Array.isArray(res) ? res : (res?.data || []);
        setSearchResults(data);
      } catch (err) {
        console.error('Search error:', err);
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 300);

    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, [searchTerm]);

  // ─── Add to cart ────────────────────────────────────────
  const addToCart = (medicine) => {
    setCart(prev => {
      const existing = prev.find(item => item.medicineId === medicine._id);
      if (existing) {
        // Increase quantity if not exceeding stock
        if (existing.quantity >= medicine.quantity) {
          toast.warning(`Cannot exceed available stock (${medicine.quantity})`);
          return prev;
        }
        return prev.map(item =>
          item.medicineId === medicine._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Add new item
      return [...prev, {
        medicineId: medicine._id,
        name: medicine.name,
        price: medicine.price,
        quantity: 1,
        availableStock: medicine.quantity
      }];
    });
    setSearchTerm('');
    setSearchResults([]);
  };

  // ─── Cart quantity controls ─────────────────────────────
  const increaseQty = (medicineId) => {
    setCart(prev => prev.map(item => {
      if (item.medicineId === medicineId) {
        if (item.quantity >= item.availableStock) {
          toast.warning(`Cannot exceed available stock (${item.availableStock})`);
          return item;
        }
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    }));
  };

  const decreaseQty = (medicineId) => {
    setCart(prev => prev.map(item => {
      if (item.medicineId === medicineId) {
        if (item.quantity <= 1) return item;
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    }));
  };

  const removeFromCart = (medicineId) => {
    setCart(prev => prev.filter(item => item.medicineId !== medicineId));
  };

  // ─── Price calculations ─────────────────────────────────
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = (subtotal * (parseFloat(discountPercent) || 0)) / 100;
  const totalAmount = subtotal - discountAmount;

  // ─── Build items with proportional discounted price ─────
  const buildBillItems = () => {
    const disc = parseFloat(discountPercent) || 0;
    return cart.map(item => {
      const itemTotal = item.price * item.quantity;
      const itemDiscount = subtotal > 0 ? (itemTotal / subtotal) * discountAmount : 0;
      const discountedPrice = parseFloat(((itemTotal - itemDiscount) / item.quantity).toFixed(2));
      return {
      medicineId: item.medicineId,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      itemTotal,
      itemDiscount: parseFloat(itemDiscount.toFixed(2)),
      finalItemTotal: parseFloat((itemTotal - itemDiscount).toFixed(2)),
      discountedPrice
  };
    });
  };

  // Generate Bill
  const handleGenerateBill = async () => {
    
    if (cart.length === 0) {
      toast.error('Cart is empty. Add medicines to generate a bill.');
      return;
    }
    if (!paymentMode) {
      toast.error('Please select a payment mode.');
      return;
    }

    const billData = {
      items: buildBillItems(),
      subtotal: parseFloat(subtotal.toFixed(2)),
      discountPercent: parseFloat(discountPercent) || 0,
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      paymentMode,
      paymentStatus
    };

    console.log('Submitting bill:', billData);
    setLoading(true);

    try {
      const res = await createBillApi(billData);
      console.log('Bill response:', res);

      if (res?.success === false) {
        toast.error(res.message || 'Failed to generate bill');
      } else {
        toast.success('Bill generated successfully!');
        setLastBill(res.bill || res);
        setShowInvoice(true);
        // Reset cart
        setCart([]);
        setDiscountPercent(0);
        setPaymentMode('');
      }
    } catch (err) {
      console.error('Bill error:', err);
      toast.error('An error occurred while generating the bill');
    } finally {
      setLoading(false);
    }
  };

  //  PDF Invoice Generation 
  const generatePDF = () => {
    if (!lastBill) return;

    const doc = new jsPDF();
    const bill = lastBill;
    const pageWidth = doc.internal.pageSize.getWidth();

    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('PharmaSmart', pageWidth / 2, 20, { align: 'center' });
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Intelligent Pharmacy Management System', pageWidth / 2, 27, { align: 'center' });

    // Line separator
    doc.setDrawColor(0, 128, 128);
    doc.setLineWidth(0.5);
    doc.line(14, 32, pageWidth - 14, 32);

    // Bill info
    doc.setFontSize(10);
    doc.text(`Bill No: ${bill._id?.slice(-8)?.toUpperCase() || 'N/A'}`, 14, 40);
    doc.text(`Date: ${new Date(bill.date || bill.createdAt).toLocaleString('en-IN')}`, 14, 46);
    doc.text(`Payment: ${bill.paymentMode} (${bill.paymentStatus})`, 14, 52);

    // Table of items
    const tableData = (bill.items || []).map((item, i) => [
      i + 1,
      item.name,
      item.quantity,
      `₹${item.price.toFixed(2)}`,
      `₹${item.discountedPrice.toFixed(2)}`,
      `₹${(item.discountedPrice * item.quantity).toFixed(2)}`
    ]);

    autoTable(doc, {
      startY: 58,
      head: [['#', 'Medicine', 'Qty', 'Unit Price', 'Disc. Price', 'Total']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [0, 128, 128], fontSize: 9 },
      bodyStyles: { fontSize: 8 },
      columnStyles: {
        0: { cellWidth: 10 },
        1: { cellWidth: 55 },
        2: { cellWidth: 15, halign: 'center' },
        3: { cellWidth: 28, halign: 'right' },
        4: { cellWidth: 28, halign: 'right' },
        5: { cellWidth: 30, halign: 'right' }
      }
    });

    // Summary section
    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(10);
    doc.text(`Subtotal:`, pageWidth - 70, finalY);
    doc.text(`₹${bill.subtotal.toFixed(2)}`, pageWidth - 14, finalY, { align: 'right' });

    doc.text(`Discount (${bill.discountPercent}%):`, pageWidth - 70, finalY + 6);
    doc.text(`-₹${((bill.subtotal * bill.discountPercent) / 100).toFixed(2)}`, pageWidth - 14, finalY + 6, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(`Total:`, pageWidth - 70, finalY + 14);
    doc.text(`₹${bill.totalAmount.toFixed(2)}`, pageWidth - 14, finalY + 14, { align: 'right' });

    // Footer
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Thank you for your visit! Get well soon.', pageWidth / 2, finalY + 28, { align: 'center' });

    // Save
    doc.save(`Invoice_${bill._id?.slice(-8) || 'bill'}.pdf`);
    toast.success('PDF downloaded!');
  };

  // ─── UI ─────────────────────────────────────────────────
  return (
    <div className="flex h-[calc(100vh-144px)] gap-6">

      {/* LEFT PANEL: Medicine Search & Results */}
      <div className="w-2/3 flex flex-col space-y-4">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Point of Sale</h2>
          <div className="relative w-72">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search medicine to add..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {/* Search Dropdown */}
            {searchTerm.trim() && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 max-h-60 overflow-y-auto">
                {searching ? (
                  <div className="p-4 text-center text-gray-400 text-sm">Searching...</div>
                ) : searchResults.length > 0 ? (
                  searchResults.map(med => (
                    <div
                      key={med._id}
                      onClick={() => addToCart(med)}
                      className="flex justify-between items-center px-4 py-3 hover:bg-teal-50 cursor-pointer border-b border-gray-50 last:border-0 transition-colors"
                    >
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{med.name}</p>
                        <p className="text-xs text-gray-500">{med.category} • Stock: {med.quantity}</p>
                      </div>
                      <span className="font-bold text-teal-600 text-sm">₹{med.price}</span>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-gray-400 text-sm">No medicines found</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Cart Table */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <h3 className="text-sm font-bold text-gray-600 uppercase tracking-wider">Cart Items ({cart.length})</h3>
          </div>

          <div className="flex-1 overflow-y-auto">
            {cart.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-400">
                <p>Search and add medicines to begin billing</p>
              </div>
            ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs border-b border-gray-100">
                    <th className="p-3 font-semibold">Medicine</th>
                    <th className="p-3 font-semibold text-center">Price</th>
                    <th className="p-3 font-semibold text-center">Qty</th>
                    <th className="p-3 font-semibold text-center">Stock</th>
                    <th className="p-3 font-semibold text-right">Total</th>
                    <th className="p-3 font-semibold text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {cart.map(item => (
                    <tr key={item.medicineId} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="p-3 font-medium text-gray-800">{item.name}</td>
                      <td className="p-3 text-center text-gray-600">₹{item.price.toFixed(2)}</td>
                      <td className="p-3">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => decreaseQty(item.medicineId)}
                            className="p-1 text-gray-600 hover:bg-gray-200 rounded transition-colors"
                          >
                            <FiMinus className="text-xs" />
                          </button>
                          <span className="px-2 font-bold text-sm min-w-[24px] text-center">{item.quantity}</span>
                          <button
                            onClick={() => increaseQty(item.medicineId)}
                            className="p-1 text-gray-600 hover:bg-gray-200 rounded transition-colors"
                          >
                            <FiPlus className="text-xs" />
                          </button>
                        </div>
                      </td>
                      <td className="p-3 text-center text-gray-400 text-xs">{item.availableStock}</td>
                      <td className="p-3 text-right font-bold text-gray-700">₹{(item.price * item.quantity).toFixed(2)}</td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => removeFromCart(item.medicineId)}
                          className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        >
                          <FiTrash2 className="text-sm" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Checkout Summary */}
      <div className="w-1/3 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
        <div className="p-4 border-b border-gray-100 bg-gray-50 rounded-t-xl">
          <h2 className="text-lg font-bold text-gray-800">Checkout</h2>
          <p className="text-xs text-gray-500">{cart.length} item(s) in cart</p>
        </div>

        {/* Quick summary of cart items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.map(item => (
            <div key={item.medicineId} className="flex justify-between items-center text-sm pb-3 border-b border-gray-50 last:border-0">
              <div className="flex-1">
                <p className="font-semibold text-gray-800 line-clamp-1">{item.name}</p>
                <p className="text-xs text-gray-500">₹{item.price.toFixed(2)} × {item.quantity}</p>
              </div>
              <span className="font-bold text-sm text-gray-700">₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          {cart.length === 0 && (
            <p className="text-gray-400 text-sm text-center py-8">No items in cart</p>
          )}
        </div>

        {/* Checkout Controls */}
        <div className="p-4 bg-gray-50 rounded-b-xl border-t border-gray-200">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Discount (%)</span>
              <input
                type="number"
                min="0"
                max="100"
                className="w-16 p-1 text-right border border-gray-200 rounded-md outline-none focus:border-teal-500 text-sm"
                value={discountPercent}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  if (val > 100) return;
                  setDiscountPercent(e.target.value);
                }}
              />
            </div>
            <div className="flex justify-between text-sm text-green-600">
              <span>Discount Amount</span>
              <span>-₹{discountAmount.toFixed(2)}</span>
            </div>
            <div className="pt-2 mt-2 border-t border-gray-200 flex justify-between items-center">
              <span className="text-lg font-bold text-gray-800">Net Payable</span>
              <span className="text-2xl font-bold text-teal-600">₹{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Mode */}
          <div className="mb-3">
            <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Payment Method *</p>
            <div className="flex space-x-2">
              {['Cash', 'Card', 'UPI'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setPaymentMode(mode)}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg border transition-all ${
                    paymentMode === mode
                      ? 'border-teal-500 bg-teal-50 text-teal-700'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Status */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Payment Status</p>
            <div className="flex space-x-2">
              {['Paid', 'Pending'].map(status => (
                <button
                  key={status}
                  onClick={() => setPaymentStatus(status)}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg border transition-all ${
                    paymentStatus === status
                      ? 'border-teal-500 bg-teal-50 text-teal-700'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerateBill}
            disabled={loading || cart.length === 0}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiPrinter />
            <span>{loading ? 'Processing...' : 'Generate Bill'}</span>
          </button>
        </div>
      </div>

      {/* Invoice Preview Modal */}
      {showInvoice && lastBill && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="text-lg font-bold text-gray-800">Invoice Preview</h3>
              <button onClick={() => setShowInvoice(false)} className="text-gray-400 hover:text-gray-600">
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="p-6 bg-white overflow-y-auto font-mono text-sm">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold">PharmaSmart</h2>
                <p className="text-gray-500 text-xs mt-1">Intelligent Pharmacy Management System</p>
              </div>

              <div className="flex justify-between mb-4 border-b border-dashed border-gray-300 pb-4">
                <div>
                  <p>Date: {new Date(lastBill.date || lastBill.createdAt).toLocaleDateString('en-IN')}</p>
                  <p>Time: {new Date(lastBill.date || lastBill.createdAt).toLocaleTimeString('en-IN')}</p>
                </div>
                <div className="text-right">
                  <p>Bill: #{lastBill._id?.slice(-8)?.toUpperCase()}</p>
                  <p>Mode: {lastBill.paymentMode}</p>
                </div>
              </div>

              <table className="w-full mb-4">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left font-semibold pb-2">Item</th>
                    <th className="text-center font-semibold pb-2">Qty</th>
                    <th className="text-right font-semibold pb-2">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {(lastBill.items || []).map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-2 line-clamp-1">{item.name}</td>
                      <td className="py-2 text-center">{item.quantity}</td>
                      <td className="py-2 text-right">₹{(item.discountedPrice * item.quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="border-t border-dashed border-gray-300 pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{lastBill.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Discount ({lastBill.discountPercent}%)</span>
                  <span>-₹{((lastBill.subtotal * lastBill.discountPercent) / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                  <span>Total Payable</span>
                  <span>₹{lastBill.totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 pt-1">
                  <span>Status: {lastBill.paymentStatus}</span>
                </div>
              </div>

              <div className="text-center mt-8 text-gray-500 text-xs">
                <p>Thank you for your visit!</p>
                <p className="mt-1">Get well soon.</p>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex space-x-3">
              <button
                onClick={() => setShowInvoice(false)}
                className="flex-1 bg-gray-200 text-gray-700 font-bold py-2 rounded-xl hover:bg-gray-300 transition-colors"
              >
                Close
              </button>
              <button
                onClick={generatePDF}
                className="flex-1 bg-teal-600 text-white font-bold py-2 rounded-xl hover:bg-teal-700 transition-colors flex items-center justify-center gap-2"
              >
                <FiPrinter /> Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;
