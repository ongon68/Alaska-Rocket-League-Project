// import { useState } from "react";
import { TournamentCard } from "./TournamentCard";
import febPoster from "../assets/AKRLT1.png"

const events = [
    { tournamentName: "February 3v3 Tournament", tournamentImage: febPoster, startDate: "February 28, 2026" },
    { tournamentName: "March 2v2 Tournament", tournamentImage: "https://i.imgur.com/AKRLT1.png", startDate: "March 15, 2026" },
    { tournamentName: "April 3v3 Tournament", tournamentImage: "https://i.imgur.com/AKRLT1.png", startDate: "April 10, 2026" },
]

export const EventList = () => {
    return (
        <div className="flex flex-row items-center justify-center gap-10 py-10">
            {events.map((event, index) => <TournamentCard key={index} name={event.tournamentName} image={event.tournamentImage} startDate={event.startDate} />)}
        </div>
    )
}