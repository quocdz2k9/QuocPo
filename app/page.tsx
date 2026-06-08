"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Copy, Check, Sun, Moon, Plus, Minus, MessageCircle, Play, Loader2 } from "lucide-react";
import { useTheme } from "next-themes";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [redirecting, setRedirecting] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [inviteInput, setInviteInput] = useState("");
  const [quantity, setQuantity] = useState("5");
  const [isRunning, setIsRunning] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [status, setStatus] = useState<{ type: 'idle' | 'running' | 'success' | 'error', message: string }>({ type: 'idle', message: "" });
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const [giftCodes, setGiftCodes] = useState<string[]>([]);
  const [events, setEvents] = useState<{name: string, url: string}[]>([]);

  useEffect(() => {
    setMounted(true);
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setGiftCodes(data.giftCodes);
        setEvents(data.events);
        setIsDataLoading(false);
      })
      .catch(() => setIsDataLoading(false));
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleRedirect = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    setRedirecting(url);
    setTimeout(() => {
      window.open(url, "_blank");
      setRedirecting(null);
    }, 1500);
  };

  const handleQuantityChange = (val: string) => {
    const num = parseInt(val);
    if (val === "") setQuantity("");
    else if (num > 5) setQuantity("5");
    else if (num < 1) setQuantity("1");
    else setQuantity(val);
  };

  const runBot = async () => {
    if (!inviteInput.trim()) {
      setStatus({ type: 'error', message: "Vui lòng nhập mã hoặc link mời!" });
      return;
    }

    setIsRunning(true);
    setStatus({ type: 'running', message: "Đang thực hiện gửi yêu cầu... Vui lòng chờ." });

    try {
      const res = await fetch(`/api/invite?invite_code=${encodeURIComponent(inviteInput)}&quantity=${quantity}`);
      const data = await res.json();

      if (data.status === "Hoàn thành") {
        setStatus({ type: 'success', message: `Thành công! Đã chạy xong ${quantity} lượt mời. Vui lòng chờ 10 giây.` });
        setCooldown(10);
      } else {
        setStatus({ type: 'error', message: data.details?.[0] || "Lỗi hệ thống không xác định" });
      }
    } catch (e: any) {
      setStatus({ type: 'error', message: "Đã có lỗi xảy ra. Vui lòng thử lại sau." });
    }
    setIsRunning(false);
  };

  if (isLoading || !mounted) {
    return <div className="flex flex-1 items-center justify-center min-h-screen bg-white dark:bg-black text-zinc-600 dark:text-zinc-400"><p className="animate-pulse">Đang tải...</p></div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-12 font-sans transition-colors duration-300">
      <main className="max-w-2xl mx-auto flex flex-col items-center gap-8">
        <div className="w-full flex justify-end gap-2">
          <a href="https://zalo.me/g/tchtuj5riqlkwg23crzn" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-blue-500"><MessageCircle size={20} /></a>
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">{theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}</button>
        </div>

        <div className="w-full bg-zinc-100 dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold mb-4">Chạy Mã Mời</h2>
            <div className="flex gap-2 mb-4">
                <input type="text" placeholder="Nhập link hoặc mã invite" value={inviteInput} onChange={(e) => setInviteInput(e.target.value)} className="flex-1 p-2 rounded bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 outline-none" />
                <input type="number" min="1" max="5" value={quantity} onChange={(e) => handleQuantityChange(e.target.value)} className="w-16 p-2 rounded bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 outline-none" />
                <button
                  onClick={runBot}
                  disabled={isRunning || cooldown > 0}
                  className="p-2 bg-blue-600 rounded text-white hover:bg-blue-700 disabled:bg-zinc-600 flex items-center justify-center min-w-[44px]"
                >
                    {isRunning ? <Loader2 size={20} className="animate-spin" /> : cooldown > 0 ? cooldown : <Play size={20}/>}
                </button>
            </div>
            {status.message && (
                <div className={`p-3 rounded text-sm font-medium ${status.type === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : status.type === 'running' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                    {status.message}
                </div>
            )}
        </div>

        <div className="flex items-center gap-4 w-full justify-center">
          <div className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-lg border border-zinc-200 dark:border-zinc-700 shrink-0">
            <Image src="/assets/images/hoithohaitac.png" alt="Logo" fill sizes="80px" className="object-cover" priority />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold">Hơi Thở Hải Tặc</h1>
            <p className="text-zinc-500 text-sm">Nhà phát hành : Gosu</p>
          </div>
        </div>

        <div className="w-full bg-zinc-100 dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <button onClick={() => setIsIntroOpen(!isIntroOpen)} className="w-full flex justify-between items-center text-lg font-semibold mb-2">
            <span>Giới thiệu game</span>
            {isIntroOpen ? <Minus size={20} /> : <Plus size={20} />}
          </button>
          {isIntroOpen && (
            <div className="text-sm text-zinc-600 dark:text-zinc-400 space-y-4 pt-2">
              <p>Hơi Thở Hải Tặc là một tựa game đấu tướng chiến thuật lấy chủ đề từ bộ manga/anime One Piece – Đảo Hải Tặc nổi tiếng của Nhật Bản, cho bạn tập hợp và xây dựng đội hình hải tặc của mình với những gương mặt quen thuộc như Luffy, Zoro, Ace, Nami, Sanji,…</p>
              <p>Trò chơi được thiết kế bám sát theo cốt truyện nguyên tác, hình tượng gốc trên phim hoạt hình từ chế độ chơi chính cho đến phần hình ảnh, tạo hình của các nhân vật.</p>
              <h3 className="font-semibold text-foreground">Hơi Thở Hải Tặc có gì hấp dẫn?</h3>
              <ul className="list-disc pl-4 space-y-1">
                <li>Đồ họa 2D với hiệu ứng chiêu thức đẹp mắt.</li>
                <li>Lối chơi đấu tướng chiến thuật 5 đấu 5 theo lượt.</li>
                <li>Hệ thống nhân vật đa dạng.</li>
                <li>Hoạt động PvE và PvP phong phú.</li>
                <li>Nhiều sự kiện với phần thưởng hấp dẫn.</li>
              </ul>
            </div>
          )}
        </div>

        {isDataLoading ? (
            <div className="flex justify-center p-10"><Loader2 className="animate-spin text-blue-500" /></div>
        ) : (
            <>
                <div className="w-full bg-zinc-100 dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <h2 className="text-lg font-semibold mb-4 text-yellow-600 dark:text-yellow-500">Mã Quà Tặng</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {giftCodes.map((code) => (
                      <button key={code} onClick={() => handleCopy(code)} className="flex items-center justify-between bg-white dark:bg-black py-2 px-4 rounded border border-zinc-300 dark:border-zinc-700 hover:border-yellow-500 transition-colors group">
                        <span className="font-mono text-sm">{code}</span>
                        {copiedCode === code ? <Check size={16} className="text-green-500" /> : <Copy size={16} className="text-zinc-500" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="w-full bg-zinc-100 dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <h2 className="text-lg font-semibold mb-4 text-blue-600 dark:text-blue-500">Sự kiện Đang diễn ra</h2>
                  <div className="flex flex-col gap-3">
                    {events.map((event) => (
                      <a key={event.name} href={event.url} onClick={(e) => handleRedirect(e, event.url)} className="flex justify-between items-center p-3 bg-white dark:bg-zinc-800 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors border border-zinc-300 dark:border-zinc-700">
                        <span>{redirecting === event.url ? "Đang chuyển hướng..." : event.name}</span>
                        <span className="text-xs text-zinc-500 uppercase">Truy cập</span>
                      </a>
                    ))}
                  </div>
                </div>
            </>
        )}
      </main>
      <footer className="mt-12 text-center text-zinc-500 text-xs">
        Made with the ❤️ Trần Minh Quốc
      </footer>
    </div>
  );
}

