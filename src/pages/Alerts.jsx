import React, { useState, useEffect } from 'react';
import { FiAlertTriangle, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import base_url from '../../Services/base_url';

const AlertsPage = () => {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const token = sessionStorage.getItem('token') || localStorage.getItem('token');
                const response = await fetch(`${base_url}/alerts/live`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                
                if (!response.ok) throw new Error('Failed to fetch live alerts');
                const data = await response.json();
                setAlerts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAlerts();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[70vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl shadow-sm mb-6">
                <p className="font-bold text-lg mb-1">Error Loading Alerts</p>
                <p className="text-sm">{error}</p>
            </div>
        );
    }

    if (alerts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[70vh]">
                <div className="bg-green-100 p-6 rounded-full text-green-600 mb-4">
                    <FiCheckCircle className="text-6xl" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">No Alerts Found</h2>
                <p className="text-gray-500">All stocks and expirations are within healthy limits.</p>
            </div>
        );
    }

    const stockAlerts = alerts.filter(a => a.type === 'LOW_STOCK');
    const expiryAlerts = alerts.filter(a => a.type === 'EXPIRY');

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">System Alerts</h2>
                <p className="text-sm text-gray-500">Action required on the following items</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Stock Alerts Section */}
                <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Stock Alerts</h3>
                    <div className="space-y-4">
                        {stockAlerts.length > 0 ? stockAlerts.map((alert, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 rounded-xl border bg-white shadow-sm">
                                <div className="flex items-center">
                                    <div className={`mr-4 p-2 rounded-full ${alert.severity === 'critical' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                        {alert.severity === 'critical' ? <FiAlertCircle className="text-xl" /> : <FiAlertTriangle className="text-xl" />}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800">{alert.name}</p>
                                        <p className="text-sm text-gray-500">{alert.message}</p>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${alert.severity === 'critical' ? 'bg-red-600 text-white' : 'bg-yellow-500 text-white'}`}>
                                    {alert.quantity} Left
                                </span>
                            </div>
                        )) : <p className="text-sm text-gray-500">No stock alerts.</p>}
                    </div>
                </div>

                {/* Expiry Alerts Section */}
                <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Expiry Alerts</h3>
                    <div className="space-y-4">
                        {expiryAlerts.length > 0 ? expiryAlerts.map((alert, idx) => (
                            <div key={idx} className={`flex items-center justify-between p-4 rounded-xl border-l-4 bg-white shadow-sm ${alert.severity === 'critical' ? 'border-l-red-600' : 'border-l-yellow-500'}`}>
                                <div className="flex items-center">
                                    <div className={`mr-4 p-2 rounded-full ${alert.severity === 'critical' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                        {alert.severity === 'critical' ? <FiAlertCircle className="text-xl" /> : <FiAlertTriangle className="text-xl" />}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800">{alert.name}</p>
                                        <p className="text-sm text-gray-500">{alert.message}</p>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-md text-xs font-bold border ${alert.severity === 'critical' ? 'border-red-600 text-red-600 bg-red-50' : 'border-yellow-500 text-yellow-600 bg-yellow-50'}`}>
                                    {alert.expiryDate}
                                </span>
                            </div>
                        )) : <p className="text-sm text-gray-500">No expiry alerts.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlertsPage;
