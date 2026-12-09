import { useEffect, useState } from "react";

// The screens are designed at 1440 x 1024. On desktop windows we scale that design to the window
// height so it always fits; below DESKTOP_MIN the layout flows and scrolls like a normal page.
const DESIGN_HEIGHT = 1024;
const DESKTOP_MIN = 1100;
const MIN_HEIGHT = 600; // shorter desktop windows scroll instead of shrinking the design further
const MAX_SCALE = 2.5; // lets 1440p, 4K and ultrawide screens fill up

function measure() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w <= DESKTOP_MIN || h < MIN_HEIGHT) return { w, h, scale: 1, flow: true };
  // Never scale so far that the stage gets narrower than the desktop breakpoint (tall, narrow windows).
  const scale = Math.min(MAX_SCALE, h / DESIGN_HEIGHT, w / (DESKTOP_MIN + 1));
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
