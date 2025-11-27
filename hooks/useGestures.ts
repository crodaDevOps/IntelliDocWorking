import { useCallback, useRef, useState } from 'react';

// --- Double Tap Hook ---
interface UseDoubleTapOptions {
  onSingleTap?: () => void;
  onDoubleTap?: () => void;
  latency?: number;
}

export const useDoubleTap = ({
  onSingleTap,
  onDoubleTap,
  latency = 300,
}: UseDoubleTapOptions) => {
  const [clickCount, setClickCount] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      // Prevent default to avoid ghost clicks on touch devices if needed, 
      // but usually better handled by caller if necessary.
      
      setClickCount((prev) => prev + 1);

      if (clickCount === 0) {
        timerRef.current = setTimeout(() => {
          setClickCount(0);
          if (onSingleTap) onSingleTap();
        }, latency);
      } else {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        setClickCount(0);
        if (onDoubleTap) onDoubleTap();
      }
    },
    [clickCount, latency, onSingleTap, onDoubleTap]
  );

  return handleClick;
};

// --- Long Press Hook ---
interface UseLongPressOptions {
  onLongPress: () => void;
  delay?: number;
}

export const useLongPress = ({ onLongPress, delay = 2000 }: UseLongPressOptions) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const targetRef = useRef<EventTarget | null>(null);

  const start = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      targetRef.current = e.target;
      timeoutRef.current = setTimeout(() => {
        onLongPress();
      }, delay);
    },
    [onLongPress, delay]
  );

  const clear = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  return {
    onMouseDown: (e: React.MouseEvent) => start(e),
    onTouchStart: (e: React.TouchEvent) => start(e),
    onMouseUp: clear,
    onMouseLeave: clear,
    onTouchEnd: clear,
  };
};