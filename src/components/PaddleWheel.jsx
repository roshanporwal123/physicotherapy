// import { useRef } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import "./PaddleWheel.css";

// gsap.registerPlugin(useGSAP);

// const doctors = [
//   "cardiologist", "dentist", "dermatologist", "endocrinologist",
//   "ent-specialist", "gastroenterologist", "general-physician",
//   "gynecologist", "neurologist", "ophthalmologist",
//   "orthopedic-specialist", "pediatrician", "psychiatrist",
//   "pulmonologist", "urologist",
// ];

// const step = 360 / doctors.length;

// export default function PaddleWheel() {
//   const root = useRef(null);

//   useGSAP(
//     () => {
//       const mm = gsap.matchMedia();

//       mm.add("(prefers-reduced-motion: no-preference)", () => {
//         gsap.to(".pw-wheel", {
//           rotationY: -360,
//           duration: 40, // kam karoge to tez ghumega
//           ease: "none",
//           repeat: -1,
//         });

//         const rx = gsap.quickTo(".pw-tilt", "rotationX", { duration: 0.8 });

//         const el = root.current;
//         const move = (e) => rx((e.clientY / window.innerHeight - 0.5) * -12);

//         el.addEventListener("pointermove", move);
//         return () => el.removeEventListener("pointermove", move);
//       });
//     },
//     { scope: root }
//   );

//   return (
//     <section ref={root} className="pw-section">
//       <h2 className="pw-title">Meet Our Specialists</h2>

//       <div className="pw-stage">
//         <div className="pw-tilt">
//           <div className="pw-depth">
//             <div className="pw-wheel">
//               {doctors.map((name, i) => (
//                 <img
//                   key={name}
//                   className="pw-card"
//                   src={`/doctors/${name}.jpg`}
//                   alt={name.replaceAll("-", " ")}
//                   style={{
//                     transform: `rotateY(${i * step}deg) translateZ(var(--r))`,
//                   }}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./PaddleWheel.css";

gsap.registerPlugin(useGSAP);

const doctors = [
  "cardiologist", "dentist", "dermatologist", "endocrinologist",
  "ent-specialist", "gastroenterologist", "general-physician",
  "gynecologist", "neurologist", "ophthalmologist",
  "orthopedic-specialist", "pediatrician", "psychiatrist",
  "pulmonologist", "urologist",
];

const step = 360 / doctors.length;

export default function PaddleWheel() {
  const root = useRef(null);

  useGSAP(
    () => {
      const arms = gsap.utils.toArray(".pw-arm");
      const spin = { angle: 0 };

      const draw = () => {
        arms.forEach((arm, i) => {
          const a = i * step + spin.angle;
          gsap.set(arm, { rotationY: a });
          // peeche jaane par photo ulti (mirror) nahi dikhegi
          gsap.set(arm.firstChild, {
            scaleX: Math.cos((a * Math.PI) / 180) < 0 ? -1 : 1,
          });
        });
      };

      gsap.set(".pw-tilt", { rotationX: -14 });
      draw();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // left-right gol ghumna
        gsap.to(spin, {
          angle: 360,
          duration: 16, // kam = tez
          ease: "none",
          repeat: -1,
          onUpdate: draw,
        });

        // upar-niche tilt
        gsap.fromTo(
          ".pw-tilt",
          { rotationX: -18, rotationZ: -6 },
          {
            rotationX: 14,
            rotationZ: 6,
            duration: 3,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="pw-section">
      <h2 className="pw-title">Meet Our Specialists</h2>

      <div className="pw-stage">
        <div className="pw-tilt">
          {doctors.map((name) => (
            <div key={name} className="pw-arm">
              <img
                className="pw-card"
                src={`/doctors/${name}.jpg`}
                alt={name.replaceAll("-", " ")}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}