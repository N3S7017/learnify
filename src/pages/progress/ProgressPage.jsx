import { storage } from "../account/storage.js";
import { useEffect, useState } from "react";
import { languages } from "../languages/languagesData.js";

const STORAGE_KEY = "learnify-progress";
const minuteOptions = [10, 20, 30, 45, 60];
const goalOptions = [3, 4, 5, 7];
const DAY_MS = 24 * 60 * 60 * 1000;

// Dates are stored as local "YYYY-MM-DD" text, for example "2026-12-12".
function toKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function daysAgo(count) {
  const date = new Date();
  date.setDate(date.getDate() - count);
  return date;
}

function loadSaved() {
  try {
    const saved = JSON.parse(storage.getItem(STORAGE_KEY));
    if (saved && saved.log && typeof saved.log === "object") return saved;
  } catch {
    // Storage can be blocked or empty. Start fresh.
  }
  return { log: {}, goalDays: 5 };
}

function getCurrentStreak(log) {
  let date = new Date();
  if (!log[toKey(date)]) date.setDate(date.getDate() - 1); // today is not done yet, so count from yesterday
  let streak = 0;
  while (log[toKey(date)]) {
    streak++;
    date.setDate(date.getDate() - 1);
  }
  return streak;
}

function getBestStreak(log) {
  const keys = Object.keys(log).sort();
  let best = 0;
  let run = 0;
  let previous = null;
  keys.forEach((key) => {
    const current = new Date(key + "T12:00:00");
    run = previous && Math.round((current - previous) / DAY_MS) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = current;
  });
  return best;
}

const badges = [
  { emoji: "🔥", title: "3-day streak", unlocked: (s) => s.best >= 3 },
  { emoji: "⚡", title: "7-day streak", unlocked: (s) => s.best >= 7 },
  { emoji: "🏆", title: "30-day streak", unlocked: (s) => s.best >= 30 },
  { emoji: "⏱️", title: "100 minutes", unlocked: (s) => s.total >= 100 },
  { emoji: "📚", title: "500 minutes", unlocked: (s) => s.total >= 500 },
  { emoji: "🌍", title: "3 languages tried", unlocked: (s) => s.languagesTried >= 3 },
];

function StatCard({ label, value }) {
  return (
    <div className="rounded-xl bg-white p-4 text-center shadow-card">
      <p className="text-3xl font-bold text-brand-700">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  );
}

