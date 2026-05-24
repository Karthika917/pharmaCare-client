import React, { useState, useEffect } from 'react';
import { FiPackage, FiAlertTriangle, FiTrendingUp, FiDollarSign, FiRefreshCcw } from 'react-icons/fi';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import base_url from '../../Services/base_url';
import Returns from './Admin/Tabs/Returns';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = sessionStorage.getItem('token') || localStorage.getItem('token');
                
                const response = await fetch(`${base_url}/dashboard/analytics`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch analytics data.');
                }

                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[70vh] w-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-xl shadow-sm mb-6">
                <p className="font-bold text-lg mb-1">Error Loading Dashboard</p>
                <p className="text-sm">{error}</p>
            </div>
        );
    }

    if (!data) return null;

    const {
        dashboardSummary,
        dailySalesData,
        monthlyRevenueData,
        topSellingMedicines,
        lowStockQuickView,
        expiringSoon
    } = data;

    const statCards = [
        { title: 'Total Medicines', value: dashboardSummary.totalMedicines, icon: <FiPackage className="text-blue-500" />, bg: 'bg-blue-50' },
        { title: 'Low Stock Items', value: dashboardSummary.lowStockCount, icon: <FiAlertTriangle className="text-red-500" />, bg: 'bg-red-50' },
        { title: "Today's Sales", value: dashboardSummary.todaysSales, icon: <FiTrendingUp className="text-green-500" />, bg: 'bg-green-50' },
        { title: 'Revenue', value: `$${Number(dashboardSummary.revenue || 0).toFixed(2)}`, icon: <FiDollarSign className="text-yellow-500" />, bg: 'bg-yellow-50' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
                <p className="text-sm text-gray-500">Welcome back, Admin</p>
            </div>

            {/* Tab Navigation */}
            <div className="flex space-x-4 border-b border-gray-200 mb-6 pb-2">
                <button
                    onClick={() => setActiveTab('overview')}
                    className={`font-medium text-sm px-4 py-2 rounded-lg transition-colors ${
                        activeTab === 'overview' 
                            ? 'bg-teal-50 text-teal-700 border border-teal-100' 
                            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                >
                    <div className="flex items-center space-x-2">
                        <FiTrendingUp />
                        <span>Analytics Overview</span>
                    </div>
                </button>
                <button
                    onClick={() => setActiveTab('returns')}
                    className={`font-medium text-sm px-4 py-2 rounded-lg transition-colors ${
                        activeTab === 'returns' 
                            ? 'bg-teal-50 text-teal-700 border border-teal-100' 
                            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                >
                    <div className="flex items-center space-x-2">
                        <FiRefreshCcw />
                        <span>Return Requests</span>
                    </div>
                </button>
            </div>

            {activeTab === 'returns' ? (
                <Returns />
            ) : (
                <>
                    {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center space-x-4">
                        <div className={`p-4 rounded-xl ${stat.bg} text-2xl`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Daily Sales</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dailySalesData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                <Bar dataKey="sales" fill="#0d9488" radius={[4, 4, 0, 0]} barSize={30} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Revenue</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={monthlyRevenueData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Quick Views */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Selling</h3>
                    <div className="space-y-4">
                        {topSellingMedicines.length > 0 ? topSellingMedicines.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                                <span className="text-sm font-medium text-gray-700">{item.name}</span>
                                <span className="text-sm font-bold text-teal-600">{item.sold} units</span>
                            </div>
                        )) : <p className="text-sm text-gray-500">No data available.</p>}
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Low Stock</h3>
                    <div className="space-y-4">
                        {lowStockQuickView.length > 0 ? lowStockQuickView.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                                <span className="text-sm font-medium text-gray-700">{item.name}</span>
                                <span className="text-xs bg-red-100 text-red-700 py-1 px-2 rounded-lg font-bold">{item.stock} left</span>
                            </div>
                        )) : <p className="text-sm text-gray-500">All stocks are optimal.</p>}
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Expiring Soon</h3>
                    <div className="space-y-4">
                        {expiringSoon.length > 0 ? expiringSoon.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                                <span className="text-sm font-medium text-gray-700">{item.name}</span>
                                <span className="text-xs bg-yellow-100 text-yellow-700 py-1 px-2 rounded-lg font-bold">{item.expiryDate}</span>
                            </div>
                        )) : <p className="text-sm text-gray-500">No expiring items.</p>}
                    </div>
                </div>
            </div>
            </>
            )}
        </div>
    );
};

export default Dashboard;
