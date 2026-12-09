import { useEffect, useState } from "react";

// The screens are designed at 1440 x 1024. On desktop windows we scale that design to the window
// height so it always fits; below DESKTOP_MIN the layout flows and scrolls like a normal page.
const DESIGN_HEIGHT = 1024;
const DESKTOP_MIN = 1100;
const MIN_SCALE = 0.6;
const MAX_SCALE = 1.25;

function measure() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w <= DESKTOP_MIN) return { w, h, scale: 1, flow: true };
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, h / DESIGN_HEIGHT));
  return { w, h, scale, flow: false };
}

export default function Fit({ children }) {
  const [m, setM] = useState(measure);

  useEffect(() => {
    const onResize = () => setM(measure());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (m.flow) return <div className="fit--flow">{children}</div>;

  return (
    <div className="fit">
      <div
        className="fit__stage"
        style={{
          width: m.w / m.scale,
          height: m.h / m.scale,
          transform: `scale(${m.scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
