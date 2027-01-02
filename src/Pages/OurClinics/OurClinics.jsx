import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./OurClinics.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Sample data: client ki real details daalo
const clinics = [
  { name: "Prixxii Clinic 1", city: "Bhopal", address: "Bhopal", time: "Mon-Sat, 9 AM - 8 PM", phone: "+91 9876543210" },
  { name: "Prixxii Clinic 2", city: "Jaipur", address: "Jaipur", time: "Mon-Fri, 10 AM - 7 PM", phone: "+91 9945678321" },
  { name: "Prixxii Clinic 3", city: "New Delhi", address: "New Delhi", time: "Mon-Sat, 9 AM - 6 PM", phone: "+91 9993167890" },
];

const cities = ["All", ...new Set(clinics.map((c) => c.city))];

const OurClinics = () => {
  const [city, setCity] = useState("All");
  const ref = useRef(null);
  const list = city === "All" ? clinics : clinics.filter((c) => c.city === city);

  // Heading aur tabs
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".clinics-head > *", {
        y: 40,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ".clinics-head", start: "top 85%", once: true },
      });
    });
  }, { scope: ref });

  // Cards (filter change par dobara chalega)
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".clinic-card", {
        y: 80,
        scale: 0.9,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: "back.out(1.4)",
        clearProps: "all",
        scrollTrigger: { trigger: ".clinics-grid", start: "top 85%", once: true },
      });
    });
  }, { scope: ref, dependencies: [city], revertOnUpdate: true });

  return (
    <section ref={ref} className="clinics">
      <div className="clinics-head">
        <p className="clinics-tag">OUR CLINICS</p>
        <h2>Find A <span>Prixxii Clinic</span> Near You</h2>
        <div className="clinics-tabs">
          {cities.map((c) => (
            <button key={c} className={c === city ? "active" : ""} onClick={() => setCity(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="clinics-grid">
        {list.map((c) => (
          <div className="clinic-card" key={city + c.name}>
            <span className="clinic-city">📍 {c.city}</span>
            <h3>{c.name}</h3>
            <p>{c.address}</p>
            <p>🕒 {c.time}</p>
            <p>📞 <a href={`tel:${c.phone}`}>{c.phone}</a></p>
            <div className="clinic-actions">
              <Link to="/contact">Book Visit</Link>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.name} ${c.address} ${c.city}`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Directions
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurClinics;