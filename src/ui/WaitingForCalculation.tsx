import "./WaitingForCalculation.css";

export function WaitingForCalculation() {
  return (
    <div className="waiting-for-calculation">
      <p className="waiting-for-calculation-prompt">
        {"C:\\> aguardando cálculo"}
        <span className="waiting-for-calculation-cursor" aria-hidden="true">
          _
        </span>
      </p>
      <p>Preencha os campos e aperte Calcular.</p>
    </div>
  );
}
