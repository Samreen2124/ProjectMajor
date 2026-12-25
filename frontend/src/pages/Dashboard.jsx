import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

function Dashboard() {

    const { user, logout } = useAuth();

    const dashboardDetails = {
        ADMIN: {
            title: 'Admin Dashboard',
            description: 'Manage users, roles and business automation agents.',
        },

        HR: {
            title: 'HR Dashboard',
            description: 'Access HR and resume screening automation.',
        },

        FINANCE: {
            title: 'Finance Dashboard',
            description: 'Access invoice and financial document processing.',
        },

        IT: {
            title: 'IT Helpdesk Dashboard',
            description: 'Manage IT support requests and helpdesk automation.',
        },

        EMPLOYEE: {
            title: 'Employee Dashboard',
            description: 'Access available business automation services.',
        },
    };

    const details = dashboardDetails[user.role];

    const handleLogout = async () => {
        await logout();
        window.location.href = '/login';
    };

    return (
        <div className="dashboard-container">

            <nav className="dashboard-navbar">
                <h2>Business Automation Platform</h2>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </nav>

            <div className="dashboard-content">

                <h1>{details.title}</h1>

                <p>Welcome, {user.first_name || user.username}!</p>

                <div className="dashboard-card">
                    <h3>Your Account Details</h3>

                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Role:</strong> {user.role}</p>
                </div>

                <div className="dashboard-card">
                    <h3>Available Services</h3>
                    <p>{details.description}</p>
                </div>

                {/* Show this section only to ADMIN users */}
                {user.role === 'ADMIN' && (
                    <div className="dashboard-card">
                        <h3>Admin Controls</h3>

                        <p>Manage registered users and their access permissions.</p>

                        <Link to="/admin/users">
                            <button>
                                Admin User Management
                            </button>
                        </Link>
                    </div>
                )}

            </div>

        </div>
    );
}

export default Dashboard;