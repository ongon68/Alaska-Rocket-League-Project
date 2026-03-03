import { NavLink } from "react-router"
import { ButtonYellow } from "./ButtonYellow"
import { ButtonBlue } from "./ButtonBlue"
import logo from "../assets/AlaskaRocketLeagueLogo.png"

export const Navbar = () => {
    return (
    <div className="bg-[#626262] backdrop-blur-lg border-b-2 border-[#b1b1b1] flex flex-row px-10 justify-between">
        <div className="w-1/3">
            <img src={logo} alt="Rocket League Alaska Logo" className="h-25 w-auto" />
        </div>
        <div className="flex justify-center gap-10 items-center h-25 font-semibold text-white w-1/3">
            <NavLink to="/" className="hover:underline hover:font-bold">Home</NavLink>
            <NavLink to="/schedule" className="hover:underline hover:font-bold">Events</NavLink>
        </div>
        <div className="flex justify-end gap-10 items-center h-25 w-1/3">
            <NavLink to="/login">
                <ButtonYellow text="Login" />
            </NavLink>
            <NavLink to="/signup">
                <ButtonBlue text="Sign Up" />
            </NavLink>
        </div>
    </div>
    )
}