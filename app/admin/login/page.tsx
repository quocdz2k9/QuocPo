"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      sessionStorage.setItem("isAdmin", "true");
      router.push("/admin");
    } else alert("Sai mật khẩu!");
  };

   return (
    <div className="flex justify-center items-center h-screen bg-background">
      <form onSubmit={handleLogin} className="p-8 bg-card border rounded-2xl w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-foreground">Admin Login</h1>
        <input type="password" placeholder="Mật khẩu" onChange={(e) => setPassword(e.target.value)} className="p-3 w-full mb-6 rounded border bg-transparent" />
        <button className="w-full bg-blue-600 py-3 text-white rounded-xl hover:bg-blue-700">Đăng nhập</button>
      </form>
    </div>
  );
}
