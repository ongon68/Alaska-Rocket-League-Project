import { NavLink } from "react-router";
import { ButtonBlue } from "./ButtonBlue";

interface cardInterface {
    name: string;
    image: string;
    startDate: string;
}

export const TournamentCard = ({name, image, startDate} : cardInterface) => {
    return (
    <div className="flex border-2 rounded-4xl border-white justify-center items-center flex-col gap-4 p-4 bg-black/80">
        <h1 className="font-bold text-xl">{name}</h1>
        <img src={image} className="rounded-2xl w-100" alt="tournament image" />
        <p className="text-lg text-gray-300">Tournament starts on: {startDate}</p>
        <NavLink to="/TournamentRegister">
            <ButtonBlue text="Register Now!" />
        </NavLink>
        <NavLink to="/bracket">
            <ButtonBlue text="View Bracket!" />
        </NavLink>
    </div>
    );
}