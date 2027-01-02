// import React, { useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import "./Diseases.css";

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// const data = [
//   { icon: "🦴", name: "Back Pain", type: "Orthopedic", color: "#e8590c", bg: "#fff1e6", text: "Targeted therapy to relieve lower and upper back pain and restore mobility." },
//   { icon: "🦵", name: "Knee Pain", type: "Orthopedic", color: "#1971c2", bg: "#e7f3ff", text: "Personalized care to reduce knee stiffness and improve joint strength." },
//   { icon: "💪", name: "Frozen Shoulder", type: "Orthopedic", color: "#7048e8", bg: "#f1edff", text: "Guided treatment to regain comfortable, full shoulder movement." },
//   { icon: "🧠", name: "Stroke Rehabilitation", type: "Neurological", color: "#c2255c", bg: "#ffeaf2", text: "Structured training to rebuild movement, balance and independence." },
//   { icon: "⚡", name: "Sciatica", type: "Neurological", color: "#b7791f", bg: "#fff8db", text: "Focused therapy to ease nerve pain from the lower back to the leg." },
//   { icon: "🏃", name: "Sports Injuries", type: "Sports", color: "#2b8a3e", bg: "#e9f9ec", text: "Recovery programs for sprains and muscle injuries for a safe return to activity." },
//   { icon: "❤️", name: "Blood Pressure", type: "General", color: "#e03131", bg: "#ffecec", text: "Routine check-ups and practical lifestyle guidance for heart health." },
//   { icon: "🩸", name: "Diabetes", type: "General", color: "#0c8599", bg: "#e3f8fb", text: "Regular monitoring and guidance to help you manage your condition." },
// ];

// const types = ["All", ...new Set(data.map((d) => d.type))];

// const Diseases = () => {
//   const [type, setType] = useState("All");
//   const ref = useRef(null);
//   const list = type === "All" ? data : data.filter((d) => d.type === type);

//   useGSAP(() => {
//     gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
//       const grid = ref.current.querySelector(".d-grid");
//       grid.classList.add("row");

//       const distance = () => grid.scrollWidth - grid.clientWidth;

//       if (distance() > 0) {
//         const move = gsap.to(".d-card", {
//           x: () => -distance(),
//           ease: "none",
//           scrollTrigger: {
//             trigger: ref.current,
//             start: "top top",
//             end: () => `+=${distance()}`,
//             pin: true,
//             scrub: 1,
//             invalidateOnRefresh: true,
//           },
//         });

//         gsap.utils.toArray(".d-card").forEach((card) => {
//           gsap.from(card, {
//             scale: 0.7,
//             rotation: 8,
//             opacity: 0.3,
//             scrollTrigger: {
//               trigger: card,
//               containerAnimation: move,
//               start: "left right",
//               end: "left 65%",
//               scrub: true,
//             },
//           });
//         });
//       }

//       ScrollTrigger.refresh();
//       return () => grid.classList.remove("row");
//     });
//   }, { scope: ref, dependencies: [type], revertOnUpdate: true });

//   return (
//     <section ref={ref} className="diseases">
//       <h2>Conditions We <span>Care For</span></h2>
//       <p>Expert, patient-focused care designed to help you move and live better.</p>
//       <div className="d-tabs">
//         {types.map((t) => (
//           <button key={t} className={t === type ? "active" : ""} onClick={() => setType(t)}>{t}</button>
//         ))}
//       </div>
//       <div className="d-grid">
//         {list.map((d) => (
//           <div className="d-card" key={type + d.name} style={{ "--c": d.color, "--bg": d.bg }}>
//             <span className="d-icon">{d.icon}</span>
//             <h3>{d.name}</h3>
//             <p>{d.text}</p>
//             <Link to="/contact">Book a Consultation →</Link>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Diseases;

import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Diseases.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const data = [
  { icon: "🦴", name: "Back Pain", type: "Orthopedic", color: "#e8590c", bg: "#fff1e6", text: "Targeted therapy to relieve lower and upper back pain and restore mobility." },
  { icon: "🦵", name: "Knee Pain", type: "Orthopedic", color: "#1971c2", bg: "#e7f3ff", text: "Personalized care to reduce knee stiffness and improve joint strength." },
  { icon: "💪", name: "Frozen Shoulder", type: "Orthopedic", color: "#7048e8", bg: "#f1edff", text: "Guided treatment to regain comfortable, full shoulder movement." },
  { icon: "🧠", name: "Stroke Rehabilitation", type: "Neurological", color: "#c2255c", bg: "#ffeaf2", text: "Structured training to rebuild movement, balance and independence." },
  { icon: "⚡", name: "Sciatica", type: "Neurological", color: "#b7791f", bg: "#fff8db", text: "Focused therapy to ease nerve pain from the lower back to the leg." },
  { icon: "🏃", name: "Sports Injuries", type: "Sports", color: "#2b8a3e", bg: "#e9f9ec", text: "Recovery programs for sprains and muscle injuries for a safe return to activity." },
  { icon: "❤️", name: "Blood Pressure", type: "General", color: "#e03131", bg: "#ffecec", text: "Routine check-ups and practical lifestyle guidance for heart health." },
  { icon: "🩸", name: "Diabetes", type: "General", color: "#0c8599", bg: "#e3f8fb", text: "Regular monitoring and guidance to help you manage your condition." },
];

const types = ["All", ...new Set(data.map((d) => d.type))];

const Diseases = () => {
  const [type, setType] = useState("All");
  const ref = useRef(null);
  const list = type === "All" ? data : data.filter((d) => d.type === type);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const grid = ref.current.querySelector(".d-grid");
      const cards = gsap.utils.toArray(".d-card");
      grid.classList.add("row");

      const state = { p: 0 };

      const render = () => {
        const step = cards[0].offsetWidth + 22; // card + gap
        const loop = Math.max(cards.length * step, grid.clientWidth + step);

        cards.forEach((card, i) => {
          const base = i * step;
          const pos = gsap.utils.wrap(-step, loop - step, base - state.p * loop);
          const wave = Math.abs((((pos / 320) % 2) + 2) % 2 - 1); // zigzag
          gsap.set(card, { x: pos - base, y: wave * 90, rotation: (wave - 0.5) * 10 });
        });
      };

      render();

      const tween = gsap.to(state, {
        p: 1,
        // duration: Math.max(cards.length * 4, 20), // bada number = slow
        duration: cards.length * 2,
        ease: "none",
        repeat: -1,
        onUpdate: render,
      });

      const pause = () => tween.pause();
      const play = () => tween.play();
      grid.addEventListener("mouseenter", pause);
      grid.addEventListener("mouseleave", play);

      return () => {
        grid.removeEventListener("mouseenter", pause);
        grid.removeEventListener("mouseleave", play);
        grid.classList.remove("row");
        gsap.set(cards, { clearProps: "transform" });
      };
    });
  }, { scope: ref, dependencies: [type], revertOnUpdate: true }); 

  return (
    <section ref={ref} className="diseases">
      <h2>Conditions We <span>Care For</span></h2>
      <p>Expert, patient-focused care designed to help you move and live better.</p>
      <div className="d-tabs">
        {types.map((t) => (
          <button key={t} className={t === type ? "active" : ""} onClick={() => setType(t)}>{t}</button>
        ))}
      </div>
      <div className="d-grid">
        {list.map((d) => (
          <div className="d-card" key={type + d.name} style={{ "--c": d.color, "--bg": d.bg }}>
            <span className="d-icon">{d.icon}</span>
            <h3>{d.name}</h3>
            <p>{d.text}</p>
            <Link to="/contact">Book a Consultation →</Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Diseases;