function ProgressPage() {
  const [saved, setSaved] = useState(loadSaved);
  const [languageId, setLanguageId] = useState("spanish");
  const [minutes, setMinutes] = useState(20);
  const { log, goalDays } = saved;

  useEffect(() => {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore: the page still works, it just will not remember between visits.
    }
  }, [saved]);

  const todayKey = toKey(new Date());

  function logStudy() {
    const entry = log[todayKey] || { minutes: 0, byLanguage: {} };
    const byLanguage = { ...entry.byLanguage, [languageId]: (entry.byLanguage[languageId] || 0) + minutes };
    setSaved({
      ...saved,
      log: { ...log, [todayKey]: { minutes: entry.minutes + minutes, byLanguage } },
    });
  }

  // Click a day in the calendar to mark it as studied (20 min) or clear it.
  function toggleDay(key) {
    const next = { ...log };
    if (next[key]) delete next[key];
    else next[key] = { minutes: 20, byLanguage: {} };
    setSaved({ ...saved, log: next });
  }

  function resetAll() {
    if (window.confirm("Delete all your progress? This cannot be undone.")) {
      setSaved({ log: {}, goalDays: 5 });
    }
  }

  const entries = Object.values(log);
  const totalMinutes = entries.reduce((sum, entry) => sum + entry.minutes, 0);
  const minutesByLanguage = {};
  entries.forEach((entry) => {
    Object.entries(entry.byLanguage).forEach(([id, mins]) => {
      minutesByLanguage[id] = (minutesByLanguage[id] || 0) + mins;
    });
  });
  const stats = {
    streak: getCurrentStreak(log),
    best: getBestStreak(log),
    total: totalMinutes,
    days: entries.length,
    languagesTried: Object.keys(minutesByLanguage).length,
  };

  const last14 = Array.from({ length: 14 }, (_, i) => daysAgo(13 - i));
  const daysThisWeek = last14.slice(7).filter((date) => log[toKey(date)]).length;
  const goalPercent = Math.min(100, Math.round((daysThisWeek / goalDays) * 100));
  const goalReached = daysThisWeek >= goalDays;
  const maxLanguageMinutes = Math.max(1, ...Object.values(minutesByLanguage));
  const loggedToday = Boolean(log[todayKey]);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-10 pt-6">
      <h2 className="mb-1 text-2xl font-bold text-brand-800">My progress</h2>
      <p className="mb-5 text-slate-500">
        Log your study, keep your streak alive and unlock badges. Saved in this browser only.
      </p>

      <section className="rounded-xl bg-white p-5 shadow-card">
        <h3 className="mb-3 text-lg font-bold text-brand-700">
          {loggedToday ? `Today: ${log[todayKey].minutes} minutes logged` : "Log today's study"}
        </h3>
        <div className="grid gap-5 md:grid-cols-[1fr_2fr_auto] md:items-end">
          <div>
            <label htmlFor="progress-language" className="mb-2 block font-semibold text-brand-800">
              Language
            </label>
            <select
              id="progress-language"
              value={languageId}
              onChange={(event) => setLanguageId(event.target.value)}
              className="w-full rounded-lg border-2 border-brand-300 bg-white px-3 py-2"
            >
              {languages.map((l) => (
                <option key={l.id} value={l.id}>{l.flag} {l.name}</option>
              ))}
            </select>
          </div>
          <div>
            <p className="mb-2 font-semibold text-brand-800">Minutes studied</p>
            <div className="flex flex-wrap gap-2">
              {minuteOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={minutes === option}
                  onClick={() => setMinutes(option)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                    minutes === option
                      ? "bg-brand-600 text-white hover:bg-brand-700"
                      : "bg-brand-100 text-brand-800 hover:bg-brand-300"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={logStudy}
            className="cursor-pointer rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700"
          >
            Log it
          </button>
        </div>
      </section>

      <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Current streak (days)" value={`${stats.streak} 🔥`} />
        <StatCard label="Best streak (days)" value={stats.best} />
        <StatCard label="Total minutes" value={stats.total} />
        <StatCard label="Days studied" value={stats.days} />
      </div>

      <section className="mt-5 rounded-xl bg-white p-5 shadow-card">
        <h3 className="mb-1 text-lg font-bold text-brand-700">Last 14 days</h3>
        <p className="mb-3 text-sm text-slate-500">Click a day to mark it as studied or clear it.</p>
        <div className="grid grid-cols-7 gap-2">
          {last14.map((date) => {
            const key = toKey(date);
            const done = Boolean(log[key]);
            const isToday = key === todayKey;
            const label = date.toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" });
            return (
              <button
                key={key}
                type="button"
                aria-pressed={done}
                aria-label={`${label}${done ? `, ${log[key].minutes} minutes` : ", not studied"}`}
                title={done ? `${log[key].minutes} min` : "Not studied"}
                onClick={() => toggleDay(key)}
                className={`cursor-pointer rounded-lg py-2 text-center transition-colors ${
                  done
                    ? "bg-brand-600 text-white hover:bg-brand-700"
                    : "bg-brand-100 text-brand-800 hover:bg-brand-300"
                } ${isToday ? "ring-2 ring-brand-900 ring-offset-2" : ""}`}
              >
                <span className="block text-xs">{date.toLocaleDateString("en", { weekday: "short" })}</span>
                <span className="block text-lg font-bold">{done ? "✓" : date.getDate()}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <section className="rounded-xl bg-white p-5 shadow-card">
          <h3 className="mb-3 text-lg font-bold text-brand-700">Weekly goal</h3>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-sm text-slate-500">Study</span>
            {goalOptions.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={goalDays === option}
                onClick={() => setSaved({ ...saved, goalDays: option })}
                className={`cursor-pointer rounded-full px-3 py-1 text-sm transition-colors ${
                  goalDays === option
                    ? "bg-brand-600 text-white"
                    : "bg-brand-100 text-brand-800 hover:bg-brand-300"
                }`}
              >
                {option}
              </button>
            ))}
            <span className="text-sm text-slate-500">days a week</span>
          </div>
          <div
            role="progressbar"
            aria-label="Weekly goal progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={goalPercent}
            className="h-4 overflow-hidden rounded-full bg-brand-100"
          >
            <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${goalPercent}%` }} />
          </div>
          <p className="mt-2 text-sm" aria-live="polite">
            {goalReached
              ? `Goal reached! ${daysThisWeek} of ${goalDays} days in the last 7 days. 🎉`
              : `${daysThisWeek} of ${goalDays} days in the last 7 days. ${goalDays - daysThisWeek} to go.`}
          </p>
        </section>

        <section className="rounded-xl bg-white p-5 shadow-card">
          <h3 className="mb-3 text-lg font-bold text-brand-700">Minutes by language</h3>
          {stats.languagesTried === 0 ? (
            <p className="text-sm text-slate-500">Log a study session to see your languages here.</p>
          ) : (
            <ul className="space-y-3">
              {languages
                .filter((l) => minutesByLanguage[l.id])
                .sort((a, b) => minutesByLanguage[b.id] - minutesByLanguage[a.id])
                .map((l) => (
                  <li key={l.id}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>{l.flag} {l.name}</span>
                      <span className="text-slate-500">{Math.round(minutesByLanguage[l.id])} min</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-brand-100">
                      <div
                        className="h-full rounded-full bg-brand-600 transition-all"
                        style={{ width: `${(minutesByLanguage[l.id] / maxLanguageMinutes) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
            </ul>
          )}
        </section>
      </div>

      <section className="mt-5 rounded-xl bg-white p-5 shadow-card">
        <h3 className="mb-3 text-lg font-bold text-brand-700">Badges</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {badges.map((badge) => {
            const unlocked = badge.unlocked(stats);
            return (
              <div
                key={badge.title}
                className={`rounded-xl p-3 text-center ${
                  unlocked ? "bg-brand-100 text-brand-800" : "bg-slate-100 text-slate-400"
                }`}
              >
                <div className={`text-3xl ${unlocked ? "" : "grayscale"}`} aria-hidden="true">{badge.emoji}</div>
                <p className="mt-1 text-xs font-semibold">{badge.title}</p>
                <p className="text-xs">{unlocked ? "Unlocked" : "Locked"}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={resetAll}
          className="cursor-pointer rounded-lg px-4 py-2 text-sm text-red-700 underline hover:bg-red-50"
        >
          Reset all progress
        </button>
      </div>
    </main>
  );
}

export default ProgressPage;
