import './StickyBookingBar.css'

export default function StickyBookingBar({ onBack, onContinue, continueLabel = 'Continue', continueDisabled, showBack = true }) {
  return (
    <div className="hh-sticky-bar">
      {showBack && (
        <button className="btn btn-outline hh-sticky-back" onClick={onBack}>Back</button>
      )}
      <button className="btn btn-primary" onClick={onContinue} disabled={continueDisabled}>
        {continueLabel}
      </button>
    </div>
  )
}
