import { Link } from "react-router-dom"
import logo from "/logo.png"
import './NavTop.css'

const NavTop = () => {
  return (
    <>
      <nav className="nav-top">
        <Link to='/' className="logo-wrapper">
          <img src={logo} alt="logo" className="logo-img" />
          <h1 className="logo-text"><strong>RE</strong>cipe</h1>
        </Link>
      </nav>
    </>
  )
}

export default NavTop
