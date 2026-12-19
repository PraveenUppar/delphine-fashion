import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mounts heavy children (WebGL canvases) only while near the viewport,
 * and unmounts them when far away. Keeps phones smooth.
 */
export default function LazyMount({
  children,
  className,
  margin = "200px",
}: {
  children: ReactNode;
  className?: string;
  margin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return (
    <div ref={ref} className={className}>
      {on ? children : null}
    </div>
  );
}
