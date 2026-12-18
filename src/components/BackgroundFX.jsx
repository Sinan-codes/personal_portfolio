import { useEffect, useRef } from "react";

export default function BackgroundFX() {
  const glowRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let cx = 0;
    let cy = 0;

    const update = () => {
      raf = 0;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cx - 300}px, ${cy - 300}px, 0)`;
        glowRef.current.style.opacity = "1";
      }
      // Feed cursor position to every .glow-card so its border lights up by proximity.
      document.querySelectorAll(".glow-card").forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${cx - r.left}px`);
        el.style.setProperty("--my", `${cy - r.top}px`);
      });
    };

    const onMove = (e) => {
      cx = e.clientX;
      cy = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
        <div className="animate-float absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="animate-float-slow absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-cyan-600/15 blur-[120px]" />
        <div className="animate-float absolute bottom-0 left-1/4 h-[24rem] w-[24rem] rounded-full bg-teal-500/10 blur-[110px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" />
        <div
          ref={glowRef}
          className="absolute top-0 left-0 h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-700 [background:radial-gradient(circle,rgba(34,211,238,0.09),rgba(59,130,246,0.05)_40%,transparent_70%)]"
        />
      </div>
      <div className="grain pointer-events-none fixed inset-0 z-[70]" />
    </>
  );
}
