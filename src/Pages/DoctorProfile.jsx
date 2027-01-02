import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { doctors } from "../data/doctors";
import DoctorPhoto from "../components/DoctorPhoto";
import BookingModal from "../components/BookingModal";
import "../components/doctors.css";

export default function DoctorProfile() {
  const { slug } = useParams();
  const [open, setOpen] = useState(false);
  const d = doctors.find((x) => x.slug === slug);
  useEffect(() => window.scrollTo(0, 0), [slug]);

  if (!d) return <main className="docs">Doctor not found. <Link to="/">Go home</Link></main>;

  return (
    <main className="docs profile">
      <DoctorPhoto doc={d} />
      <div>
        <h1>{d.speciality}</h1>
        <h3>{d.name}</h3>
        <p>{d.about}</p>
        <p>{d.qualification}<br />{d.experience}<br />{d.availability}</p>
        <div className="actions">
          <button className="btn solid" onClick={() => setOpen(true)}>Book Appointment</button>
          <Link className="btn" to="/">Back to home</Link>
        </div>
      </div>
      {open && <BookingModal doc={d} onClose={() => setOpen(false)} />}
    </main>
  );
}