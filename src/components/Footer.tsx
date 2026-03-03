import { NavLink } from "react-router"

export const Footer = () => {
    return (
        <div className="flex flex-col bg-[#626262] backdrop-blur-lg border-t-2 border-[#b1b1b1] p-5">
            <div className="flex flex-row items-center justify-between mb-5">
                <div className="flex flex-col items-end justify-end w-1/2">
                    <p className="text-center text-black font-bold">Contact us at: <a href="mailto:contact@rocketleaguealaska.com" className="text-black hover:underline font-normal">contact@rocketleaguealaska.com</a></p>
                </div>
                <div className="flex flex-col items-start justify-center gap-5 text-black w-1/2 pl-45">
                    <NavLink to="/staff" className="hover:underline">Staff</NavLink>
                    <NavLink to="/rules" className="hover:underline">Rules</NavLink>
                </div>
            </div>
            <p className="text-center text-black font-bold">© 2025 Rocket League Alaska. All rights reserved.</p>
        </div>
    )
}