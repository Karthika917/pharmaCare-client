import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { getUser } from '../utils/getUser'
import { toast } from 'react-toastify';
import { getMedicinesApi, addMedicineApi, updateMedicineApi, deleteMedicineApi, getSuppliersApi, addSupplierApi } from '../../Services/allApi';

const MEDICINE_FORMS = ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Ointment', 'Drops', 'Powder', 'Cream'];
const MEDICINE_CATEGORIES = ['Antibiotic', 'Analgesic', 'Antacid', 'Antihistamine', 'Antifungal', 'Antiviral', 'Vitamin', 'Antipyretic', 'Steroid', 'Supplement'];

const initForm = {
  name: '', batchNumber: '', expiryDate: '',
  quantity: '', price: '', category: '', form: '', supplier: ''
};

const getStatusInfo = (qty) => {
  if (qty < 10) return { label: 'Critical', className: 'bg-red-100 text-red-700 border-red-200' };
  if (qty < 30) return { label: 'Low',      className: 'bg-yellow-100 text-yellow-700 border-yellow-200' };
  return           { label: 'Healthy',  className: 'bg-green-100 text-green-700 border-green-200' };
};

const Inventory = () => {
  const user = getUser();
  const isAdmin = user?.role === 'admin';

  const [medicines,    setMedicines]    = useState([]);
  const [suppliers,    setSuppliers]    = useState([]);
  const [isModalOpen,  setIsModalOpen]  = useState(false);
  const [editItem,     setEditItem]     = useState(null);
  const [form,         setForm]         = useState(initForm);
  const [loading,      setLoading]      = useState(false);
  const [searchTerm,   setSearchTerm]   = useState('');
  const [filterCat,    setFilterCat]    = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // ─── Load data on mount ───────────────────────────────
  useEffect(() => {
    loadMedicines();
    loadSuppliers();
  }, []);

  const loadMedicines = async () => {
    const res = await getMedicinesApi();
    if (res.success === false) {
      toast.error(res.message || 'Failed to load medicines');
    } else {
      setMedicines(Array.isArray(res) ? res : res.data || []);
    }
  };

  const loadSuppliers = async () => {
    try {
      console.log("Fetching suppliers...");
      const res = await getSuppliersApi();
      console.log("Suppliers API Response:", res);

      if (res && res.success === false) {
        toast.error(res.message || 'Failed to load suppliers');
        setSuppliers([]);
      } else {
        // Handle both direct array and object with data property
        const data = Array.isArray(res) ? res : (res?.data || []);
        console.log("Processed suppliers data:", data);
        setSuppliers(data);
      }
    } catch (error) {
      console.error("Error loading suppliers:", error);
      toast.error("An error occurred while fetching suppliers");
      setSuppliers([]);
    }
  };

  // ─── Modal handlers ───────────────────────────────────
  const openAdd = () => {
    setEditItem(null);
    setForm(initForm);
    setIsModalOpen(true);
  };

  const openEdit = (med) => {
    setEditItem(med);
    setForm({
      name:        med.name,
      batchNumber: med.batchNumber,
      expiryDate:  med.expiryDate?.slice(0, 10),
      quantity:    med.quantity,
      price:       med.price,
      category:    med.category,
      form:        med.form,
      supplier:    med.supplier?._id || med.supplier
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditItem(null);
    setForm(initForm);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ─── Submit ───────────────────────────────────────────
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    
    console.log("Submitting form data:", form);

    const { name, batchNumber, expiryDate, quantity, price, category, form: medForm, supplier } = form;
    
    // Validate all required fields
    if (!name || !batchNumber || !expiryDate || quantity === '' || price === '' || !category || !medForm || !supplier) {
      console.warn("Validation failed: Missing fields", { name, batchNumber, expiryDate, quantity, price, category, medForm, supplier });
      toast.error('Please fill all required fields including medicine form');
      return;
    }

    setLoading(true);
    try {
      let res;
      if (editItem) {
        console.log("Updating existing medicine:", editItem._id);
        res = await updateMedicineApi(editItem._id, form);
      } else {
        console.log("Adding new medicine...");
        res = await addMedicineApi(form);
      }

      console.log("Submit API Response:", res);

      if (res && res.success === false) {
        toast.error(res.message || 'Something went wrong');
      } else {
        toast.success(editItem ? 'Medicine updated!' : 'Medicine added!');
        closeModal();
        loadMedicines();
      }
    } catch (error) {
      console.error("Submit Error:", error);
      toast.error("An error occurred during submission");
    } finally {
      setLoading(false);
    }
  };

  // ─── Delete ───────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this medicine?')) return;
    const res = await deleteMedicineApi(id);
    if (res.success === false) {
      toast.error(res.message || 'Failed to delete');
    } else {
      toast.success('Medicine deleted');
      loadMedicines();
    }
  };

  // ─── Filter logic ─────────────────────────────────────
  const filtered = medicines.filter(med => {
    const status = getStatusInfo(med.quantity).label.toLowerCase();
    const matchSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat    = filterCat    ? med.category === filterCat    : true;
    const matchStatus = filterStatus ? status === filterStatus.toLowerCase() : true;
    return matchSearch && matchCat && matchStatus;
  });

  // ─── UI ───────────────────────────────────────────────
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Inventory Management</h2>
          <p className="text-sm text-gray-500">Manage medicines, stock, and suppliers</p>
        </div>
        {isAdmin && (
          <button
            onClick={openAdd}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl flex items-center space-x-2 transition-colors shadow-sm"
          >
            <FiPlus />
            <span className="font-medium">Add Medicine</span>
          </button>
        )}
      </div>

      {/* Search + Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by medicine name..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-3 flex-wrap">
          <select
            value={filterCat}
            onChange={e => setFilterCat(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2 text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">All Categories</option>
            {MEDICINE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2 text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">Stock Status</option>
            <option value="healthy">Healthy</option>
            <option value="low">Low</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                <th className="p-4 font-semibold">Medicine Name</th>
                <th className="p-4 font-semibold">Category</th>
                <th className="p-4 font-semibold">Form</th>
                <th className="p-4 font-semibold">Stock</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Batch No.</th>
                <th className="p-4 font-semibold">Expiry Date</th>
                <th className="p-4 font-semibold">Price</th>
                <th className="p-4 font-semibold">Supplier</th>
                {isAdmin && <th className="p-4 font-semibold text-center">Actions</th>}
              </tr>
            </thead>
            <tbody className="text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 10 : 9} className="p-10 text-center text-gray-400">
                    No medicines found
                  </td>
                </tr>
              ) : (
                filtered.map(med => {
                  const status = getStatusInfo(med.quantity);
                  return (
                    <tr key={med._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-medium text-gray-800">{med.name}</td>
                      <td className="p-4 text-gray-600">{med.category}</td>
                      <td className="p-4 text-gray-600">{med.form}</td>
                      <td className="p-4 font-bold text-gray-700">{med.quantity}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${status.className}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="p-4 text-gray-500 text-xs font-mono">{med.batchNumber}</td>
                      <td className="p-4 text-gray-600">
                        {new Date(med.expiryDate).toLocaleDateString('en-IN')}
                      </td>
                      <td className="p-4 text-gray-700">₹{med.price}</td>
                      <td className="p-4 text-gray-600">{med.supplier?.name || '—'}</td>
                      {isAdmin && (
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => openEdit(med)}
                              className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <FiEdit2 />
                            </button>
                            <button
                              onClick={() => handleDelete(med._id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>Showing {filtered.length} of {medicines.length} medicines</span>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">

            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800">
                {editItem ? 'Edit Medicine' : 'Add New Medicine'}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <FiX className="text-2xl" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[65vh] overflow-y-auto">

              {/* Name */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Medicine Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="e.g. Paracetamol 500mg"
                  className="w-full p-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-gray-600"
                >
                  <option value="">Select category</option>
                  {MEDICINE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Form */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Medicine Form *</label>
                <select
                  name="form"
                  value={form.form}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-gray-600"
                >
                  <option value="">Select form</option>
                  {MEDICINE_FORMS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>

              {/* Batch Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Batch Number *</label>
                <input
                  name="batchNumber"
                  value={form.batchNumber}
                  onChange={handleChange}
                  type="text"
                  placeholder="e.g. B-2024-001"
                  className="w-full p-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              {/* Expiry Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date *</label>
                <input
                  name="expiryDate"
                  value={form.expiryDate}
                  onChange={handleChange}
                  type="date"
                  className="w-full p-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-gray-600"
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                <input
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  type="number"
                  min="0"
                  placeholder="e.g. 100"
                  className="w-full p-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
                <input
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="e.g. 25.50"
                  className="w-full p-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              {/* Supplier */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Supplier *</label>
                <select
                  name="supplier"
                  value={form.supplier}
                  onChange={handleChange}
                  className="w-full p-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none text-gray-600"
                >
                  {suppliers.length > 0 ? (
                    <>
                      <option value="">Select supplier</option>
                      {suppliers.map(s => (
                        <option key={s._id} value={s._id}>{s.name}</option>
                      ))}
                    </>
                  ) : (
                    <option value="">No suppliers available</option>
                  )}
                </select>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-gray-50 flex justify-end gap-3 border-t border-gray-100">
              <button
                onClick={closeModal}
                className="px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-100 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 font-medium transition-colors shadow-sm disabled:opacity-60"
              >
                {loading ? 'Saving...' : editItem ? 'Save Changes' : 'Add Medicine'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;