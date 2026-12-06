/** "Question 2 of 5" with a slim progress bar. */
export default function ProgressIndicator({ current, total, label = 'Question' }) {
  const percent = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="progress">
      <p className="progress__label">
        {label} <strong>{current}</strong> of {total}
      </p>
      <div
        className="progress__track"
        role="progressbar"
        aria-label={`${label} ${current} of ${total}`}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
      >
        <span className="progress__bar" style={{ transform: `scaleX(${percent / 100})` }} />
      </div>
    </div>
  );
}
