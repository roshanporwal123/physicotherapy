import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { doctors } from "../data/doctors";
import DoctorPhoto from "./DoctorPhoto";
import BookingModal from "./BookingModal";
import "./doctors.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);
const motion = "(prefers-reduced-motion: no-preference)";

export default function SpecialistDoctors() {
  const root = useRef(null);
  const [filter, setFilter] = useState("All");
  const [booking, setBooking] = useState(null);
  const shown = doctors.filter((d) => filter === "All" || d.speciality === filter);

  useGSAP(() => {
    gsap.matchMedia().add(motion, () => {
      gsap.from(".word > span", {
        yPercent: 110, stagger: 0.12, duration: 0.9, ease: "power4.out",
        scrollTrigger: { trigger: ".docs-head", start: "top 80%" },
      });
      gsap.fromTo(".ecg path", { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: ".docs-head", start: "top 85%", end: "bottom 35%", scrub: 1 },
      });
    });
  }, { scope: root });

  useGSAP(() => {
    gsap.matchMedia().add(motion, () => {
      gsap.utils.toArray(".doc-card").forEach((card, i) => {
        gsap.timeline({
          delay: (i % 3) * 0.12,
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        })
          .from(card, { y: 60, autoAlpha: 0, duration: 0.6, clearProps: "transform" })
          .fromTo(card.querySelector(".doc-photo"),
            { clipPath: "inset(0 0 100% 0)" },
            { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "power3.inOut" }, 0.1);
      });
    });
  }, { scope: root, dependencies: [filter], revertOnUpdate: true });

  return (
    <section className="docs" ref={root} id="doctors">
      <header className="docs-head">
        <h2>
          {["Our", "Specialist", "Doctors"].map((w) => (
            <span className="word" key={w}><span>{w}</span></span>
          ))}
        </h2>
        <svg className="ecg" viewBox="0 0 400 60" aria-hidden="true">
          <path pathLength="1" d="M0 30H130l15-18 18 40 20-50 18 38 12-10H400" />
        </svg>
        <p>Choose a speciality and request your visit.</p>
      </header>

      <div className="chips">
        {["All", ...doctors.map((d) => d.speciality)].map((s) => (
          <button key={s} aria-pressed={filter === s} onClick={() => setFilter(s)}>{s}</button>
        ))}
      </div>

      <div className="doc-grid">
        {shown.map((d) => (
          <article className="doc-card" key={d.slug}>
            <DoctorPhoto doc={d} />
            <div className="doc-body">
              <h3>{d.speciality}</h3>
              <strong>{d.name}</strong>
              <p>{d.qualification}<br />{d.experience}<br />{d.availability}</p>
              <div className="actions">
                <button className="btn solid" onClick={() => setBooking(d)}>Book Appointment</button>
                <Link className="btn" to={`/doctors/${d.slug}`}>View Profile</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      {booking && <BookingModal doc={booking} onClose={() => setBooking(null)} />}
    </section>
  );
}