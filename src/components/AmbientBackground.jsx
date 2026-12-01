import './AmbientBackground.css';

export function AmbientBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-blob ambient-blob--top-right" />
      <div className="ambient-blob ambient-blob--bottom-left" />
    </div>
  );
}
