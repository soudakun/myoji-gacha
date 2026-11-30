
"use client";

import { useState, useRef } from "react";
import {
  Sparkles,
  Heart,
  Coins,
  BookOpen,
  Trophy,
  Star,
  Zap,
  Crown,
  ChevronRight,
  RotateCcw,
} from "lucide-react";

type Surname = {
  name: string;
  reading: string;
  rarity: string;
  population: string;
  description: string;
};

const surnames: Surname[] = [
  {
    name: "佐藤",
    reading: "さとう",
    rarity: "N",
    population: "約185万人",
    description: "日本を代表する名字のひとつ。東日本を中心に全国に広く分布しています。",
  },
  {
    name: "鈴木",
    reading: "すずき",
    rarity: "R",
    population: "約178万人",
    description: "静岡県や愛知県などに多く見られる、日本を代表する名字です。",
  },
  {
    name: "高橋",
    reading: "たかはし",
    rarity: "N",
    population: "約138万人",
    description: "橋のある地形に由来するとされる名字です。",
  },
  {
    name: "田中",
    reading: "たなか",
    rarity: "SR",
    population: "約130万人",
    description: "田の中央や田の中に由来するとされる名字です。",
  },
  {
    name: "小鳥遊",
    reading: "たかなし",
    rarity: "SSR",
    population: "約数百人",
    description: "珍しい読み方で知られる名字。鷹がいない場所という言葉遊びに由来する説があります。",
  },
  {
    name: "勅使河原",
    reading: "てしがわら",
    rarity: "UR",
    population: "約数千人",
    description: "長い文字数が特徴的な名字。地域的な由来を持つ珍しい名字です。",
  },
  {
    name: "四月一日",
    reading: "わたぬき",
    rarity: "LR",
    population: "非常に珍しい",
    description: "難読名字として知られています。春に綿を抜く習慣に由来するという説があります。",
  },
];

const rarityStyle: Record<
  string,
  { color: string; border: string; label: string }
> = {
  N: {
    color: "from-slate-400 to-slate-600",
    border: "border-slate-300",
    label: "NORMAL",
  },
  R: {
    color: "from-sky-400 to-blue-600",
    border: "border-sky-300",
    label: "RARE",
  },
  SR: {
    color: "from-violet-400 to-purple-700",
    border: "border-violet-300",
    label: "SUPER RARE",
  },
  SSR: {
    color: "from-amber-300 to-orange-600",
    border: "border-amber-300",
    label: "SUPER SUPER RARE",
  },
  UR: {
    color: "from-rose-400 to-pink-700",
    border: "border-rose-300",
    label: "ULTRA RARE",
  },
  LR: {
    color: "from-yellow-300 via-amber-400 to-yellow-600",
    border: "border-yellow-300",
    label: "LEGEND RARE",
  },
};

