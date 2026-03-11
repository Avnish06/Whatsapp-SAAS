import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { AppUrl } from "./Login";
import { useDetails } from "../Context/userContext";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";

const Signup = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [phoneno, setPhonenumber] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    const { setUser } = useDetails();
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();

        if (!username || !email || !phoneno || !password) {
            toast.error("All fields are required");
            return;
        }

        if (phoneno.length < 10) {
            toast.error("Enter a valid phone number");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${AppUrl}/auth/signup`, {
                username,
                email,
                phoneno,
                password,
            }, { withCredentials: true });

            toast.success("Signed up successfully 🎉");
            setUser(res.data.user);
            navigate("/");
        } catch (error) {
            toast.error(error.response?.data?.message || "Signup failed");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    /* ============ GOOGLE SIGNUP ============ */
    const handleGoogleSignup = async () => {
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
            toast.success("Signed in with Google 🎉");
            navigate("/");
        } catch (error) {
            console.error("Google signup error:", error);
            toast.error(error?.response?.data?.message || "Google sign-in failed");
        } finally {
            setGoogleLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 relative overflow-hidden">
            <div className="grid-bg opacity-20 pointer-events-none" />
            <div className="glow-spot opacity-10 pointer-events-none" />

            <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl p-8 relative z-10 backdrop-blur-sm">
                <h2 className="text-2xl font-bold text-center text-foreground mb-6">
                    Create an Account
                </h2>

                {/* Google Sign-Up Button */}
                <button
                    type="button"
                    onClick={handleGoogleSignup}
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
                    <span className="text-xs text-muted-foreground">or sign up with email</span>
                    <div className="flex-1 h-px bg-border" />
                </div>

                <form className="space-y-5" onSubmit={handleSignup}>
                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
                            className="input"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="input"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            value={phoneno}
                            onChange={(e) => setPhonenumber(e.target.value.replace(/\D/g, ""))}
                            placeholder="Enter your phone number"
                            className="input"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="input"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-3"
                    >
                        {loading ? "Creating Account..." : "Sign Up"}
                    </button>
                </form>

                <p className="text-sm text-center text-muted-foreground mt-6">
                    Already have an account?
                    <span
                        className="text-primary font-bold cursor-pointer ml-1 hover:underline"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Signup;
