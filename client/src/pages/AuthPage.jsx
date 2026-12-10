//! login/registration page

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "../components/common/Loading";

//! REUSABLE/HELPER INPUT COMPONENT
const Input = ({
  label,
  value,
  placeholder,
  type = "text",
  onChange,
  required = true,
}) => {
  return (
    <div>
      <label
        htmlFor=""
        className="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(evt) => onChange(evt.target.value)}
        placeholder={placeholder}
        required={required}
        className="auth-input"
      />
    </div>
  );
};

//! MAIN COMPONENT
function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rememberMe: true,
  });

  const navigate = useNavigate();

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    navigate("/");
    // TODO
  };

  return (
    <div className="w-full bg-white h-screen rounded-[30px] sm:rounded-[30px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-160 lg:min-h-180">
      {/* HERO-SECTION - LEFT SIDE */}
      <div className="relative lg:col-span-6 p-2 sm:p-3 flex flex-col">
        <div className="relative size-full rounded-[26px] sm:rounded-4xl overflow-hidden flex flex-col justify-between p-8 sm:p-12 text-white bg-black">
          <img
            src="/login_ribbon.png"
            alt="Fluid Neon Art"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/60 to-black" />
          <div className="relative z-10 mt-auto pt-24 sm:pt-32">
            <h2 className="text-4xl sm:text-5xl lg:text-5xl font-medium">
              My Photo-Vault
            </h2>
            <p className="text-xs sm:text-sm text-white/80 loading-relaxed max-w-sm mt-4 sm:mt-5">
              Safely store and orgnize your HD photos and videos.
            </p>
          </div>
        </div>
      </div>

      {/* FORM - RIGHT SIDE */}
      <div className="lg:col-span-6 bg-white px-8 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 flex flex-col justify-between">
        <img
          src="/logo.png"
          alt="App Logo"
          className="h-16 xl:h-20 xl:mt-10 w-auto object-contain"
        />
        <div className="max-w-md w-full mx-auto my-auto py-2">
          {/* HEADING */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-serif text-slate-900 font-normal tracking-tight">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="">
              {isLogin
                ? "Enter your email and password to access your photo library"
                : "Join my photos to organize your albums"}
            </p>
          </div>
          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <Input
                key="name"
                label="Full Name"
                value={form.name}
                placeholder="Enter your name"
                onChange={(v) => update("name", v)}
              />
            )}
            <Input
              key="email"
              label="Email"
              type="email"
              value={form.email}
              placeholder="Enter your email"
              onChange={(v) => update("email", v)}
            />

            {/* PASSWORD */}
            <div className="">
              <label htmlFor="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="auth-input pr-11"
                />

                {/* showPassword toggling-btn */}
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition cursor-pointer">
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.rememberMe}
                  onChange={(e) => update("rememberMe", e.target.checked)}
                  className="size-4 rounded border-slate-300 accent-slate-900"
                />
                <span className="text-slate-600">Remember me</span>
              </label>
              <button
                className="text-slate-700 hover:text-slate-950 hover:underline transition cursor-pointer"
                type="button">
                Forgot Password
              </button>
            </div>
            {/* SUBMIT-BTN */}
            <button
              className="auth-btn-primary"
              type="submit"
              disabled={loading}>
              {loading ? (
                <Loading inline size="xs" />
              ) : isLogin ? (
                "Sign In"
              ) : (
                "Sign Up"
              )}
            </button>
          </form>
        </div>

        {/* SWITCHING BETWEEN SIGN-IN & SIGN-UP */}
        <div className="mt-8 text-xs sm:text-sm text-center text-slate-600">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => setIsLogin((prev) => !prev)}
            className="font-medium text-slate-900 hover:underline cursor-pointer">
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
