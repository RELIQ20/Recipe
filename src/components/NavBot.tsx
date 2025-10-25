import { Link } from "react-router-dom"
import profile from "../assets/user.svg"
import search from "../assets/search.svg"
import create from "../assets/recipe-book.png"
import heart from "../assets/heart.svg"
import settings from "../assets/settings.svg"
import './NavBot.css';

const NavBot = () => {
  return (
    <>
      <nav className="nav-bot">
        <Link to="/profile">
          <img src={profile} alt="profile" className="nav-icons" />
        </Link>

        <Link to="/search">
          <img src={search} alt="profile" className="nav-icons" />
        </Link>

        <div className="main-icon">
          <Link to="/create">
            <img src={create} alt="profile" className="navicons-mid" />
          </Link>
        </div>

        <Link to="/favourites">
          <img src={heart} alt="profile" className="nav-icons" />
        </Link>

        <Link to="/settings">
          <img src={settings} alt="profile" className="nav-icons" />
        </Link>
      </nav>
    </>
  )
}

export default NavBot
