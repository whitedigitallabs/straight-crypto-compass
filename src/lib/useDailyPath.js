import { useCallback, useEffect, useState } from "react";
import { todayKey } from "@/lib/dailyPath";

const STORAGE_KEY = "cryptosapling.dailyPath";

const EMPTY = {
  dateKey: "",
  learn: false,
  practice: false,
  grow: false,
};

function readStored(expectedKey) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") return { ...EMPTY, dateKey: expectedKey };
    if (parsed.dateKey !== expectedKey) return { ...EMPTY, dateKey: expectedKey };
    return {
      dateKey: expectedKey,
      learn: Boolean(parsed.learn),
      practice: Boolean(parsed.practice),
      grow: Boolean(parsed.grow),
    };
  } catch {
    return { ...EMPTY, dateKey: expectedKey };
  }
}

function writeStored(next) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Daily progress is a convenience — ignore storage failures.
  }
}

export default function useDailyPath() {
  const [state, setState] = useState({ ...EMPTY, dateKey: todayKey() });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const key = todayKey();
    setState(readStored(key));
    setReady(true);
  }, []);

  const mark = useCallback((stepId) => {
    setState((previous) => {
      const key = todayKey();
      const base = previous.dateKey === key ? previous : { ...EMPTY, dateKey: key };
      if (base[stepId]) return base;
      const next = { ...base, [stepId]: true, dateKey: key };
      writeStored(next);
      return next;
    });
  }, []);

  const resetToday = useCallback(() => {
    const key = todayKey();
    const next = { ...EMPTY, dateKey: key };
    writeStored(next);
    setState(next);
  }, []);

  return { ...state, ready, mark, resetToday };
}
