import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  Mail, 
  Lock, 
  User, 
  Phone, 
  UserPlus, 
  ArrowLeft,
  Eye,
  EyeOff
} from "lucide-react";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await API.post("/auth/register", formData);

      setSuccess("Registration Successful");
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message || "Registration Failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-green-950 via-green-900 to-emerald-950 flex items-center justify-center p-4 overflow-hidden fixed inset-0 select-none">
      
      {/* Background Decorative Radial Flares */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Structural Containment Unit */}
      <div className="w-full max-w-md z-10 flex flex-col justify-center">
        
        {/* BRAND BANNERS */}
        <div className="text-center mb-5 animate-in fade-in slide-in-from-top-6 duration-700 ease-out">
          <h1 className="text-4xl font-black text-white tracking-tight leading-none">
            Farm2Feature
          </h1>
          <p className="text-green-300/60 text-xs font-semibold tracking-wide uppercase mt-1.5">
            Smart Agriculture Platform
          </p>
        </div>

        {/* ULTRA PREMIUM GLASS CARD */}
        <div className="backdrop-blur-2xl bg-white/[0.06] border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] rounded-[32px] p-5 md:p-6 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out delay-100">
          
          <div className="mb-4 text-center">
            <h2 className="text-xl font-bold text-white tracking-tight">
              Create Account
            </h2>
            <p className="text-green-200/50 text-[11px] mt-0.5">
              Join the AI farming revolution
            </p>
          </div>

          {/* Form Status Notifications */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-2.5 rounded-xl mb-3 text-xs font-semibold text-center animate-in shake duration-300">
              {error}
            </div>
          )}

          {/* Success Banner */}
          {success && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 p-2.5 rounded-xl mb-3 text-xs font-semibold text-center animate-in fade-in">
              {success}
            </div>
          )}

          {/* Registration Input Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-3">
            
            {/* Full Name Input */}
            <InputField
              icon={<User className="w-4 h-4" />}
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />

            {/* Email Address Input */}
            <InputField
              icon={<Mail className="w-4 h-4" />}
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />

            {/* Phone Identity Input */}
            <InputField
              icon={<Phone className="w-4 h-4" />}
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />

            {/* Password Verification Matrix with Show Eye Toggle */}
            <div className="relative group">
              <InputField
                icon={<Lock className="w-4 h-4" />}
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create Password"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-green-300/40 hover:text-amber-400 change-colors transition-colors z-20"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Confirm Password Verification Matrix with Show Eye Toggle */}
            <div className="relative group">
              <InputField
                icon={<Lock className="w-4 h-4" />}
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-green-300/40 hover:text-amber-400 change-colors transition-colors z-20"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Submit Action Progress Trigger CTA */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full mt-1 relative overflow-hidden font-bold py-3.5 rounded-2xl shadow-xl border transition-all duration-300 flex items-center justify-center text-xs uppercase tracking-wider ${
                loading
                  ? "bg-amber-500 text-green-950 border-amber-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-amber-400 to-amber-500 text-green-950 border-amber-300 hover:brightness-110 hover:scale-[1.01] active:scale-[0.99]"
              }`}
            >
              {loading ? (
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 border-2 border-green-950 border-t-transparent rounded-full animate-spin" />
                  <span className="font-black">Generating Profile...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 font-black">
                  <UserPlus className="w-4 h-4" />
                  <span>Register Now</span>
                </div>
              )}
            </button>
          </form>

          {/* Section Divider Line Layout */}
          <div className="flex items-center my-3.5">
            <div className="flex-1 border-t border-white/10"></div>
            <span className="px-3 text-green-200/30 text-[10px] font-bold uppercase tracking-widest">
              OR
            </span>
            <div className="flex-1 border-t border-white/10"></div>
          </div>

          {/* Form Routing Redirect Links */}
          <Link
            to="/"
            className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2 text-xs uppercase tracking-wider transition-all duration-200 active:scale-[0.99]"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span>Back To Login</span>
          </Link>

        </div>

        {/* GLOBAL SYSTEM INFRASTRUCTURE BRANDING FOOTER */}
        <div className="text-center mt-4 text-green-200/30 text-[11px] tracking-wide animate-in fade-in duration-1000 delay-300">
          © 2026 Farm2Feature • AI Agriculture Initiative
        </div>

      </div>
    </div>
  );
}

function InputField({
  icon,
  type,
  name,
  placeholder,
  value,
  onChange
}) {
  return (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-green-300/40 group-focus-within:text-amber-400 transition-colors pointer-events-none z-10">
        {icon}
      </div>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="w-full pl-11 pr-12 py-3.5 rounded-2xl border border-white/10 bg-black/20 text-white text-sm outline-none placeholder:text-white/20 focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10 transition-all duration-200"
      />
    </div>
  );
}

export default Register;