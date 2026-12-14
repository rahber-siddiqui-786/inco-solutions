import { useEffect, useRef } from "react";
import { animate } from "framer-motion";

export const AnimatedNumber = ({ value, format, ...rest }) => {
  const ref = useRef(null);
  const prev = useRef(value);
  useEffect(() => {
    const controls = animate(prev.current, value, {
      duration: 0.6,
      ease: "easeOut",
      onUpdate: (v) => { if (ref.current) ref.current.textContent = format(v); },
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, format]);
  return <span ref={ref} {...rest}>{format(value)}</span>;
};
