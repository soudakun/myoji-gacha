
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
    <main className="min-h-screen bg-[#f7f8fd] text-slate-800 pb-12">
      <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
  <div className="flex items-center justify-between">
    <span className="font-bold text-gray-800">
      サウンド設定
    </span>

    <button
      type="button"
      onClick={() => setSoundEnabled((value) => !value)}
      className={`rounded-full px-4 py-2 text-sm font-bold ${
        soundEnabled
          ? "bg-blue-100 text-blue-700"
          : "bg-gray-100 text-gray-500"
      }`}
    >
      {soundEnabled ? "ON" : "OFF"}
    </button>
  </div>

  <div className="mt-4">
    <div className="mb-2 flex justify-between text-sm text-gray-600">
      <span>音量</span>
      <span>{soundVolume}%</span>
    </div>

    <input
      type="range"
      min="0"
      max="100"
      step="5"
      value={soundVolume}
      onChange={(event) =>
        setSoundVolume(Number(event.target.value))
      }
      disabled={!soundEnabled}
      className="w-full accent-blue-600"
    />
  </div>
</div>

      {/* LR限定・画面全体のレジェンド演出 */}
      {card?.rarity === "LR" && (
        <div className="legendary-overlay">
          <div className="legendary-flash" />
          <div className="legendary-particles" />
          <div className="legendary-content">
            <div className="legendary-crown">♛</div>
            <p className="legendary-subtitle">
              THE ULTIMATE DISCOVERY
            </p>
            <h2 className="legendary-title">LEGENDARY</h2>
            <p className="legendary-rank">RARE</p>
            <div className="legendary-line" />
            <p className="legendary-message">
              伝説の名字、降臨。
            </p>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center justify-between px-5 py-4">
          <div>
            <p className="text-[9px] font-black tracking-[0.25em] text-indigo-500">
              JAPANESE SURNAME COLLECTION
            </p>
            <h1 className="text-2xl font-black tracking-tight">
              名字ガチャ
            </h1>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-amber-100 bg-amber-50 px-4 py-2 font-black text-amber-600">
            <Coins size={18} />
            {coins.toLocaleString()}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-xl px-5">
        <section className="pt-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-600">
            <Sparkles size={14} />
            日本全国の名字をコレクション
          </div>
          <h2 className="text-3xl font-black leading-tight tracking-tight">
            まだ知らない名字と、
            <br />
            運命の出会いを。
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            一枚ずつ集める、あなただけの名字図鑑。
          </p>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-black tracking-widest text-indigo-500">
                SURNAME SUMMON
              </p>
              <h3 className="text-xl font-black">名字召喚</h3>
            </div>
            <div className="rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-500 shadow-sm">
              <Sparkles size={13} className="mr-1 inline" />
              1回 100 COIN
            </div>
          </div>

          <div className="rounded-[2rem] border border-indigo-100 bg-white p-4 shadow-xl shadow-indigo-100/50">
            {isSummoning ? (
              <div className="relative flex min-h-[390px] flex-col items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-indigo-950 via-violet-900 to-fuchsia-950 px-5 py-10 text-center text-white">
                <div className="absolute inset-0 summon-rays" />
                <div className="absolute h-64 w-64 rounded-full bg-fuchsia-400/30 blur-3xl animate-pulse" />
                <div className="relative flex h-40 w-28 items-center justify-center rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-indigo-400 via-purple-600 to-fuchsia-600 shadow-[0_0_45px_rgba(216,180,254,0.8)] summon-card">
                  <div className="absolute inset-2 rounded-xl border border-white/50" />
                  <Sparkles size={54} className="text-amber-100 animate-pulse" />
                </div>
                <p className="relative mt-9 text-xs font-black tracking-[0.4em] text-amber-200">
                  DESTINY SUMMON
                </p>
                <h3 className="relative mt-3 text-2xl font-black">
                  運命の一枚が現れる…
                </h3>
                <p className="relative mt-3 text-sm text-white/70">
                  どんな名字と出会えるのか。
                </p>
                <div className="relative mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-amber-200 to-fuchsia-300 summon-progress" />
                </div>
              </div>
            ) : card && style ? (
              <div className="card-reveal">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest text-indigo-500">
                    NEW DISCOVERY
                  </span>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">
                    CARD No. {count.toString().padStart(4, "0")}
                  </span>
                </div>

                <div
                  className={`rarity-effect rarity-${card.rarity.toLowerCase()} relative overflow-hidden rounded-[1.6rem] border-4 ${style.border} bg-gradient-to-br ${style.color} p-1 shadow-2xl ${
                    card.rarity === "LR"
                      ? "shadow-amber-300/90"
                      : card.rarity === "UR"
                        ? "shadow-rose-300/80"
                        : card.rarity === "SSR"
                          ? "shadow-amber-200/80"
                          : ""
                  }`}
                >
                  <div className="relative overflow-hidden rounded-[1.3rem] border border-white/40 px-5 py-8 text-center text-white">
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[20px] border-white/10" />
                    <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

                    <div className="relative">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-4 py-2 text-[10px] font-black tracking-[0.2em]">
                        <Star size={13} />
                        {style.label}
                      </div>

                      <div className="my-7">
                        <p className="text-sm font-bold tracking-[0.3em] text-white/80">
                          {card.reading}
                        </p>
                        <h3 className="mt-2 text-6xl font-black tracking-[0.15em] drop-shadow-lg">
                          {card.name}
                        </h3>
                      </div>

                      <div className="mx-auto max-w-xs rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur-sm">
                        <p className="text-xs font-bold text-white/70">
                          推定人口
                        </p>
                        <p className="mt-1 text-2xl font-black">
                          {card.population}
                        </p>
                      </div>

                      <div className="mt-5 text-xs font-bold leading-6 text-white/90">
                        {card.description}
                      </div>

                      <div className="mt-7 flex items-center justify-center gap-2 text-xs font-black tracking-[0.2em] text-white/70">
                        <Sparkles size={14} />
                        MYOJI COLLECTION
                        <Sparkles size={14} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button
                    onClick={toggleFavorite}
                    className={`flex items-center justify-center gap-2 rounded-2xl border py-3 font-bold transition ${
                      isFavorite
                        ? "border-rose-200 bg-rose-50 text-rose-500"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    <Heart
                      size={18}
                      fill={isFavorite ? "currentColor" : "none"}
                    />
                    {isFavorite ? "お気に入り済み" : "お気に入り"}
                  </button>
                  <button
                    onClick={resetCard}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-indigo-50 py-3 font-bold text-indigo-600"
                  >
                    <RotateCcw size={17} />
                    次のガチャへ
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-[1.5rem] bg-gradient-to-br from-indigo-500 via-violet-600 to-fuchsia-600 px-5 py-10 text-center text-white">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-white/30 bg-white/15 shadow-inner">
                  <div className="flex h-20 w-20 rotate-6 items-center justify-center rounded-2xl border border-white/40 bg-white/20">
                    <Sparkles size={44} />
                  </div>
                </div>
                <p className="mt-7 text-xs font-bold tracking-[0.3em] text-white/70">
                  YOUR NEXT DESTINY
                </p>
                <h3 className="mt-2 text-2xl font-black">
                  運命の一枚を引こう
                </h3>
                <p className="mt-3 text-sm text-white/80">
                  {message}
                </p>
                <button
                  onClick={draw}
                  disabled={isSummoning}
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 text-lg font-black text-indigo-600 shadow-xl transition active:scale-95 disabled:opacity-50"
                >
                  <Zap size={21} />
                  ガチャを引く
                  <span className="text-sm font-bold">100 COIN</span>
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
            <Coins className="mx-auto text-amber-500" size={22} />
            <p className="mt-2 text-xl font-black">
              {coins.toLocaleString()}
            </p>
            <p className="mt-1 text-[10px] font-bold text-slate-400">
              所持コイン
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
            <BookOpen className="mx-auto text-indigo-500" size={22} />
            <p className="mt-2 text-xl font-black">{history.length}</p>
            <p className="mt-1 text-[10px] font-bold text-slate-400">
              発見した名字
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
            <Heart className="mx-auto text-rose-500" size={22} />
            <p className="mt-2 text-xl font-black">{favorites.length}</p>
            <p className="mt-1 text-[10px] font-bold text-slate-400">
              お気に入り
            </p>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-black tracking-widest text-indigo-500">
                COLLECTION
              </p>
              <h3 className="text-xl font-black">最近の発見</h3>
            </div>
            <Trophy className="text-amber-500" size={22} />
          </div>

          {history.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-7 text-center">
              <BookOpen className="mx-auto text-slate-300" size={30} />
              <p className="mt-3 text-sm font-bold text-slate-500">
                まだ名字を発見していません
              </p>
              <p className="mt-1 text-xs text-slate-400">
                ガチャを引いて最初の一枚を手に入れよう！
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {history.slice(0, 5).map((item, index) => (
                <div
                  key={`${item.name}-${index}`}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${rarityStyle[item.rarity].color} text-lg font-black text-white`}
                    >
                      {item.rarity}
                    </div>
                    <div>
                      <p className="font-black">{item.name}</p>
                      <p className="text-xs text-slate-400">
                        {item.reading}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="text-slate-300" size={19} />
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
          <div className="flex items-center gap-2 text-indigo-600">
            <Crown size={20} />
            <p className="font-black">名字コレクターへの道</p>
          </div>
          <p className="mt-2 text-sm leading-6 text-indigo-800/70">
            さまざまな名字を集めて、あなただけのコレクションを完成させよう。
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-indigo-100">
            <div className="h-full w-0 rounded-full bg-indigo-500" />
          </div>
          <p className="mt-2 text-right text-xs font-bold text-indigo-500">
            COLLECTION START
          </p>
        </section>

        <p className="mt-10 text-center text-[10px] font-bold tracking-[0.2em] text-slate-300">
          MYOJI GACHA · JAPANESE SURNAME COLLECTION
        </p>
      </div>
    </main>
  );
}
