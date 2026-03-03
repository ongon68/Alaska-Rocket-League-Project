import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { Outlet } from "react-router"

export const RouteLayout = () => {
    return (
        <div>
            <Navbar/>
            <Outlet/>
            <Footer/>
        </div>
    )
}