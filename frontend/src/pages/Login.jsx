import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {

    const { login } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await login(formData.username, formData.password);
            navigate('/dashboard');

        } catch (error) {
            setError(
                error.response?.data?.detail ||
                'Invalid username or password.'
            );
        }
    };

    return (
        <div className="auth-container">

            <form className="auth-card" onSubmit={handleSubmit}>

                <h1>Welcome Back</h1>
                <p>Login to your Business Automation Platform</p>

                {error && <div className="error-message">{error}</div>}

                <label>Username</label>

                <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter username"
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                />

                <button type="submit">Login</button>

                <p className="auth-link">
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>

            </form>

        </div>
    );
}

export default Login;