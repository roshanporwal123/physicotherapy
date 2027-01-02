export default function DoctorPhoto({ doc }) {
  return (
    <div className="doc-photo">
      <span aria-hidden="true">{doc.icon}</span>
      <img src={doc.photo} alt={`${doc.speciality} at Prixxii`}
        onError={(e) => (e.currentTarget.style.display = "none")} />
    </div>
  );
}