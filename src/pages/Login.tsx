import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from '../components/ui/Button.tsx';
import { Input } from '../components/ui/Input.tsx';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulasi loading 1 detik agar transisi smooth
    setTimeout(() => {
      setIsLoading(false);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-indigo-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative - Efek Cahaya Blur */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[120px] opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600 rounded-full blur-[120px] opacity-20 translate-x-1/2 translate-y-1/2"></div>

      {/* Main Login Card */}
      <div className="bg-white w-full max-w-[440px] rounded-[40px] p-10 md:p-12 shadow-2xl relative z-10 border border-gray-100">
        <div className="text-center mb-10">
          <div className="inline-block p-4 bg-indigo-50 rounded-3xl mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-indigo-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">
            EventGate
          </h2>
          <p className="text-sm text-gray-400 font-medium mt-2">
            Welcome back! Please enter your details.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <Input
            label="Email Address"
            type="email"
            placeholder="kiki@example.com"
            required
            autoComplete="email"
          />

          <div className="space-y-2">
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
            <div className="flex justify-end">
              <button
                type="button"
                className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 uppercase tracking-widest transition-all"
              >
                Forgot Password?
              </button>
            </div>
          </div>

          <div className="pt-4">
            <Button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 text-xs uppercase tracking-[0.2em] font-black shadow-indigo-200 ${isLoading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {isLoading ? "Verifying..." : "Sign In"}
            </Button>
          </div>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-50 text-center">
          <p className="text-sm text-gray-500 font-medium">
            New to EventGate?{" "}
            <Link
              to="/register"
              className="text-indigo-600 font-black hover:underline underline-offset-4 decoration-2"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
