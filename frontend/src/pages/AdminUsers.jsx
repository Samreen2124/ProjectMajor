import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const roles = ['ADMIN', 'HR', 'FINANCE', 'IT', 'EMPLOYEE'];

function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Fetch all registered users
    const fetchUsers = async () => {
        try {
            const response = await api.get('auth/admin/users/');
            setUsers(response.data);
            setError('');
        } catch (err) {
            setError(
                err.response?.data?.detail || 'Unable to load users.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Update role or account status locally
    const handleChange = (id, field, value) => {
        setUsers((previousUsers) =>
            previousUsers.map((user) =>
                user.id === id
                    ? { ...user, [field]: value }
                    : user
            )
        );
    };

    // Save user changes to Django backend
    const saveChanges = async (user) => {
        try {
            setMessage('');
            setError('');

            await api.patch(`auth/admin/users/${user.id}/`, {
                role: user.role,
                is_active: user.is_active,
            });

            setMessage(`Updated ${user.username} successfully!`);

            await fetchUsers();
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                JSON.stringify(err.response?.data) ||
                'Unable to update user.'
            );
        }
    };

    if (loading) {
        return <h2>Loading users...</h2>;
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1>Admin User Management</h1>
                <Link to="/dashboard" style={styles.backButton}>
                    Back to Dashboard
                </Link>
            </div>

            <p>Manage registered users and their access permissions.</p>

            {message && <p style={styles.success}>{message}</p>}
            {error && <p style={styles.error}>{error}</p>}

            <div style={styles.tableWrapper}>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>

                                <td>
                                    <select
                                        value={user.role}
                                        onChange={(e) =>
                                            handleChange(
                                                user.id,
                                                'role',
                                                e.target.value
                                            )
                                        }
                                    >
                                        {roles.map((role) => (
                                            <option key={role} value={role}>
                                                {role}
                                            </option>
                                        ))}
                                    </select>
                                </td>

                                <td>
                                    <select
                                        value={user.is_active ? 'true' : 'false'}
                                        onChange={(e) =>
                                            handleChange(
                                                user.id,
                                                'is_active',
                                                e.target.value === 'true'
                                            )
                                        }
                                    >
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>
                                    </select>
                                </td>

                                <td>
                                    <button
                                        onClick={() => saveChanges(user)}
                                        style={styles.saveButton}
                                    >
                                        Save
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {users.length === 0 && <p>No users found.</p>}
        </div>
    );
}

const styles = {
    container: {
        padding: '30px',
        fontFamily: 'Arial, sans-serif',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px',
    },
    backButton: {
        padding: '10px 16px',
        backgroundColor: '#2563eb',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '6px',
    },
    tableWrapper: {
        overflowX: 'auto',
        marginTop: '25px',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
    },
    saveButton: {
        padding: '8px 15px',
        backgroundColor: '#15803d',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    },
    success: {
        color: 'green',
    },
    error: {
        color: 'red',
    },
};

export default AdminUsers;