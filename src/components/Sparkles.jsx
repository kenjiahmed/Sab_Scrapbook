import { useMemo } from "react";

export default function Sparkles({ dark }) {
  const sparkles = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: 2 + Math.random() * 3,
      delay: Math.random() * 4,
      duration: 2.2 + Math.random() * 2.4,
    }));
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
      {sparkles.map((s) => (
        <span
          key={s.id}
          style={{
            position: "absolute",
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: dark
              ? "radial-gradient(circle, #FFE9B3 0%, rgba(255,233,179,0) 70%)"
              : "radial-gradient(circle, #FF4FA3 0%, rgba(255,79,163,0) 70%)",
            boxShadow: dark ? "0 0 6px 1px rgba(255,233,179,0.8)" : "0 0 4px 1px rgba(255,79,163,0.5)",
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
