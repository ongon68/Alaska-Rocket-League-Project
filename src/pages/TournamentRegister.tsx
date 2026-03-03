import { ButtonBlue } from "../components/ButtonBlue"

export default function TournamentRegister() {
    return (
    <div className="flex flex-col justify-center items-center min-h-screen text-center">
        <div className="flex border-2 rounded-4xl border-[#b1b1b1] justify-center items-center flex-col gap-4 p-4 bg-[#626262] text-gray-100 w-180">
            <h1 className="font-bold text-xl">Tournament Registration</h1>
            <p className="text-center">Captain</p>
            <input type="text" placeholder="Discord Username" className="p-2 rounded-lg mb-4 border border-black" />
            <input type="text" placeholder="Epic ID" className="p-2 rounded-lg mb-4 border border-black" />
            <p className="text-center">Player 2</p>
            <input type="text" placeholder="Discord Username" className="p-2 rounded-lg mb-4 border border-black" />
            <input type="text" placeholder="Epic ID" className="p-2 rounded-lg mb-4 border border-black" />
            <p className="text-center">Player 3</p>
            <input type="text" placeholder="Discord Username" className="p-2 rounded-lg mb-4 border border-black" />
            <input type="text" placeholder="Epic ID" className="p-2 rounded-lg mb-4 border border-black" />
            <ButtonBlue text="Register" />
        </div>
    </div>
    )
}