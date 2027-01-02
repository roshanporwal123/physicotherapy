import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function BookingModal({ doc, onClose }) {
  const [status, setStatus] = useState("");
  const today = new Date().toLocaleDateString("en-CA");

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch(`${API}/api/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, speciality: doc.speciality }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">×</button>
        <h3>Book {doc.speciality}</h3>
        {status === "done" ? (
          <p>Request sent. Our team will call to confirm the time.</p>
        ) : (
          <form onSubmit={submit}>
            <input name="name" placeholder="Patient name" required autoFocus />
            <input name="phone" type="tel" pattern="[6-9][0-9]{9}" placeholder="10-digit mobile" required />
            <input name="date" type="date" min={today} required />
            <button className="btn solid" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Request appointment"}
            </button>
            {status === "error" && <p role="alert">Request not sent. Please try again or call the clinic.</p>}
          </form>
        )}
      </div>
    </div>
  );
}