import { NavLink } from 'react-router-dom';
import {
  FiHome,
  FiBox,
  FiShoppingCart,
  FiBell,
  FiFileText,
  FiUsers,
  FiRefreshCcw
} from 'react-icons/fi';
import { MdLocalPharmacy } from 'react-icons/md';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();

  
  if (!user) return null;

  const role = user.role;

  const menuConfig = {
    admin: [
      { name: 'Dashboard', path: '/dashboard', icon: <FiHome /> },
      { name: 'Inventory', path: '/inventory', icon: <FiBox /> },
      { name: 'Billing', path: '/billing', icon: <FiShoppingCart /> },
      { name: 'Sales History', path: '/sales', icon: <FiFileText /> },
      // { name: 'Return Requests', path: '/returns', icon: <FiRefreshCcw /> },
      { name: 'Alerts', path: '/alerts', icon: <FiBell /> },
      { name: 'User Management', path: '/users', icon: <FiUsers /> },
    ],
    pharmacist: [
      { name: 'Billing', path: '/billing', icon: <FiShoppingCart /> },
      { name: 'Inventory (View Only)', path: '/inventory', icon: <FiBox /> },
      { name: 'Sales', path: '/sales', icon: <FiFileText /> },
    ],
  };

  const navItems = menuConfig[role] || [];

  return (
    <div className="flex flex-col w-64 bg-teal-900 text-white h-screen fixed top-0 left-0 z-40 shadow-xl border-r border-teal-800">
      
      {/* Brand Logo */}
      <div className="flex items-center px-6 h-20 border-b border-teal-800/50 bg-teal-950/20">
        <MdLocalPharmacy className="text-3xl text-teal-400 mr-3" />
        <h1 className="text-xl font-bold tracking-tight">PharmaSmart</h1>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-6 px-4 overflow-y-auto">
        <nav className="flex flex-col space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-teal-500 text-white shadow-lg shadow-teal-900/50 font-semibold'
                    : 'text-teal-300 hover:bg-teal-800/40 hover:text-white'
                }`
              }
            >
              <span className="text-xl mr-3 transition-transform duration-200 group-hover:scale-110">
                {item.icon}
              </span>
              <span className="text-[15px]">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;