import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminUsers from './pages/AdminUsers';

import ProtectedRoute from './components/ProtectedRoute';

import './App.css';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>

                    <Route path="/" element={<Navigate to="/login" />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/register" element={<Register />} />

                    {/* All authenticated users */}
                    <Route element={<ProtectedRoute />}>
                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />
                    </Route>

                    {/* Only ADMIN can access user management */}
                    <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
                        <Route
                            path="/admin/users"
                            element={<AdminUsers />}
                        />
                    </Route>

                    <Route path="*" element={<Navigate to="/login" />} />

                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;