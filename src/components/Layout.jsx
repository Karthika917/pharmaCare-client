import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
    const { user } = useAuth();
    const isLoggedIn = !!user;


    return (
        <div className="flex min-h-screen bg-gray-50 font-sans text-gray-800">
            <Sidebar />
            <div className={`flex flex-col flex-1 ${isLoggedIn ? 'pl-64' : 'pl-0'}`}>
                {isLoggedIn && <Navbar />}
                <main className={`flex-1 overflow-y-auto ${isLoggedIn ? 'p-8' : 'p-0'}`}>
                    <div className={isLoggedIn ? 'max-w-7xl mx-auto w-full' : ''}>
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;

