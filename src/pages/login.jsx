import { supabase } from "../lib/supabase";
import { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, ArrowUpRight } from "lucide-react";
import Admin from './admin'

export default function Login() {
  const navigate = useNavigate();
  const [email , setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user,setUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e)=>{
    e.preventDefault();
    setError('');
    setLoading(true);
    console.log('Email',email);
    console.log("Password",password.length>0)
    const {data,error: signInError } = await supabase.auth.signInWithPassword({
      email:email.trim(),
      password:password,
    });
    setLoading(false);
    if(signInError){
      console.log('Error',signInError);
      setError(signInError.message);
      return;
    }
    if(data.user){
      navigate('/admin');
    }
    console.log('Email',email);
    console.log("Password",password.length>0)
  }
  return (
    <main className="min-h-screen bg-[#f5f4f0] px-6 py-12 text-neutral-950">
      <div className="mx-auto grid min-h-[85vh] max-w-6xl overflow-hidden bg-white shadow-2xl shadow-neutral-900/5 lg:grid-cols-2">

        <div className="relative hidden overflow-hidden bg-neutral-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="absolute -right-20 top-1/4 h-80 w-80 rounded-full bg-red-600/40 blur-[100px]" />

          <div className="relative z-10">
            <Link to="/" className="text-xl font-black tracking-tight">
              DAFAWNH<span className="text-red-500">.</span>
            </Link>
          </div>

          <div className="relative z-10">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-red-400">
              Administration
            </p>
            <h1 className="max-w-lg text-5xl font-bold leading-tight tracking-tight">
              Your work.
              <br />
              Your platform.
              <br />
              <span className="text-red-500">Your control.</span>
            </h1>
            <p className="mt-6 max-w-sm leading-7 text-neutral-400">
              Manage projects, update your portfolio and keep track of
              opportunities from one workspace.
            </p>
          </div>

          <p className="relative z-10 text-xs text-neutral-500">
            © {new Date().getFullYear()} Dafawnh Creatives
          </p>
        </div>

        <div className="flex items-center justify-center px-6 py-16 sm:px-12">
          <div className="w-full max-w-md">
            <Link to="/" className="text-sm font-semibold text-neutral-500 hover:text-red-600">
              ← Back to website
            </Link>

            <div className="mb-10 mt-14">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <LockKeyhole size={26} />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                Private workspace
              </p>
              <h2 className="text-4xl font-bold tracking-tight">
                Welcome back.
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-500">
                Sign in to manage your creative workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  autoComplete="username"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-4 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-4 pr-12 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {error && (
                <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
              
              
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-neutral-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in to dashboard"}
                <ArrowUpRight size={18} />
              </button>
            </form>

            <p className="mt-8 text-center text-xs leading-6 text-neutral-400">
              Restricted access. Only authorized administrators may sign in.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
