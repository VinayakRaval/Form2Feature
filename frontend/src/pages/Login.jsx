import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  Mail, 
  Lock, 
  UserPlus, 
  LogIn, 
  Eye, 
  EyeOff, 
  HelpCircle 
} from "lucide-react";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Login Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");

      const res = await API.post("/auth/login", formData);

      // Save Token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Redirect
      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message || "Login Failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-950 via-green-900 to-emerald-950 flex items-center justify-center p-4 overflow-hidden relative select-none">
      
      {/* Background Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Structural Layout Container */}
      <div className="w-full max-w-md relative z-10">
        
        {/* Logo Header */}
        <div className="text-center mb-6 animate-in fade-in slide-in-from-top-6 duration-700 ease-out">
          <h1 className="text-4xl font-black text-white tracking-tight">
            Farm2Feature
          </h1>
          <p className="text-green-300/80 text-sm font-medium tracking-wide uppercase mt-1.5">
            Smart Agriculture Platform
          </p>
        </div>

        {/* Card Frame */}
        <div className="backdrop-blur-2xl bg-white/[0.07] border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] rounded-[36px] p-6 md:p-8 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out delay-100">
          
          {/* Heading Label */}
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Welcome Back
            </h2>
            <p className="text-green-200/60 text-xs mt-1">
              Sign in to continue farming smarter
            </p>
          </div>

          {/* Error Banner Container */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-3.5 rounded-2xl mb-4 text-xs font-semibold text-center animate-in shake duration-300">
              {error}
            </div>
          )}

          {/* Interactive Input Form Segment */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Input Element: Email Address */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-green-200/70">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-green-300/40 group-focus-within:text-amber-400 transition-colors pointer-events-none">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-4 rounded-2xl border border-white/10 bg-black/20 text-white placeholder:text-white/20 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10 transition duration-200 text-sm"
                />
              </div>
            </div>

            {/* Input Element: Password Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-green-200/70">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-green-300/40 group-focus-within:text-amber-400 transition-colors pointer-events-none">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-12 py-4 rounded-2xl border border-white/10 bg-black/20 text-white placeholder:text-white/20 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10 transition duration-200 text-sm"
                />
                {/* Interactive Visibility Toggle Button */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-green-300/40 hover:text-amber-400 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Login Control Button Triggers */}
            <div className="space-y-2 pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-2xl shadow-xl border font-black text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
                  loading
                    ? "bg-amber-500 text-green-950 border-amber-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-amber-400 to-amber-500 text-green-950 border-amber-300 hover:brightness-110 hover:scale-[1.01] active:scale-[0.99]"
                }`}
              >
                {loading ? (
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 border-2 border-green-950 border-t-transparent rounded-full animate-spin"></div>
                    <span>Logging In...</span>
                  </div>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>Secure Login</span>
                  </>
                )}
              </button>

              {/* Redesigned Isolated Forgot Password Navigation Trigger */}
              <Link
                to="/forgot-password"
                className="w-full bg-white/[0.02] border border-white/5 hover:bg-white/5 text-green-200/60 hover:text-amber-400 font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 text-xs uppercase tracking-wider transition-all duration-200"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Forgot Password?</span>
              </Link>
            </div>

          </form>

          {/* Section Divider Line Layout */}
          <div className="flex items-center my-5">
            <div className="flex-1 border-t border-white/10"></div>
            <span className="px-3 text-green-200/30 text-[10px] font-bold uppercase tracking-widest">
              OR
            </span>
            <div className="flex-1 border-t border-white/10"></div>
          </div>

          {/* Account Registration Redirect Area */}
          <div className="text-center">
            <p className="text-green-200/50 text-xs mb-3">
              Don't have an active account profile?
            </p>
            <Link
              to="/register"
              className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 text-xs uppercase tracking-wider transition-all duration-200 active:scale-[0.99]"
            >
              <UserPlus className="w-4 h-4 text-amber-400" />
              <span>Register New Account</span>
            </Link>
          </div>

        </div>

        {/* System Infrastructure Footer Statement */}
        <div className="text-center mt-6 text-green-200/40 text-xs tracking-wide animate-in fade-in duration-1000 delay-300">
          © 2026 Farm2Feature • AI Agriculture Initiative
        </div>

      </div>
    </div>
  );
}

export default Login;