export default function Home() {
  const [coins, setCoins] = useState(1000);
  const [count, setCount] = useState(0);
  const [card, setCard] = useState<Surname | null>(null);
  const [isSummoning, setIsSummoning] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<Surname[]>([]);
  const [message, setMessage] = useState("運命の名字に出会おう。");
  const [soundEnabled, setSoundEnabled] = useState(true);
const [soundVolume, setSoundVolume] = useState(70);
  // ガチャサウンド用の音声エンジン
const audioContextRef = useRef<AudioContext | null>(null);

const playGachaSound = (type: string) => {
  if (!soundEnabled || soundVolume === 0) return;

  try {
    const AudioContextClass = window.AudioContext;

    if (!AudioContextClass) return;

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContextClass();
    }

    const ctx = audioContextRef.current;

    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const playTone = (
      frequency: number,
      delay: number,
      duration: number,
      volume: number,
      wave: OscillatorType = "sine"
    ) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      const start = ctx.currentTime + delay;

      oscillator.type = wave;
      oscillator.frequency.setValueAtTime(frequency, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(
        volume * (soundVolume / 100),
start + 0.025
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        start + duration
      );

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start(start);
      oscillator.stop(start + duration + 0.05);
    };

    // ガチャ開始音
    if (type === "summon") {
      playTone(392, 0, 0.25, 0.12);
      playTone(523, 0.18, 0.25, 0.12);
      playTone(784, 0.36, 0.45, 0.14, "triangle");
      return;
    }

    // N・R：軽い開封音
    if (type === "N" || type === "R") {
      playTone(523, 0, 0.18, 0.10);
      playTone(659, 0.12, 0.25, 0.10);
      return;
    }

    // SR：上昇する音
    if (type === "SR") {
      playTone(523, 0, 0.2, 0.12);
      playTone(659, 0.15, 0.2, 0.12);
      playTone(784, 0.3, 0.3, 0.14);
      return;
    }

    // SSR：金色のファンファーレ
    if (type === "SSR") {
      playTone(523, 0, 0.3, 0.14);
      playTone(659, 0.15, 0.3, 0.14);
      playTone(784, 0.3, 0.4, 0.15);
      playTone(1047, 0.55, 0.7, 0.16, "triangle");
      return;
    }

    // UR：重厚なサウンド
    if (type === "UR") {
      playTone(196, 0, 0.5, 0.15, "sawtooth");
      playTone(392, 0.2, 0.4, 0.14);
      playTone(587, 0.45, 0.5, 0.15);
      playTone(880, 0.7, 0.8, 0.16, "triangle");
      return;
    }

    // LR：伝説のファンファーレ
    if (type === "LR") {
      playTone(261, 0, 0.7, 0.16, "triangle");
      playTone(392, 0.25, 0.7, 0.16);
      playTone(523, 0.5, 0.7, 0.16);
      playTone(659, 0.75, 0.8, 0.16);
      playTone(784, 1.0, 1.0, 0.17, "triangle");
      playTone(1047, 1.3, 1.3, 0.18, "triangle");
      return;
    }
  } catch (error) {
    console.error("サウンドを再生できませんでした", error);
  }
};
　
  
  const draw = () => {
    if (coins < 100) {
      setMessage("コインが足りません！");
      return;
    }

    if (isSummoning) return;
    playGachaSound("summon");

    const result =
      surnames[Math.floor(Math.random() * surnames.length)];

    setCoins((value) => value - 100);
    setCount((value) => value + 1);
    setCard(null);
    setIsSummoning(true);
    setMessage("運命の名字を召喚中...");

    window.setTimeout(() => {
      setCard(result);
      setHistory((value) => [result, ...value]);
      playGachaSound(result.rarity);
      setMessage("新しい名字を発見しました！");
      setIsSummoning(false);
    }, 2400);
  };

  const toggleFavorite = () => {
    if (!card) return;

    setFavorites((value) =>
      value.includes(card.name)
        ? value.filter((name) => name !== card.name)
        : [...value, card.name]
    );
  };

  const resetCard = () => {
    setCard(null);
    setMessage("次の名字との出会いを待っています。");
  };

  const isFavorite = card ? favorites.includes(card.name) : false;
  const style = card ? rarityStyle[card.rarity] : null;

  
