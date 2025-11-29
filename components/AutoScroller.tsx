/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react';

type Mode = 'loop' | 'bounce' | 'once';

const FALLBACK_HEIGHT = 1800;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export default function AutoScroller() {
  const [isActive, setIsActive] = useState(true);
  const [pixelsPerSecond, setPixelsPerSecond] = useState(140);
  const [mode, setMode] = useState<Mode>('loop');
  const [direction, setDirection] = useState<1 | -1>(1);
  const rafRef = useRef<number>();
  const lastTimestampRef = useRef<number>(0);
  const isMounted = useRef(false);
  const containerHeightRef = useRef<number>(FALLBACK_HEIGHT);

  const getScrollBounds = useCallback(() => {
    const scrollHeight =
      document.documentElement.scrollHeight || containerHeightRef.current;
    const innerHeight = window.innerHeight || 0;
    return {
      max: Math.max(scrollHeight - innerHeight, 0),
      min: 0
    };
  }, []);

  const step = useCallback(
    (timestamp: number) => {
      if (!isActive) return;

      const deltaSeconds =
        (timestamp - lastTimestampRef.current || 0.016) / 1000;

      lastTimestampRef.current = timestamp;

      const { min, max } = getScrollBounds();
      const current = window.scrollY || window.pageYOffset;
      const movement = pixelsPerSecond * deltaSeconds * direction;
      const next = clamp(current + movement, min, max);

      window.scrollTo({
        top: next,
        behavior: 'instant'
      });

      const atTop = next <= min + 1;
      const atBottom = next >= max - 1;

      if (mode === 'loop' && atBottom) {
        window.scrollTo({ top: min, behavior: 'instant' });
      } else if (mode === 'bounce' && (atBottom || atTop)) {
        setDirection((prev) => (prev === 1 ? -1 : 1));
      } else if (mode === 'once' && atBottom) {
        setIsActive(false);
      }

      rafRef.current = requestAnimationFrame(step);
    },
    [isActive, pixelsPerSecond, mode, direction, getScrollBounds]
  );

  useLayoutEffect(() => {
    containerHeightRef.current =
      document.documentElement.scrollHeight || FALLBACK_HEIGHT;
  }, []);

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      lastTimestampRef.current = performance.now();
    }
    if (isActive) {
      rafRef.current = requestAnimationFrame(step);
    }
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isActive, pixelsPerSecond, mode, direction, step]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsActive(false);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const toggleActive = () => setIsActive((prev) => !prev);

  return (
    <div className="fixed left-1/2 top-6 z-50 w-[min(90vw,640px)] -translate-x-1/2 rounded-3xl border border-white/10 bg-midnight-700/80 p-4 shadow-2xl shadow-black/60 backdrop-blur">
      <div className="justify-between gap-4 md:flex md:items-center">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleActive}
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            {isActive ? 'Pause' : 'Resume'}
          </button>
          <select
            value={mode}
            onChange={(event) => setMode(event.target.value as Mode)}
            className="rounded-full border border-white/10 bg-midnight-500 px-3 py-2 text-sm outline-none transition focus:border-accent focus:text-white"
          >
            <option value="loop">Loop</option>
            <option value="bounce">Bounce</option>
            <option value="once">Once</option>
          </select>
        </div>
        <div className="mt-3 flex flex-1 flex-col gap-2 md:mt-0">
          <label className="flex items-center justify-between text-xs uppercase tracking-wide text-white/60">
            <span>Speed</span>
            <span>{pixelsPerSecond.toFixed(0)} px/s</span>
          </label>
          <input
            type="range"
            min={20}
            max={500}
            value={pixelsPerSecond}
            onChange={(event) => setPixelsPerSecond(Number(event.target.value))}
            className="accent-accent"
          />
        </div>
      </div>
    </div>
  );
}
