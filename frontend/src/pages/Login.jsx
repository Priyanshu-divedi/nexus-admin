import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Sparkles, TrendingUp, ShieldCheck, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Field, PrimaryButton, LoadingState, inputClass } from "./ui";

// Optional public demo account. Set both in your hosting settings to show the demo box.
const DEMO_EMAIL = import.meta.env.VITE_DEMO_EMAIL;
const DEMO_PASSWORD = import.meta.env.VITE_DEMO_PASSWORD;

const highlights = [
  { icon: TrendingUp, text: "Track revenue, orders and growth in one place" },
  { icon: ShieldCheck, text: "Manage users, products and reports with ease" },
];

const Login = () => {
  const { user, login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to={from} replace />;
  if (loading) return <LoadingState text="Checking your session..." />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const result = await login(email, password, remember);
    setSubmitting(false);
    if (result.ok) navigate(from, { replace: true });
    else setError(result.error);
  };

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError("");
  };

  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#4f35f0] via-[#6b42f5] to-[#b14bf0] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-fuchsia-300/20" />

        <div className="relative flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20">
            <Sparkles size={19} />
          </div>
          <span className="text-lg font-bold tracking-tight">
            Nexus <span className="font-medium text-violet-200">Admin</span>
          </span>
        </div>

        <div className="relative max-w-md">
          <h1 className="text-4xl font-bold leading-tight tracking-tight">
            Run your business from one dashboard.
          </h1>
          <ul className="mt-8 space-y-4">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-violet-100">
                <span className="rounded-lg bg-white/15 p-2">
                  <Icon size={18} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-violet-200">Nexus Admin</p>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-fuchsia-500 text-white shadow-lg shadow-accent/30">
              <Sparkles size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight text-ink">
              Nexus <span className="font-medium text-mute">Admin</span>
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Welcome back</h2>
          <p className="mt-1.5 text-sm text-mute">Log in to your admin account.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate={false}>
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg bg-rose-50 px-3.5 py-3 text-sm text-rose-700"
              >
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            <Field label="Email" icon={Mail}>
              <input
                type="email"
                required
                autoFocus
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="you@company.com"
                className={inputClass}
              />
            </Field>

            <Field label="Password" icon={Lock}>
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter your password"
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-ink"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </Field>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-mute">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-line accent-accent"
              />
              Keep me logged in
            </label>

            <PrimaryButton type="submit" disabled={submitting} className="!h-11 w-full">
              {submitting ? "Logging in..." : "Log in"}
            </PrimaryButton>
          </form>

          {DEMO_EMAIL && DEMO_PASSWORD && (
            <div className="mt-6 rounded-xl border border-dashed border-accent/40 bg-accent/5 p-4 text-sm">
              <p className="font-semibold text-ink">Demo account</p>
              <p className="mt-1 text-mute">
                {DEMO_EMAIL} <span className="text-faint">/</span> {DEMO_PASSWORD}
              </p>
              <button
                type="button"
                onClick={fillDemo}
                className="mt-2 text-sm font-semibold text-accent hover:underline"
              >
                Fill in demo details
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
