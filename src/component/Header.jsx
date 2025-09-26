import { NavLink } from "react-router-dom"
import "./Header.css"
export const Header = () => {
    return<>
        <header>
            <nav className="contener grid grid-2-colum main-nav">
                <div className="nav-left">
                    <p>worldAtlas</p>
                </div>
                <div className="nav-right">

                    <NavLink className={`header-li${({ isActive }) => (isActive ? "active" : "")}`} to="/"> home</NavLink>
                    <NavLink className={({ isActive }) => (isActive ? "active" : "")} to="about">about</NavLink>
                    <NavLink className={({ isActive }) => (isActive ? "active" : "")} to="county">county</NavLink>
                    <NavLink className={({ isActive }) => (isActive ? "active" : "")} to="contact">contact</NavLink>
                </div>
            </nav>
        </header>
    </>
}