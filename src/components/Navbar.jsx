import React, { useState, useEffect } from 'react';
import { FiSearch, FiBell, FiSettings, FiLogOut } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import base_url from '../../Services/base_url';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const role = user?.role;
    const [alertCount, setAlertCount] = useState(0);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    useEffect(() => {
        const fetchAlertCount = async () => {
            try {
                const token = sessionStorage.getItem('token') || localStorage.getItem('token');
                const response = await fetch(`${base_url}/alerts/count`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setAlertCount(data.count);
                }
            } catch (error) {
                console.error("Failed to fetch alert count:", error);
            }
        };

        fetchAlertCount(); // Initial fetch
        const interval = setInterval(fetchAlertCount, 30000); // Poll every 30s
        
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
            <div className="flex items-center bg-gray-50 rounded-xl px-4 py-2 w-96 border border-gray-100 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-100 transition-all">
                <FiSearch className="text-gray-400 mr-2" />
                <input
                    type="text"
                    placeholder="Search medicines, batches, bills..."
                    className="bg-transparent border-none outline-none w-full text-sm placeholder-gray-400"
                />
            </div>

            <div className="flex items-center space-x-6">
                <Link to="/alerts" className="relative p-2 text-gray-500 hover:text-teal-600 transition-colors">
                    <FiBell className="text-2xl" />
                    {alertCount > 0 && (
                        <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white">
                            {alertCount > 99 ? '99+' : alertCount}
                        </span>
                    )}
                </Link>
                <button className="p-2 text-gray-500 hover:text-teal-600 transition-colors">
                    <FiSettings className="text-xl" />
                </button>

                {/* User Info & Logout Section */}
                <div className="flex items-center space-x-4 border-l border-gray-100 pl-6">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold shadow-sm">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div className="hidden md:block">
                            <p className="text-sm font-bold text-gray-800 leading-tight">{user?.name}</p>
                            <p className="text-[11px] text-teal-600 font-bold uppercase tracking-wider">{role}</p>
                        </div>
                    </div>
                    
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 p-2.5 text-black-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200"
                      title="Logout">
                      <FiLogOut className="text-xl" />
                     <span className="text-sm font-medium">Logout</span>
                       </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;

