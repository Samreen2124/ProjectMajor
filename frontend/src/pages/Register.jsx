import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Register() {

    const { register } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        first_name: '',
        last_name: '',
        password: '',
        password2: '',
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        try {
            await register(formData);

            setSuccess('Registration successful! Please login.');

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (error) {
            const data = error.response?.data;

            if (data && typeof data === 'object') {
                setError(
                    Object.entries(data)
                        .map(([field, messages]) =>
                            `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`
                        )
                        .join(' | ')
                );
            } else {
                setError('Registration failed. Please try again.');
            }
        }
    };

    return (
        <div className="auth-container">

            <form className="auth-card" onSubmit={handleSubmit}>

                <h1>Create Account</h1>
                <p>Join the Business Automation Platform</p>

                {error && <div className="error-message">{error}</div>}

                {success && <div className="success-message">{success}</div>}

                <label>Username</label>
                <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>First Name</label>
                <input
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                />

                <label>Last Name</label>
                <input
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                />

                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <label>Confirm Password</label>
                <input
                    type="password"
                    name="password2"
                    value={formData.password2}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Register</button>

                <p className="auth-link">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </form>

        </div>
    );
}

export default Register;