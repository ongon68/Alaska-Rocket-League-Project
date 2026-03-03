import { ButtonBlue } from "../components/ButtonBlue"

export const Signup = () => {
    return (
    <div className="min-h-screen flex justify-center items-center flex-col gap-4">
        <input type="text" placeholder="Username" className="p-2 rounded-lg mb-4 border border-white" />
        <input type="password" placeholder="Password" className="p-2 rounded-lg mb-4 border border-white" />
        <input type="password" placeholder="Confirm Password" className="p-2 rounded-lg mb-4 border border-white" />
        <ButtonBlue text="Sign Up" />
    </div>
)
}