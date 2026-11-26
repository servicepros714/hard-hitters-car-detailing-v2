import { useState, useMemo } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import ServiceStep from '../booking/ServiceStep.jsx'
import AddOnStep from '../booking/AddOnStep.jsx'
import DateStep from '../booking/DateStep.jsx'
import TimeStep from '../booking/TimeStep.jsx'
import InfoStep from '../booking/InfoStep.jsx'
import StickyBookingBar from '../booking/StickyBookingBar.jsx'
import { SERVICES } from '../lib/businessInfo.js'
import './Book.css'

const STEP_LABELS = ['Service', 'Add-On', 'Date', 'Time', 'Your Info']

export default function Book() {
  const location = useLocation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const preselect = location.state?.preselect || params.get('package')

  const [step, setStep] = useState(0)
  // The Exterior Wash is only an add-on: an interior package is always selected.
  const [serviceId, setServiceId] = useState(preselect === 'basic' || preselect === 'premium' ? preselect : 'premium')
  const [addExterior, setAddExterior] = useState(preselect === 'exterior')
  const [date, setDate] = useState(null)
  const [time, setTime] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', vehicle: '', notes: '' })

  const service = SERVICES.find(s => s.id === serviceId)
  const exteriorService = SERVICES.find(s => s.id === 'exterior')
  const total = (service?.price || 0) + (addExterior ? exteriorService.price : 0)

  const canContinue = useMemo(() => {
    if (step === 0) return !!serviceId
    if (step === 1) return true // add-on is optional
    if (step === 2) return !!date
    if (step === 3) return !!time
    if (step === 4) {
      return form.name && form.phone.replace(/\D/g, '').length === 10 && form.email.includes('@') && form.address && form.vehicle
    }
    return true
  }, [step, serviceId, date, time, form])

  const handleContinue = () => {
    if (!canContinue) {
      toast.error('Please complete this step before continuing.')
      return
    }
    if (step < 4) {
      setStep(step + 1)
    } else {
      const serviceLabel = addExterior ? `${service.name} + ${exteriorService.name}` : service.name
      navigate('/checkout', {
        state: {
          service: serviceLabel,
          serviceId,
          addExterior,
          date: format(date, 'yyyy-MM-dd'),
          dateDisplay: format(date, 'EEEE, MMMM d'),
          time,
          total,
          form,
        },
      })
    }
  }

  const handleBack = () => {
    if (step === 0) { navigate('/'); return }
    setStep(step - 1)
  }

  return (
    <div className="hh-book-page">
      <div className="container hh-book-container">
        <h1 className="hh-sr-only">Book mobile car detailing in Cypress</h1>
        <div className="hh-book-progress">
          {STEP_LABELS.map((label, i) => (
            <div key={label} className={`hh-progress-step ${i === step ? 'is-active' : ''} ${i < step ? 'is-done' : ''}`}>
              <span className="hh-progress-dot">{i + 1}</span>
              <span className="hh-progress-label">{label}</span>
            </div>
          ))}
        </div>

        {step === 0 && <ServiceStep selectedId={serviceId} onSelect={setServiceId} />}
        {step === 1 && <AddOnStep selected={addExterior} onToggle={() => setAddExterior(v => !v)} />}
        {step === 2 && <DateStep selectedDate={date} onSelect={setDate} />}
        {step === 3 && date && <TimeStep date={date} selectedTime={time} onSelect={setTime} />}
        {step === 4 && (
          <InfoStep form={form} onChange={setForm} serviceLabel={service?.name} />
        )}

        {(step === 0 || step === 1 || step === 4) && (
          <div className="hh-book-total">
            <span>Estimated total</span>
            <strong>${total}</strong>
          </div>
        )}
      </div>

      <StickyBookingBar
        onBack={handleBack}
        onContinue={handleContinue}
        continueLabel={step === 4 ? 'Continue to Checkout' : step === 1 && !addExterior ? 'Skip & Continue' : 'Continue'}
        continueDisabled={!canContinue}
      />
    </div>
  )
}