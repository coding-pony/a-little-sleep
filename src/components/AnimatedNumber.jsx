import { useEffect, useRef, useState } from "react";

function AnimatedNumber({ value, suffix = "" }) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValueRef = useRef(value);

  useEffect(() => {
    const fromValue = previousValueRef.current;
    const startTime = performance.now();
    const duration = 420;
    let animationFrameId = 0;

    function animate(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - (1 - progress) ** 3;
      const nextValue = Math.round(fromValue + (value - fromValue) * eased);
      setDisplayValue(nextValue);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        previousValueRef.current = value;
      }
    }

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value]);

  return <>{displayValue}{suffix}</>;
}

export default AnimatedNumber;
