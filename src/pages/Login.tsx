import { ButtonBlue } from "../components/ButtonBlue"

export const Login = () => {
    return (
    <div className="min-h-screen flex justify-center items-center">
        <div className="min-h-screen flex justify-center items-center flex-col gap-4">
            <input type="text" placeholder="Username" className="p-2 rounded-lg mb-4 border border-white" />
            <input type="password" placeholder="Password" className="p-2 rounded-lg mb-4 border border-white" />
            <ButtonBlue text="Log In" />
        </div>
    </div>
    )
}