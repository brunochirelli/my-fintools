export function WaitingForCalculation() {
  return (
    <div className="waiting">
      <p className="waiting-prompt">
        {"C:\\> aguardando cálculo"}
        <span className="cursor" aria-hidden="true">
          _
        </span>
      </p>
      <p>Preencha os campos e aperte Calcular.</p>
    </div>
  );
}
