import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdLocalPharmacy, MdSecurity } from 'react-icons/md';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import { loginApi } from '../../Services/allApi';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        if (!email || !password) {
            alert("Please enter all fields");
            setIsLoading(false);
            return;
        }

        try {
            const result = await loginApi({ email, password });
            if (result?.token) {
                // Reactive state update
                login(result.user, result.token);

                if (result.user.role === 'admin') {
                    navigate('/dashboard');
                } else {
                    navigate('/billing');
                }
            } else {
                alert(result?.message || "Login failed");
            }
        } catch (error) {
            alert("An error occurred during login");
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="min-h-screen bg-[#f8faf9] flex items-center justify-center font-sans">
            {/* Split Screen Layout */}
            <div className="flex w-full max-w-[1100px] h-[650px] bg-white rounded-[32px] overflow-hidden shadow-[0_20px_80px_-15px_rgba(15,110,86,0.15)] border border-teal-100/50">
                
                {/* Left Side: Branding & Info */}
                <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-[#04342c] via-[#0f6e56] to-[#085041] p-12 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-teal-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                    
                    <div className="relative z-10">
                        <div className="flex items-center space-x-3 mb-10">
                            <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-xl border border-white/20">
                                <MdLocalPharmacy className="text-3xl text-teal-400" />
                            </div>
                            <span className="text-2xl font-black tracking-tight">PharmaSmart</span>
                        </div>
                        
                        <h2 className="text-4xl font-bold leading-tight mb-6">
                            Simplifying <span className="text-teal-400 text-shadow-glow">Pharmacy</span> Management for the Future.
                        </h2>
                        <p className="text-teal-100/70 text-lg leading-relaxed">
                            A unified platform for inventory, billing, and real-time analytics designed for modern healthcare.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center space-x-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm">
                        <div className="bg-teal-400/20 p-2 rounded-lg">
                            <MdSecurity className="text-2xl text-teal-300" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-white">Secure Access</p>
                            <p className="text-xs text-teal-100/60">Enterprise-grade encryption for your data.</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Login Form */}
                <div className="w-full lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center bg-white">
                    <div className="mb-10">
                        <h3 className="text-3xl font-extrabold text-gray-900 mb-2">Welcome Back</h3>
                        <p className="text-gray-500">Please enter your credentials to access your dashboard.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email Address</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FiMail className="text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-[18px] text-gray-900 text-sm focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 focus:bg-white transition-all outline-none"
                                    placeholder="admin@pharmasmart.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <FiLock className="text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-[18px] text-gray-900 text-sm focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 focus:bg-white transition-all outline-none"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between ml-1">
                            <label className="flex items-center text-sm text-gray-600 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500" />
                                <span className="ml-2">Remember me</span>
                            </label>
                            <a href="#" className="text-sm font-bold text-teal-600 hover:text-teal-700 transition-colors">Forgot password?</a>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative w-full flex items-center justify-center py-4 px-6 border border-transparent text-sm font-black rounded-[18px] text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all duration-200 shadow-lg shadow-teal-600/30 disabled:opacity-70"
                        >
                            {isLoading ? 'Signing In...' : (
                                <>
                                    <span>Login</span>
                                    <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-sm text-gray-500 font-medium">
                        Access is managed by administrators.
                            <a href="#" className="ml-1 text-teal-600 font-bold hover:underline"> Please contact the admin to create an account.</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

