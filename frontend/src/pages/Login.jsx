import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import { Loader2, CheckCircle2, Zap } from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate("/dashboard");
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0ea5e9]/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-8 shadow-2xl">
          {/* Logo/Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#0ea5e9] to-[#0284c7] rounded-2xl mb-4 shadow-lg shadow-[#0ea5e9]/50">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#38bdf8] to-[#0284c7] bg-clip-text text-transparent">
              Welcome Back
            </h1>
            <p className="text-[#94a3b8] mt-2">
              Sign in to continue your journey
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-[#cbd5e1] text-sm font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className=" w-full bg-[#1e293b]/50 border border-[#334155] rounded-xl px-4 py-3 text-[#f1f5f9] placeholder-[#f8fafc]0 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] transition-all duration-300 "
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-[#0284c7] to-[#0ea5e9] hover:from-[#0369a1] hover:to-[#0284c7] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#0ea5e9]/50 disabled:opacity-50 disabled:cursor-not-allowed w-full flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#94a3b8]">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-[#38bdf8] hover:text-[#7dd3fc] font-semibold transition-colors"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-4">
            <div className="text-[#38bdf8] font-bold text-lg">Fast</div>
            <div className="text-[#f8fafc]0 text-xs">Lightning Speed</div>
          </div>
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-4">
            <div className="text-[#38bdf8] font-bold text-lg">Secure</div>
            <div className="text-[#f8fafc]0 text-xs">Bank-Level</div>
          </div>
          <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-[#334155]/50 rounded-2xl p-4">
            <div className="text-[#38bdf8] font-bold text-lg">Modern</div>
            <div className="text-[#f8fafc]0 text-xs">Web3 Ready</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
