interface buttonInterface {
    text: string;
}

export const ButtonYellow = ({text}: buttonInterface) => {
    return (
        <button className="bg-[#FFB612] text-[#0F204B] font-bold py-2 px-4 rounded-full hover:bg-blue-200 transition duration-300 border-2 border-[#0F204B]">{text}</button>
    )
}