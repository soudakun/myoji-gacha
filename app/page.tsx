
"use client";

import { useState, useRef, useEffect } from "react";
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
  Settings,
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

const getPopulationNumber = (population: string) => {
  if (population.includes("数百人")) return 300;
  if (population.includes("数千人")) return 3000;
  if (population.includes("非常に珍しい")) return 1;

  const man = population.match(/([\d.]+)万人/);
  if (man) return Number(man[1]) * 10000;

  const thousand = population.match(/([\d.]+)千人/);
  if (thousand) return Number(thousand[1]) * 1000;

  const hundred = population.match(/([\d.]+)百人/);
  if (hundred) return Number(hundred[1]) * 100;

  return 0;
};

type MissionPeriod = {
  period: string;
  count: number;
  claimed: boolean;
};

type MissionProgress = {
  daily: MissionPeriod;
  weekly: MissionPeriod;
  monthly: MissionPeriod;
};

const getMissionPeriods = () => {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  const daily = `${year}-${month}-${day}`;

  const monday = new Date(year, now.getMonth(), now.getDate());
  const dayOfWeek = monday.getDay();
  monday.setDate(monday.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

  const weekly = [
    monday.getFullYear(),
    String(monday.getMonth() + 1).padStart(2, "0"),
    String(monday.getDate()).padStart(2, "0"),
  ].join("-");

  const monthly = `${year}-${month}`;

  return { daily, weekly, monthly };
};

const createMissionProgress = (): MissionProgress => {
  const periods = getMissionPeriods();

  return {
    daily: {
      period: periods.daily,
      count: 0,
      claimed: false,
    },
    weekly: {
      period: periods.weekly,
      count: 0,
      claimed: false,
    },
    monthly: {
      period: periods.monthly,
      count: 0,
      claimed: false,
    },
  };
};

export default function Home() {
  const [coins, setCoins] = useState(1000);
  const [missionProgress, setMissionProgress] = useState<MissionProgress>(() => {
  if (typeof window === "undefined") {
    return createMissionProgress();
  }

  const saved = localStorage.getItem("missionProgress");

  if (!saved) {
    return createMissionProgress();
  }

  try {
    const parsed = JSON.parse(saved) as MissionProgress;
    const current = getMissionPeriods();
    const initial = createMissionProgress();

    return {
      daily:
        parsed.daily?.period === current.daily
          ? parsed.daily
          : initial.daily,
      weekly:
        parsed.weekly?.period === current.weekly
          ? parsed.weekly
          : initial.weekly,
      monthly:
        parsed.monthly?.period === current.monthly
          ? parsed.monthly
          : initial.monthly,
    };
  } catch {
    return createMissionProgress();
  }
});
  const [count, setCount] = useState(0);
  const [singleDrawCount, setSingleDrawCount] = useState(() => {
  if (typeof window === "undefined") return 0;
  return Number(localStorage.getItem("singleDrawCount") || 0);
});
  const [card, setCard] = useState<Surname | null>(null);
  const [tenPullResults, setTenPullResults] = useState<Surname[]>([]);
const [tenPullIndex, setTenPullIndex] = useState(0);
const [isTenPullActive, setIsTenPullActive] = useState(false);
const [isTenPullSummary, setIsTenPullSummary] = useState(false);
const [isSummoning, setIsSummoning] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<Surname[]>([]);
  const [message, setMessage] = useState("運命の名字に出会おう。");
  const [soundEnabled, setSoundEnabled] = useState(true);
const [soundVolume, setSoundVolume] = useState(70);
  const [activeTab, setActiveTab] = useState("ガチャ");
  const [sortMode, setSortMode] = useState("rarity");
const [filterMode, setFilterMode] = useState("all");
const [searchText, setSearchText] = useState("");
  const isTenPullUnlocked = singleDrawCount >= 100;
const tenPullProgress = Math.min(singleDrawCount, 100);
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
  // コインが足りない場合はガチャを引かない
  if (coins < 100) {
    setMessage("コインが足りません！");
    return;
  }

  // 召喚中の重複操作を防止
  if (isSummoning) return;

  // ガチャ開始音
  playGachaSound("summon");

  // ランダムに名字を選択
  const result =
    surnames[Math.floor(Math.random() * surnames.length)];

  // コインと累計回数を更新
  setCoins((value) => value - 100);
  setCount((value) => value + 1);
  updateMissionProgress(1);

  // 単発ガチャの回数を記録
  setSingleDrawCount((prev) => {
    const next = prev + 1;
    localStorage.setItem("singleDrawCount", String(next));
    return next;
  });

  // 召喚演出を開始
  setCard(null);
  setIsSummoning(true);
  setMessage("運命の名字を召喚中...");

  // 2.4秒後にカードを公開
  window.setTimeout(() => {
    setCard(result);
    setHistory((value) => [result, ...value]);
    playGachaSound(result.rarity);
    setMessage("新しい名字を発見しました！");
    setIsSummoning(false);
  }, 2400);
}; 


const startTenPull = () => {
  if (!isTenPullUnlocked) {
    setMessage("単発ガチャを100回引くと解放されます！");
    return;
  }

  if (coins < 1000) {
    setMessage("10連ガチャには1,000コイン必要です！");
    return;
  }

  if (isSummoning || isTenPullActive) return;

  const results = Array.from({ length: 10 }, () => {
    return surnames[Math.floor(Math.random() * surnames.length)];
  });

  setCoins((value) => value - 1000);
  setCount((value) => value + 10);
  updateMissionProgress(10);
  setTenPullResults(results);
  setTenPullIndex(0);
  setIsTenPullActive(true);
  setIsTenPullSummary(false);
  setCard(null);
  setIsSummoning(true);
  setMessage("10枚の名字を召喚中...");

  playGachaSound("summon");

  window.setTimeout(() => {
    setIsSummoning(false);
    setCard(results[0]);
    setHistory((value) => [...results.slice(0, 1), ...value]);
    playGachaSound(results[0].rarity);
    setMessage("1枚目のカードが現れました！");
  }, 2400);
};

const revealNextTenPull = () => {
  const nextIndex = tenPullIndex + 1;

  if (nextIndex >= 10) {
    setIsTenPullActive(false);
    setIsTenPullSummary(true);
    setCard(null);
    return;
  }

  const nextCard = tenPullResults[nextIndex];

  setTenPullIndex(nextIndex);
  setCard(nextCard);
  setHistory((value) => [nextCard, ...value]);
  playGachaSound(nextCard.rarity);
  setMessage(`${nextIndex + 1}枚目のカードが現れました！`);
};

const closeTenPullSummary = () => {
  setIsTenPullSummary(false);
  setTenPullResults([]);
  setTenPullIndex(0);
  setCard(null);
  setMessage("次の名字との出会いを待っています。");
};

const updateMissionProgress = (amount: number) => {
  const current = getMissionPeriods();

  setMissionProgress((prev) => {
    const daily =
      prev.daily.period === current.daily
        ? prev.daily
        : { period: current.daily, count: 0, claimed: false };

    const weekly =
      prev.weekly.period === current.weekly
        ? prev.weekly
        : { period: current.weekly, count: 0, claimed: false };

    const monthly =
      prev.monthly.period === current.monthly
        ? prev.monthly
        : { period: current.monthly, count: 0, claimed: false };

    return {
      daily: { ...daily, count: daily.count + amount },
      weekly: { ...weekly, count: weekly.count + amount },
      monthly: { ...monthly, count: monthly.count + amount },
    };
  });
};

const claimMissionReward = (
  type: "daily" | "weekly" | "monthly"
) => {
  const settings = {
    daily: { target: 1, reward: 50 },
    weekly: { target: 10, reward: 200 },
    monthly: { target: 50, reward: 1000 },
  };

  const current = getMissionPeriods();
  const mission = missionProgress[type];
  const period = current[type];

  const currentMission =
    mission.period === period
      ? mission
      : { period, count: 0, claimed: false };

  if (currentMission.count < settings[type].target) return;

  if (currentMission.claimed) return;

  setMissionProgress((prev) => ({
    ...prev,
    [type]: {
      ...currentMission,
      claimed: true,
    },
  }));

  setCoins((value) => value + settings[type].reward);
  setMessage("ミッション報酬を獲得しました！");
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
  useEffect(() => {
  localStorage.setItem(
    "missionProgress",
    JSON.stringify(missionProgress)
  );
}, [missionProgress]);

  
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
    <div className={`${activeTab === "ガチャ" ? "flex" : "hidden"} mx-auto w-full max-w-xl min-h-0 flex-1 flex-col px-4 py-2`}>
      {/* タイトル */}
      <section className="shrink-0 py-1 text-center">
        <div className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-bold text-indigo-600">
          <Sparkles size={12} />
          日本全国の名字をコレクション
        </div>
        <h2 className="mt-0.5 text-lg font-black leading-tight">
          運命の名字と出会おう。
        </h2>
      </section>

      {/* ガチャエリア */}
      <section className="flex min-h-0 flex-1 flex-col">
        
{/* 10連ガチャ解放進捗 */}
<div className="mb-1 shrink-0 rounded-xl border border-indigo-100 bg-white px-3 py-1.5">
  <div className="flex items-center justify-between gap-2">
    <p className="text-[10px] font-black text-slate-700">
      {isTenPullUnlocked ? "✨ 10連ガチャ解放！" : "10連ガチャ解放まで"}
    </p>
    <p className="text-[10px] font-black text-indigo-600">
      {tenPullProgress} / 100回
      {!isTenPullUnlocked && `（あと${100 - tenPullProgress}回）`}
    </p>
  </div>
  <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-100">
    <div
      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 transition-all duration-500"
      style={{ width: `${tenPullProgress}%` }}
    />
  </div>
</div>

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

        <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-indigo-100 bg-white p-2 shadow-lg shadow-indigo-100/40">
          {isTenPullSummary ? (
  <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
    <div className="shrink-0 py-2 text-center">
      <p className="text-[9px] font-black tracking-widest text-indigo-500">
        10 PULL RESULT
      </p>
      <h3 className="text-xl font-black">10連ガチャ結果</h3>
      <p className="text-xs text-slate-500">今回出会った10個の名字</p>
    </div>

    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="grid grid-cols-2 gap-2">
        {tenPullResults.map((result, index) => {
          const resultStyle = rarityStyle[result.rarity];

          return (
            <div
              key={`${index}-${result.name}`}
              className={`rounded-xl border ${resultStyle.border} bg-gradient-to-br ${resultStyle.color} p-2 text-center text-white`}
            >
              <p className="text-[9px] font-black">
                {index + 1}枚目 · {result.rarity}
              </p>
              <p className="mt-1 text-xl font-black">{result.name}</p>
              <p className="text-[10px] font-bold text-white/80">
                {result.reading}
              </p>
            </div>
          );
        })}
      </div>
    </div>

    <button
      onClick={closeTenPullSummary}
      className="mt-2 shrink-0 rounded-xl bg-indigo-600 py-3 text-sm font-black text-white"
    >
      ガチャ画面に戻る
    </button>
  </div>
) : isSummoning ? (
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
                <div className="relative z-10 flex flex-col items-center justify-center px-2 py-1 text-center">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-[9px] font-black tracking-widest">
                    <Star size={11} />
                    {style.label}
                  </span>
                  <p className="mt-3 text-xs font-bold tracking-widest text-white/80">
                    {card.reading}
                  </p>
                  <h3 className="mt-1 text-4xl font-black tracking-widest drop-shadow-lg">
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
                  <p className="mt-2 max-w-xs px-2 text-[9px] font-bold leading-4 text-white/90 break-words">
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
  onClick={isTenPullActive ? revealNextTenPull : resetCard}
  className="flex items-center justify-center gap-1 rounded-xl bg-indigo-50 py-2.5 text-xs font-bold text-indigo-600"
>
  {isTenPullActive ? (
    <>
      <ChevronRight size={15} />
      {tenPullIndex === 9 ? "10枚の結果を見る" : "次のカードへ"}
    </>
  ) : (
    <>
      <RotateCcw size={15} />
      次のガチャへ
    </>
  )}
</button>

              </div>
            </div>
          ) : (
            
<div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-indigo-500 via-violet-600 to-fuchsia-600 px-3 text-center text-white">
  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15">
    <div className="flex h-12 w-12 rotate-6 items-center justify-center rounded-2xl border border-white/40 bg-white/20">
      <Sparkles size={30} />
    </div>
  </div>

  <p className="mt-2 text-[9px] font-bold tracking-[0.3em] text-white/70">
    YOUR NEXT DESTINY
  </p>

  <h3 className="mt-1 text-lg font-black">
    運命の一枚を引こう
  </h3>

  <p className="mt-1 text-[11px] text-white/80">
    {message}
  </p>

  
<div className="mt-3 grid w-full shrink-0 grid-cols-2 gap-2">
  <button
    onClick={draw}
    disabled={isSummoning || coins < 100 || isTenPullActive}
    className="flex items-center justify-center gap-1 rounded-xl bg-white py-3 text-sm font-black text-indigo-600 shadow-xl transition active:scale-95 disabled:opacity-50"
  >
    <Zap size={17} />
    単発ガチャ
    <span className="text-[10px]">100</span>
  </button>

  <button
    onClick={startTenPull}
    disabled={!isTenPullUnlocked || coins < 1000 || isSummoning || isTenPullActive}
    className="flex items-center justify-center gap-1 rounded-xl bg-amber-300 py-3 text-sm font-black text-amber-950 shadow-xl transition active:scale-95 disabled:opacity-40"
  >
    <Sparkles size={17} />
    10連ガチャ
    <span className="text-[10px]">1,000</span>
  </button>
</div>


</div>

          )}
        </div>
      </section>
      
{/* ステータス */}
<section className="mt-1 grid shrink-0 grid-cols-3 gap-1.5">
  <div className="flex items-center justify-center gap-1 rounded-lg border border-slate-100 bg-white px-1 py-1.5">
    <Coins className="text-amber-500" size={14} />
    <div>
      <p className="text-xs font-black">{coins.toLocaleString()}</p>
      <p className="text-[8px] font-bold text-slate-400">所持コイン</p>
    </div>
  </div>

  <div className="flex items-center justify-center gap-1 rounded-lg border border-slate-100 bg-white px-1 py-1.5">
    <BookOpen className="text-indigo-500" size={14} />
    <div>
      <p className="text-xs font-black">{history.length}</p>
      <p className="text-[8px] font-bold text-slate-400">発見した名字</p>
    </div>
  </div>

  <div className="flex items-center justify-center gap-1 rounded-lg border border-slate-100 bg-white px-1 py-1.5">
    <Heart className="text-rose-500" size={14} />
    <div>
      <p className="text-xs font-black">{favorites.length}</p>
      <p className="text-[8px] font-bold text-slate-400">お気に入り</p>
    </div>
  </div>
</section>

    </div>

    {/* 各タブの画面 */}
    {activeTab !== "ガチャ" && (
      <div className="mx-auto flex w-full max-w-xl min-h-0 flex-1 flex-col overflow-y-auto px-4 py-4">

        
        {/* 図鑑 */}
        {activeTab === "図鑑" && (() => {
          const obtainedNames = new Set(history.map((item) => item.name));

          const filteredSurnames = surnames
            .filter((surname) => {
              const obtained = obtainedNames.has(surname.name);

              if (filterMode === "obtained" && !obtained) return false;
              if (filterMode === "unobtained" && obtained) return false;

              const keyword = searchText.trim();
              if (
                keyword &&
                !surname.name.includes(keyword) &&
                !surname.reading.includes(keyword)
              ) return false;

              return true;
            })
            .sort((a, b) => {
              if (sortMode === "rarity") {
                const order = ["N", "R", "SR", "SSR", "UR", "LR"];
                return order.indexOf(a.rarity) - order.indexOf(b.rarity);
              }

              if (sortMode === "obtained") {
                const aIndex = history.findIndex((item) => item.name === a.name);
                const bIndex = history.findIndex((item) => item.name === b.name);

                if (aIndex === -1 && bIndex === -1) return 0;
                if (aIndex === -1) return 1;
                if (bIndex === -1) return -1;

                return aIndex - bIndex;
              }

              if (sortMode === "populationDesc") {
                return getPopulationNumber(b.population) - getPopulationNumber(a.population);
              }

              if (sortMode === "populationAsc") {
                return getPopulationNumber(a.population) - getPopulationNumber(b.population);
              }

              if (sortMode === "alphabetical") {
                return a.reading.localeCompare(b.reading, "ja");
              }

              return 0;
            });

          return (
            <section>
              <p className="text-xs font-black tracking-widest text-indigo-500">
                MYOJI LIBRARY
              </p>
              <h2 className="mt-1 text-2xl font-black">名字図鑑</h2>
              <p className="mt-1 text-sm text-slate-500">
                並び替えや検索で、名字を探そう。
              </p>

              {/* 収集状況 */}
              <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-bold">図鑑の収集状況</span>
                  <span className="font-black text-indigo-600">
                    {obtainedNames.size} / {surnames.length}
                  </span>
                </div>

                <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500"
                    style={{
                      width: `${(obtainedNames.size / surnames.length) * 100}%`,
                    }}
                  />
                </div>

                <p className="mt-2 text-right text-xs font-bold text-slate-400">
                  {Math.floor((obtainedNames.size / surnames.length) * 100)}% COMPLETE
                </p>
              </div>

              {/* 検索 */}
              <div className="mt-4">
                <input
                  type="text"
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  placeholder="名字・読み方で検索"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400"
                />
              </div>

              {/* 並び替え */}
              <div className="mt-4">
                <p className="mb-2 text-xs font-black text-slate-500">
                  並び替え
                </p>
                <select
                  value={sortMode}
                  onChange={(event) => setSortMode(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-bold text-slate-700 outline-none"
                >
                  <option value="rarity">レアリティ順</option>
                  <option value="obtained">取得順（新しい順）</option>
                  <option value="populationDesc">人口が多い順</option>
                  <option value="populationAsc">人口が少ない順</option>
                  <option value="alphabetical">五十音順</option>
                </select>
              </div>

              {/* 絞り込み */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { value: "all", label: "すべて" },
                  { value: "obtained", label: "発見済み" },
                  { value: "unobtained", label: "未発見" },
                ].map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setFilterMode(filter.value)}
                    className={`rounded-xl py-2.5 text-xs font-bold ${
                      filterMode === filter.value
                        ? "bg-indigo-600 text-white"
                        : "bg-white text-slate-500 border border-slate-200"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {/* 名字一覧 */}
              <div className="mt-4 flex items-center justify-between">
                <h3 className="font-black">名字一覧</h3>
                <span className="text-xs font-bold text-slate-400">
                  {filteredSurnames.length}件
                </span>
              </div>

              <div className="mt-2 space-y-2">
                {filteredSurnames.map((surname) => {
                  const obtained = obtainedNames.has(surname.name);
                  const rarity = rarityStyle[surname.rarity];

                  return (
                    <div
                      key={surname.name}
                      className={`flex items-center gap-3 rounded-2xl border bg-white p-3 ${
                        obtained ? rarity.border : "border-slate-100"
                      }`}
                    >
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${
                          obtained
                            ? `bg-gradient-to-br ${rarity.color} text-white`
                            : "bg-slate-100 text-slate-300"
                        }`}
                      >
                        {obtained ? (
                          <span className="text-xl font-black">
                            {surname.name}
                          </span>
                        ) : (
                          <span className="text-xl font-black">?</span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-black">
                          {obtained ? surname.name : "？？？？"}
                        </p>
                        <p className="text-xs text-slate-500">
                          {obtained ? surname.reading : "未発見"}
                        </p>
                        <p className="mt-1 text-[10px] font-bold text-indigo-500">
                          {surname.rarity} · {rarity.label}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          人口：{surname.population}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-2 py-1 text-[10px] font-black ${
                          obtained
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {obtained ? "発見済み" : "未発見"}
                      </span>
                    </div>
                  );
                })}

                {filteredSurnames.length === 0 && (
                  <div className="rounded-2xl bg-white p-8 text-center">
                    <p className="font-bold text-slate-500">
                      該当する名字がありません
                    </p>
                  </div>
                )}
              </div>
            </section>
          );
        })()}


{/* ミッション */}
{activeTab === "ミッション" && (() => {
  const current = getMissionPeriods();

  const missions = [
    {
      type: "daily" as const,
      title: "デイリーミッション",
      subtitle: "毎日挑戦しよう",
      target: 1,
      reward: 50,
      progress:
        missionProgress.daily.period === current.daily
          ? missionProgress.daily.count
          : 0,
      claimed:
        missionProgress.daily.period === current.daily &&
        missionProgress.daily.claimed,
      icon: "☀️",
    },
    {
      type: "weekly" as const,
      title: "ウィークリーミッション",
      subtitle: "1週間のチャレンジ",
      target: 10,
      reward: 200,
      progress:
        missionProgress.weekly.period === current.weekly
          ? missionProgress.weekly.count
          : 0,
      claimed:
        missionProgress.weekly.period === current.weekly &&
        missionProgress.weekly.claimed,
      icon: "🏆",
    },
    {
      type: "monthly" as const,
      title: "マンスリーミッション",
      subtitle: "1か月の大きな目標",
      target: 50,
      reward: 1000,
      progress:
        missionProgress.monthly.period === current.monthly
          ? missionProgress.monthly.count
          : 0,
      claimed:
        missionProgress.monthly.period === current.monthly &&
        missionProgress.monthly.claimed,
      icon: "👑",
    },
  ];

  return (
    <section>
      <p className="text-xs font-black tracking-widest text-indigo-500">
        CHALLENGE
      </p>

      <h2 className="mt-1 text-2xl font-black">ミッション</h2>

      <p className="mt-1 text-sm text-slate-500">
        挑戦を達成してコインを獲得しよう！
      </p>

      <div className="mt-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-4 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-white/70">
              MISSION REWARD
            </p>
            <p className="mt-1 text-lg font-black">
              毎日挑戦してコインをGET！
            </p>
          </div>
          <Trophy size={34} />
        </div>
      </div>

      {missions.map((mission) => {
        const completed = mission.progress >= mission.target;

        return (
          <div
            key={mission.type}
            className="mt-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{mission.icon}</span>
                <div>
                  <h3 className="font-black">
                    {mission.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {mission.subtitle}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-amber-50 px-3 py-2 text-center text-amber-600">
                <Coins size={18} className="mx-auto" />
                <p className="text-xs font-black">
                  {mission.reward}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs font-bold text-slate-500">
                ガチャを引く
              </p>
              <p className="text-xs font-black text-indigo-600">
                {Math.min(mission.progress, mission.target)}
                {" / "}
                {mission.target}回
              </p>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 transition-all duration-500"
                style={{
                  width: `${Math.min(
                    (mission.progress / mission.target) * 100,
                    100
                  )}%`,
                }}
              />
            </div>

            <div className="mt-3">
              {mission.claimed ? (
                <div className="rounded-xl bg-emerald-50 py-3 text-center text-sm font-black text-emerald-600">
                  <span>✓ 報酬受け取り済み</span>
                </div>
              ) : completed ? (
                <button
                  onClick={() => claimMissionReward(mission.type)}
                  className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 py-3 text-sm font-black text-white shadow-md transition active:scale-95"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Coins size={17} />
                    {mission.reward.toLocaleString()}コインを受け取る
                  </span>
                </button>
              ) : (
                <div className="rounded-xl bg-slate-50 py-3 text-center text-xs font-bold text-slate-400">
                  {mission.target - mission.progress}回で達成！
                </div>
              )}
            </div>
          </div>
        );
      })}

      <p className="mt-4 text-center text-[10px] leading-5 text-slate-400">
        ※進捗と報酬の受け取り状況は、この端末のブラウザに保存されます。
      </p>
    </section>
  );
})()}

        {/* お気に入り */}
        {activeTab === "お気に入り" && (
          <section>
            <p className="text-xs font-black tracking-widest text-rose-500">YOUR FAVORITES</p>
            <h2 className="mt-1 text-2xl font-black">お気に入り</h2>
            <p className="mt-1 text-sm text-slate-500">お気に入りに登録した名字。</p>

            {favorites.length === 0 ? (
              <div className="mt-6 rounded-2xl bg-white p-8 text-center shadow-sm">
                <Heart size={40} className="mx-auto text-rose-200" />
                <p className="mt-3 font-black">まだ登録されていません</p>
                <p className="mt-1 text-xs text-slate-400">ガチャで出会った名字をお気に入りに登録しよう。</p>
                <button
                  onClick={() => setActiveTab("ガチャ")}
                  className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white"
                >
                  ガチャへ戻る
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-2">
                {favorites.map((name) => {
                  const surname = surnames.find((item) => item.name === name);
                  if (!surname) return null;
                  const rarity = rarityStyle[surname.rarity];

                  return (
                    <div key={name} className={`flex items-center gap-3 rounded-2xl border bg-white p-3 ${rarity.border}`}>
                      <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${rarity.color} text-xl font-black text-white`}>
                        {surname.name}
                      </div>
                      <div className="flex-1">
                        <p className="font-black">{surname.name}</p>
                        <p className="text-xs text-slate-500">{surname.reading}</p>
                        <p className="text-[10px] font-bold text-indigo-500">{surname.rarity}</p>
                      </div>
                      <button
                        onClick={() => setFavorites((value) => value.filter((item) => item !== name))}
                        className="rounded-full bg-rose-50 p-3 text-rose-500"
                        aria-label={`${name}をお気に入りから削除`}
                      >
                        <Heart size={18} fill="currentColor" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* 設定 */}
        {activeTab === "設定" && (
          <section>
            <p className="text-xs font-black tracking-widest text-indigo-500">SETTINGS</p>
            <h2 className="mt-1 text-2xl font-black">設定</h2>
            <p className="mt-1 text-sm text-slate-500">アプリの動作をカスタマイズ。</p>

            <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
              <h3 className="font-black">サウンド設定</h3>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-600">サウンド</span>
                <button
                  type="button"
                  onClick={() => setSoundEnabled((value) => !value)}
                  className={`rounded-full px-4 py-2 text-xs font-black ${soundEnabled ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-500"}`}
                >
                  {soundEnabled ? "ON" : "OFF"}
                </button>
              </div>
              <div className="mt-5">
                <div className="flex justify-between text-sm font-bold text-slate-600">
                  <span>音量</span>
                  <span>{soundVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={soundVolume}
                  onChange={(event) => setSoundVolume(Number(event.target.value))}
                  disabled={!soundEnabled}
                  className="mt-3 w-full accent-indigo-600"
                />
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
              <h3 className="font-black">プレイデータ</h3>
              <div className="mt-3 flex justify-between border-b border-slate-100 py-3 text-sm">
                <span className="text-slate-500">累計ガチャ回数</span>
                <strong>{count}回</strong>
              </div>
              <div className="flex justify-between border-b border-slate-100 py-3 text-sm">
                <span className="text-slate-500">発見した名字</span>
                <strong>{new Set(history.map((item) => item.name)).size}種類</strong>
              </div>
              <div className="flex justify-between py-3 text-sm">
                <span className="text-slate-500">お気に入り</span>
                <strong>{favorites.length}種類</strong>
              </div>
            </div>
          </section>
        )}
      </div>
    )}

    {/* 下部タブメニュー */}
    <nav className="z-20 grid w-full shrink-0 grid-cols-5 border-t border-slate-200 bg-white px-1 pb-[max(env(safe-area-inset-bottom),8px)] pt-2">
      {[
        { name: "ガチャ", icon: Sparkles },
        { name: "図鑑", icon: BookOpen },
        { name: "ミッション", icon: Trophy },
        { name: "お気に入り", icon: Heart },
        { name: "設定", icon: Settings },
      ].map((tab) => {
        const Icon = tab.icon;
        const selected = activeTab === tab.name;

        return (
          <button
            key={tab.name}
            type="button"
            onClick={() => setActiveTab(tab.name)}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl py-2 text-[10px] font-bold transition ${
              selected ? "bg-indigo-50 text-indigo-600" : "text-slate-400"
            }`}
          >
            <Icon size={20} strokeWidth={selected ? 2.7 : 2} />
            <span>{tab.name}</span>
          </button>
        );
      })}
    </nav>

    {/* LR限定演出 */}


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
}
