import { useNavigate } from 'react-router-dom'
import { Phone, CalendarCheck } from 'lucide-react'
import './MobileActionBar.css'

export default function MobileActionBar({ phone, phoneDisplay }) {
  const navigate = useNavigate()
  return (
    <div className="hh-action-bar">
      <a className="hh-action-btn hh-action-call" href={`tel:${phone}`}>
        <Phone size={19} />
        <span>Call Now</span>
      </a>
      <button className="hh-action-btn hh-action-book" onClick={() => navigate('/book')}>
        <CalendarCheck size={19} />
        <span>Book Online</span>
      </button>
    </div>
  )
}
