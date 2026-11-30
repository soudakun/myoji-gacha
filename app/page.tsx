
"use client";

import { useState } from "react";
import { Sparkles, Heart, Coins, BookOpen, Trophy, ChevronRight } from "lucide-react";

export default function Home() {
  const [coins, setCoins] = useState(1000);
  const [count, setCount] = useState(0);
  const [surname, setSurname] = useState("？？？");

  const draw = () => {
    if (coins < 100) return;
    setCoins((c) => c - 100);
    setCount((c) => c + 1);
    const names = ["佐藤", "鈴木", "高橋", "田中", "伊藤", "渡辺"];
    setSurname(names[Math.floor(Math.random() * names.length)]);
  };

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <header className="flex items-center justify-between px-5 py-4 bg-white border-b border-slate-100">
        <div>
          <p className="text-xs tracking-[0.25em] text-indigo-500 font-bold">JAPANESE SURNAME COLLECTION</p>
          <h1 className="text-2xl font-black tracking-tight">名字ガチャ</h1>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-amber-600 font-bold">
          <Coins size={19} />
          {coins.toLocaleString()}
        </div>
      </header>

      <section className="max-w-xl mx-auto px-5 pt-8 pb-10">
        <div className="text-center mb-7">
          <p className="text-sm font-bold text-indigo-500 mb-2">日本全国の名字を集めよう</p>
          <h2 className="text-3xl font-black leading-tight">
            あなたは、まだ知らない<br />
            名字に出会える。
          </h2>
          <p className="text-sm text-slate-500 mt-3">
            ガチャを引いて、名字カードをコレクション！
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 p-6 text-white shadow-xl shadow-indigo-200">
          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border-[25px] border-white/10" />
          <div className="absolute -left-10 -bottom-16 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative text-center py-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-xs font-bold mb-5">
              <Sparkles size={14} /> SURNAME GACHA
            </div>
            <div className="text-6xl mb-4">✦</div>
            <p className="text-sm text-white/80">次に出会う名字は……</p>
            <div className="mt-3 mb-6 rounded-2xl bg-white/15 border border-white/25 p-5 backdrop-blur-sm">
              <p className="text-4xl font-black tracking-widest">{surname}</p>
              <p className="text-xs text-white/75 mt-2">
                {count === 0 ? "運命の一枚を引こう" : "今回のガチャ結果"}
              </p>
            </div>
            <button
              onClick={draw}
              disabled={coins < 100}
              className="w-full rounded-2xl bg-white py-4 text-lg font-black text-indigo-600 shadow-lg active:scale-95 transition disabled:opacity-50"
            >
              <span className="inline-flex items-center justify-center gap-2">
                <Sparkles size={20} /> ガチャを引く（100コイン）
              </span>
            </button>
            <p className="text-xs text-white/70 mt-3">所持コイン：{coins.toLocaleString()}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-6">
          {[
            { icon: Heart, label: "お気に入り" },
            { icon: BookOpen, label: "図鑑" },
            { icon: Trophy, label: "ミッション" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="bg-white rounded-2xl p-4 text-center shadow-sm border border-slate-100">
              <Icon className="mx-auto text-indigo-500 mb-2" size={23} />
              <p className="text-xs font-bold">{label}</p>
              <ChevronRight className="mx-auto mt-2 text-slate-300" size={15} />
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-white p-5 border border-slate-100">
          <p className="font-bold">あなたのコレクション</p>
          <p className="text-sm text-slate-500 mt-2">ガチャを引いて、全国の名字を集めよう。</p>
          <p className="text-xs text-indigo-500 font-bold mt-3">ガチャ回数：{count}回</p>
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          MYOJI GACHA · JAPANESE SURNAME COLLECTION
        </p>
      </section>
    </main>
  );
}
