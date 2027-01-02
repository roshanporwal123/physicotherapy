import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./MedicalCursor.css";

gsap.registerPlugin(useGSAP);

export default function MedicalCursor() {
  const ref = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const el = ref.current;
      gsap.set(el, { xPercent: -50, yPercent: -50 });

      const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });

      const move = (e) => {
        x(e.clientX);
        y(e.clientY);
        el.classList.add("is-on");
        el.classList.toggle("is-card", !!e.target.closest?.(".doc-card"));
      };

      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    });
  });

  return (
    <div ref={ref} className="med-cursor" aria-hidden="true">
      <span />
    </div>
  );
}