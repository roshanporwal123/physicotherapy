import "./MedicalAnimation.css";

export default function MedicalAnimation() {
  return (
    <div className="med-layer" aria-hidden="true">
      <svg className="ecg" viewBox="0 0 600 60" preserveAspectRatio="none">
        <path
          pathLength="1000"
          d="M0 30H120L135 20L150 30H170L185 5L200 55L215 30H360L375 20L390 30H410L425 5L440 55L455 30H600"
        />
      </svg>
      <span className="float f1">🩺</span>
      <span className="float f2">❤️</span>
      <span className="float f3">➕</span>
    </div>
  );
}