"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, LogIn, UserPlus } from "lucide-react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    if (mode === "login") {
      const result = await signIn("credentials", { email: form.email, password: form.password, redirect: false });
      if (result?.error) {
        setError("Email hoặc mật khẩu không đúng. (Demo: demo@tigtitangirt.vn / demo123)");
      } else {
        router.push("/profile");
      }
    } else {
      setError("Đăng ký demo chưa được kích hoạt. Dùng tài khoản: demo@tigtitangirt.vn / demo123");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neon-blue/10 blur-[120px] rounded-full" />
      </div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="text-3xl font-bold tracking-tighter text-glow-blue uppercase italic">
              TIG Titan<span className="text-glow-red text-neon-red">Girt</span>
            </h1>
          </Link>
        </div>
        <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-8">
          <div className="flex rounded-lg overflow-hidden border border-white/10 mb-8">
            {(["login", "register"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)}
                className={`flex-1 py-2.5 text-sm font-medium transition-all ${mode === m ? "bg-neon-blue text-black" : "text-gray-400 hover:text-white"}`}>
                {m === "login" ? "Đăng nhập" : "Đăng ký"}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-xs text-gray-400 mb-1">Họ và tên</label>
                <input required name="name" value={form.name} onChange={handleChange}
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue"
                  placeholder="Nguyễn Văn A" />
              </div>
            )}
            <div>
              <label className="block text-xs text-gray-400 mb-1">Email</label>
              <input required type="email" name="email" value={form.email} onChange={handleChange}
                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue"
                placeholder="email@example.com" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Mật khẩu</label>
              <div className="relative">
                <input required type={showPassword ? "text" : "password"} name="password" value={form.password} onChange={handleChange}
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 pr-12 text-white placeholder-gray-600 focus:outline-none focus:border-neon-blue"
                  placeholder="••••••••" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            {error && (
              <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">{error}</p>
            )}
            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-neon-red hover:bg-neon-red/80 text-white font-bold rounded-lg transition-all disabled:opacity-50">
              {loading ? (
                <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : mode === "login" ? (
                <><LogIn size={18} /> Đăng nhập</>
              ) : (
                <><UserPlus size={18} /> Đăng ký</>
              )}
            </button>
          </form>
          {mode === "login" && (
            <p className="text-center text-xs text-gray-600 mt-4">
              Demo: demo@tigtitangirt.vn / demo123
            </p>
          )}
        </div>
        <p className="text-center text-sm text-gray-500 mt-6">
          <Link href="/" className="hover:text-white transition-colors">← Về trang chủ</Link>
        </p>
      </motion.div>
    </main>
  );
}
