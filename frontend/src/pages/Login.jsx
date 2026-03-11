import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDetails } from "../Context/userContext";
import axios from "axios";
import { toast } from "react-toastify";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";

// Change this to your actual API URL
export const AppUrl = import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";

const Login = () => {
    const navigate = useNavigate();
    const { setUser } = useDetails();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            toast.error("All fields are required");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${AppUrl}/auth/login`, { email, password }, { withCredentials: true });

            setUser(res.data.user || { email, name: "User" }); // Based on your backend response
            toast.success("Login successful ✅");
            navigate("/");
        } catch (err) {
            toast.error(err.response?.data?.message || "Login failed ❌");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    /* ============ GOOGLE LOGIN ============ */
    const handleGoogleLogin = async () => {
        setGoogleLoading(true);
        try {
            const result = await signInWithPopup(auth, provider);
            const { displayName, email: googleEmail, photoURL, uid } = result.user;

            const res = await axios.post(
                `${AppUrl}/auth/google`,
                { name: displayName, email: googleEmail, photoURL, googleId: uid },
                { withCredentials: true }
            );

            setUser(res.data.user);
            toast.success("Logged in with Google ✅");
            navigate("/");
        } catch (error) {
            console.error("Google login error:", error);
            toast.error(error?.response?.data?.message || "Google login failed");
        } finally {
            setGoogleLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-6 relative overflow-hidden">
            <div className="grid-bg opacity-20 pointer-events-none" />
            <div className="glow-spot opacity-10 pointer-events-none" />

            <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl p-8 relative z-10 backdrop-blur-sm">
                <h2 className="text-2xl font-bold text-center text-foreground mb-2">
                    Welcome Back
                </h2>
                <p className="text-center text-muted-foreground mb-8 text-sm">
                    Login to your WA-SAAS account
                </p>

                {/* Google Login Button */}
                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={googleLoading}
                    className="w-full flex items-center justify-center gap-3 py-2.5 px-4 mb-5 border border-border rounded-lg bg-card hover:bg-secondary transition-all text-sm font-medium text-foreground disabled:opacity-60"
                >
                    <img
                        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                        alt="Google"
                        className="w-5 h-5"
                    />
                    {googleLoading ? "Signing in..." : "Continue with Google"}
                </button>

                {/* Divider */}
                <div className="flex items-center gap-3 mb-5">
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-xs text-muted-foreground">or login with email</span>
                    <div className="flex-1 h-px bg-border" />
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="input"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="input"
                        />
                    </div>

                    <div className="text-right">
                        <span className="text-sm text-primary font-medium hover:underline cursor-pointer">
                            Forgot password?
                        </span>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-3"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="text-sm text-center text-muted-foreground mt-6">
                    Don’t have an account?
                    <span
                        className="text-primary font-bold cursor-pointer ml-1 hover:underline"
                        onClick={() => navigate("/signup")}
                    >
                        Sign up
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;
