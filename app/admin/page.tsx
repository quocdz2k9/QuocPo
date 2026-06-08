"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const [data, setData] = useState({ logs: [], codes: [], events: [] });
  const [mounted, setMounted] = useState(false); // 1. Thêm state mounted
  const [code, setCode] = useState("");
  const [event, setEvent] = useState({ name: "", url: "" });

  useEffect(() => {
    setMounted(true); // 2. Đánh dấu đã mount
    if (sessionStorage.getItem("isAdmin") !== "true") router.push("/admin/login");
    fetch("/api/admin/data").then(res => res.json()).then(setData);
  }, [router]);

  const handleAction = async (type: string, action: string, data: any) => {
    await fetch("/api/admin/action", { method: "POST", body: JSON.stringify({ type, action, data }) });
    window.location.reload();
  };

  // 3. Nếu chưa mount, trả về null hoặc loading để tránh lệch HTML
  if (!mounted) return null; 

  const groupedLogs = data.logs.reduce((acc: any, log: any) => {
    acc[log.invite] = (acc[log.invite] || 0) + log.quantity;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-12">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-card p-6 rounded-xl border shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Thêm Code mới</h2>
          <input className="w-full p-2 mb-3 rounded border bg-transparent" placeholder="Mã code" onChange={e => setCode(e.target.value)} />
          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700" onClick={() => handleAction("CODE", "ADD", { code })}>Thêm Code</button>
        </div>
        
        <div className="bg-card p-6 rounded-xl border shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Thêm Sự Kiện</h2>
          <input className="w-full p-2 mb-2 rounded border bg-transparent" placeholder="Tên sự kiện" onChange={e => setEvent({...event, name: e.target.value})} />
          <input className="w-full p-2 mb-3 rounded border bg-transparent" placeholder="URL sự kiện" onChange={e => setEvent({...event, url: e.target.value})} />
          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700" onClick={() => handleAction("EVENT", "ADD", event)}>Thêm Sự Kiện</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12">
        <section>
          <h2 className="text-xl font-bold mb-4 text-yellow-600">Gift Codes ({data.codes.length})</h2>
          <div className="bg-card rounded-xl border p-4">
            {data.codes.map((c: any) => (
              <span key={c.id} className="inline-block bg-zinc-200 dark:bg-zinc-800 px-3 py-1 rounded mr-2 mb-2 font-mono">
                {c.code} <button onClick={() => handleAction("CODE", "DELETE", { id: c.id })} className="ml-2 text-red-500">x</button>
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 text-blue-600">Sự kiện hiện có</h2>
          <div className="bg-card rounded-xl border p-4">
            {data.events.map((e: any) => (
              <div key={e.id} className="flex justify-between py-2 border-b last:border-0">
                <span>{e.name}</span>
                <div className="space-x-3">
                  <button onClick={() => {
                    const name = prompt("Tên:", e.name);
                    const url = prompt("URL:", e.url);
                    if (name && url) handleAction("EVENT", "EDIT", { id: e.id, name, url });
                  }} className="text-blue-500">Sửa</button>
                  <button onClick={() => handleAction("EVENT", "DELETE", { id: e.id })} className="text-red-500">Xóa</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Tổng hợp sử dụng</h2>
          <table className="w-full bg-card rounded-xl border">
            <thead className="bg-muted"><tr><th className="p-4">Mã mời</th><th className="p-4">Tổng số lượt</th></tr></thead>
            <tbody>
              {Object.entries(groupedLogs).map(([invite, total]: any) => (
                <tr key={invite} className="border-t">
                  <td className="p-4 font-mono">{invite}</td>
                  <td className="p-4 font-bold">{total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

