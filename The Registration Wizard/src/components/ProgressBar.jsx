function ProgressBar({ step }) {
  return (
    <div>
      <p>Step {step} of 3</p>
      <div className="progress">
        <div
          className="progress-fill"
          style={{ width: `${(step / 3) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;