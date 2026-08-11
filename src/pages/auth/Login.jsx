import {useState} from "react";
import {useNavigate} from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("Invalid email or password");
        try {
            await signInWithEmailAndPassword(auth, email, password);
           if (email === "testverifier@seacred.com") {
            navigate("/verifier-dashboard");
           } else if (email === "testadmin@seacred.com") {
            navigate("/admin-dashboard");
           }else {
            navigate("/dashboard");
           }
        }catch (err) {
            setError("Invalid email or password")
        }
        };
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900">
            <form 
            onSubmit={handleLogin}
            className="bg-white p-8 rounded-lg shadow-md w-80">
                <h1 className="text-2xl font-bold mb-6 text-center">Seacred Login</h1>

                {error && (
                    <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
                )}

                <input 
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border p-2 rounded mb-4"
                required
                />
                <input 
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border p-2 rounded mb-4"
                required 
                />

                <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                    Log In 
                </button>
            </form>
        </div>
    );
}

export default Login;