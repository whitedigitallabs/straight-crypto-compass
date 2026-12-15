import { useEffect, useState } from "react";

const STORAGE_KEY = "clearstart.progress";

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function useLessonProgress() {
  const [completed, setCompleted] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCompleted(readStored());
    setReady(true);
  }, []);

  const toggle = (slug) => {
    setCompleted((previous) => {
      const next = previous.includes(slug)
        ? previous.filter((item) => item !== slug)
        : [...previous, slug];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Progress is a convenience — ignore storage failures.
      }
      return next;
    });
  };

  return { completed, ready, toggle };
}