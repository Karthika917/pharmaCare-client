import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Billing from './pages/Billing';
import Alerts from './pages/Alerts';
import Sales from './pages/Sales';
import Users from './pages/Users';
import Returns from './pages/Admin/Tabs/Returns';
import PrivateRoute from './routes/PrivateRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route element={<Login />} path='/login' />

          {/* ADMIN ONLY */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/alerts"
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <Alerts />
              </PrivateRoute>
            }
          />

          <Route
            path="/users"
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <Users />
              </PrivateRoute>
            }
          />

          <Route
            path="/returns"
            element={
              <PrivateRoute allowedRoles={['admin']}>
                <Returns />
              </PrivateRoute>
            }
          />

          {/* BOTH */}
          <Route
            path="/inventory"
            element={
              <PrivateRoute allowedRoles={['admin', 'pharmacist']}>
                <Inventory />
              </PrivateRoute>
            }
          />

          <Route
            path="/billing"
            element={
              <PrivateRoute allowedRoles={['admin', 'pharmacist']}>
                <Billing />
              </PrivateRoute>
            }
          />

          <Route
            path="/sales"
            element={
              <PrivateRoute allowedRoles={['admin', 'pharmacist']}>
                <Sales />
              </PrivateRoute>
            }
          />
        </Route>
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
