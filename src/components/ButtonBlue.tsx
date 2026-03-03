interface buttonInterface {
    text: string;
}

export const ButtonBlue = ({text}: buttonInterface) => {
    return (
        <button className="bg-[#0F204B] text-[#FFB612] font-bold py-2 px-4 rounded-full hover:bg-gray-700 transition duration-300 border-2 border-[#FFB612]">{text}</button>
    )
}