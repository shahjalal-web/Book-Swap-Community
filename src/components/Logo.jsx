import { Link } from 'react-router-dom'
import logo from '../assets/brand/bookswap_logo.svg'
import './Logo.css'

export function Logo() {
  return (
    <Link to="/" className="logo">
      <img src={logo} alt="BookSwap home" className="logo__mark" />
      <span className="logo__wordmark">BookSwap</span>
    </Link>
  )
}