return (
  <main className="h-[100svh] w-full overflow-hidden bg-[#f7f8fd] text-slate-800 flex flex-col">
    {/* ヘッダー */}
    <header className="shrink-0 border-b border-slate-100 bg-white">
      <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-2">
        <div>
          <p className="text-[8px] font-black tracking-[0.2em] text-indigo-500">
            JAPANESE SURNAME COLLECTION
          </p>
          <h1 className="text-xl font-black">名字ガチャ</h1>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-amber-100 bg-amber-50 px-3 py-2 font-black text-amber-600">
          <Coins size={17} />
          {coins.toLocaleString()}
        </div>
      </div>
    </header>

    {/* メイン画面 */}
    <div className="mx-auto flex w-full max-w-xl min-h-0 flex-1 flex-col px-4 py-2">
      {/* タイトル */}
      <section className="shrink-0 py-2 text-center">
        <div className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-bold text-indigo-600">
          <Sparkles size={12} />
          日本全国の名字をコレクション
        </div>
        <h2 className="mt-1 text-xl font-black leading-tight">
          運命の名字と出会おう。
        </h2>
      </section>

      {/* ガチャエリア */}
      <section className="flex min-h-0 flex-1 flex-col">
        <div className="mb-2 flex shrink-0 items-center justify-between">
          <div>
            <p className="text-[9px] font-black tracking-widest text-indigo-500">
              SURNAME SUMMON
            </p>
            <h3 className="text-lg font-black">名字召喚</h3>
          </div>
          <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-slate-500 shadow-sm">
            1回 100 COIN
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col rounded-[1.6rem] border border-indigo-100 bg-white p-3 shadow-lg shadow-indigo-100/40">
          {isSummoning ? (
            <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-indigo-950 via-violet-900 to-fuchsia-950 px-3 text-center text-white">
              <div className="absolute inset-0 summon-rays" />
              <div className="absolute h-40 w-40 rounded-full bg-fuchsia-400/30 blur-3xl animate-pulse" />
              <div className="relative flex h-32 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-indigo-400 via-purple-600 to-fuchsia-600 shadow-[0_0_35px_rgba(216,180,254,0.8)] summon-card">
                <div className="absolute inset-2 rounded-xl border border-white/50" />
                <Sparkles size={42} className="text-amber-100 animate-pulse" />
              </div>
              <p className="relative mt-5 text-[10px] font-black tracking-[0.3em] text-amber-200">
                DESTINY SUMMON
              </p>
              <h3 className="relative mt-2 text-xl font-black">
                運命の一枚が現れる…
              </h3>
              <p className="relative mt-2 text-xs text-white/70">
                どんな名字と出会えるのか。
              </p>
              <div className="relative mt-5 h-1.5 w-40 overflow-hidden rounded-full bg-white/20">
                <div className="summon-progress h-full w-full rounded-full bg-gradient-to-r from-amber-200 to-fuchsia-300" />
              </div>
            </div>
          ) : card && style ? (
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="mb-2 flex shrink-0 items-center justify-between">
                <span className="text-[10px] font-black tracking-widest text-indigo-500">
                  NEW DISCOVERY
                </span>
                <span className="rounded-full bg-indigo-50 px-2 py-1 text-[10px] font-bold text-indigo-600">
                  CARD No. {count.toString().padStart(4, "0")}
                </span>
              </div>

              <div className={`rarity-effect rarity-${card.rarity.toLowerCase()} relative flex min-h-0 flex-1 flex-col justify-center overflow-hidden rounded-2xl border-4 ${style.border} bg-gradient-to-br ${style.color} p-1 text-white shadow-xl`}>
                <div className="relative z-10 flex flex-col items-center justify-center px-3 py-2 text-center">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-[9px] font-black tracking-widest">
                    <Star size={11} />
                    {style.label}
                  </span>
                  <p className="mt-3 text-xs font-bold tracking-widest text-white/80">
                    {card.reading}
                  </p>
                  <h3 className="mt-1 text-5xl font-black tracking-widest drop-shadow-lg">
                    {card.name}
                  </h3>
                  <div className="mt-3 rounded-xl border border-white/30 bg-white/15 px-5 py-2">
                    <p className="text-[9px] font-bold text-white/70">
                      推定人口
                    </p>
                    <p className="text-xl font-black">
                      {card.population}
                    </p>
                  </div>
                  <p className="mt-3 max-w-xs text-[10px] font-bold leading-5 text-white/90">
                    {card.description}
                  </p>
                  <p className="mt-3 text-[9px] font-black tracking-widest text-white/70">
                    MYOJI COLLECTION
                  </p>
                </div>
              </div>

              <div className="mt-2 grid shrink-0 grid-cols-2 gap-2">
                <button
                  onClick={toggleFavorite}
                  className={`flex items-center justify-center gap-1 rounded-xl border py-2.5 text-xs font-bold ${
                    isFavorite
                      ? "border-rose-200 bg-rose-50 text-rose-500"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
                  {isFavorite ? "お気に入り済み" : "お気に入り"}
                </button>
                <button
                  onClick={resetCard}
                  className="flex items-center justify-center gap-1 rounded-xl bg-indigo-50 py-2.5 text-xs font-bold text-indigo-600"
                >
                  <RotateCcw size={15} />
                  次のガチャへ
                </button>
              </div>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-indigo-500 via-violet-600 to-fuchsia-600 px-4 text-center text-white">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15">
                <div className="flex h-16 w-16 rotate-6 items-center justify-center rounded-2xl border border-white/40 bg-white/20">
                  <Sparkles size={38} />
                </div>
              </div>
              <p className="mt-4 text-[10px] font-bold tracking-[0.3em] text-white/70">
                YOUR NEXT DESTINY
              </p>
              <h3 className="mt-2 text-xl font-black">
                運命の一枚を引こう
              </h3>
              <p className="mt-2 text-xs text-white/80">
                {message}
              </p>
              <button
                onClick={draw}
                disabled={isSummoning || coins < 100}
                className="mt-5 flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-base font-black text-indigo-600 shadow-xl transition active:scale-95 disabled:opacity-50"
              >
                <Zap size={19} />
                ガチャを引く
                <span className="text-xs">100 COIN</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ステータス */}
      <section className="mt-2 grid shrink-0 grid-cols-3 gap-2">
        <div className="rounded-xl border border-slate-100 bg-white px-2 py-2 text-center">
          <Coins className="mx-auto text-amber-500" size={17} />
          <p className="mt-1 text-base font-black">{coins.toLocaleString()}</p>
          <p className="text-[9px] font-bold text-slate-400">所持コイン</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-white px-2 py-2 text-center">
          <BookOpen className="mx-auto text-indigo-500" size={17} />
          <p className="mt-1 text-base font-black">{history.length}</p>
          <p className="text-[9px] font-bold text-slate-400">発見した名字</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-white px-2 py-2 text-center">
          <Heart className="mx-auto text-rose-500" size={17} />
          <p className="mt-1 text-base font-black">{favorites.length}</p>
          <p className="text-[9px] font-bold text-slate-400">お気に入り</p>
        </div>
      </section>

      {/* サウンド設定 */}
      <section className="mt-2 flex shrink-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2">
        <span className="shrink-0 text-xs font-bold text-slate-600">
          サウンド
        </span>
        <button
          type="button"
          onClick={() => setSoundEnabled((value) => !value)}
          className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-black ${
            soundEnabled
              ? "bg-indigo-100 text-indigo-700"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {soundEnabled ? "ON" : "OFF"}
        </button>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={soundVolume}
          onChange={(event) => setSoundVolume(Number(event.target.value))}
          disabled={!soundEnabled}
          className="min-w-0 flex-1 accent-indigo-600"
        />
        <span className="w-8 shrink-0 text-right text-[10px] font-bold text-slate-500">
          {soundVolume}%
        </span>
      </section>

      <p className="shrink-0 py-1 text-center text-[8px] font-bold tracking-widest text-slate-300">
        MYOJI GACHA · JAPANESE SURNAME COLLECTION
      </p>
    </div>

    {/* LR限定演出 */}
    {card?.rarity === "LR" && (
      <div className="legendary-overlay">
        <div className="legendary-flash" />
        <div className="legendary-particles" />
        <div className="legendary-content">
          <div className="legendary-crown">♛</div>
          <p className="legendary-subtitle">THE ULTIMATE DISCOVERY</p>
          <h2 className="legendary-title">LEGENDARY</h2>
          <p className="legendary-rank">RARE</p>
          <div className="legendary-line" />
          <p className="legendary-message">伝説の名字、降臨。</p>
        </div>
      </div>
    )}
  </main>
);
｝
