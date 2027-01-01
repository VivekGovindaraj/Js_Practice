import { useState } from "react";
import { loginUser } from "../../services/authService";

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await loginUser(formData);

            console.log("Login successful:", response);

        } catch (error) {
            setError(
                error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

return (
    <div className="login-page">
        <div className="login-card">
            <div className="login-brand">
                <div className="login-brand-logo">C</div>
                <span className="login-brand-name">CreatorIQ</span>
            </div>

            <h2 className="login-heading">Welcome back</h2>
            <p className="login-subtitle">
                Sign in to continue to your creator dashboard.
            </p>

            <form onSubmit={handleSubmit}>
                <div className="login-form-group">
                    <label>Email address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="login-form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {error && <p className="login-error">{error}</p>}

                <button
                    type="submit"
                    className="login-submit-btn"
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Sign In"}
                </button>
            </form>
        </div>
    </div>
)
}

export default Login;