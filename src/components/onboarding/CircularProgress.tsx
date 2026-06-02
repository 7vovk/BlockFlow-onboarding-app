interface CircularProgressProps {
  progress: number;
}

export function CircularProgress({ progress }: CircularProgressProps) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="circular-progress"
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Loading progress"
    >
      <svg
        className="circular-progress__svg"
        viewBox="0 0 160 160"
        aria-hidden="true"
      >
        <circle
          className="circular-progress__track"
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          strokeWidth="7"
        />
        <circle
          className="circular-progress__fill"
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          strokeWidth="7"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 80 80)"
        />
      </svg>
      <span className="circular-progress__text" aria-live="polite">
        {progress}%
      </span>
    </div>
  );
}
