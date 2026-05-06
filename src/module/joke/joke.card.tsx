import type { JokeItem } from "./types";

type JokeCardProps = {
    item: JokeItem;
};


const JokeCard = ({ item }: JokeCardProps) => {
    return (
        <div
            className="group relative flex flex-col max-w-[350px] p-5 rounded-[24px] 
      bg-[#07102D] bg-gradient-to-tr from-[#07102D] to-[#3A3C54] 
      border border-[#545A6A] shadow-2xl cursor-pointer 
      transition-all duration-500 ease-out
      hover:scale-[1.03] hover:border-blue-400/50 
      hover:shadow-[0_20px_50px_rgba(8,112,184,0.25)]"
        >
            {/* Category Badge */}
            {item.category?.length > 0 && (
                <div className="absolute top-5 left-5 z-10 flex flex-wrap gap-1">
                    {item.category.slice(0, 2).map((cat) => (
                        <span
                            key={cat}
                            className="bg-blue-500/80 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow"
                        >
                            {cat}
                        </span>
                    ))}
                </div>
            )}

            {/* Joke Content */}
            <div className="flex flex-col gap-3 mt-6">
                <p className="text-sm text-slate-200 leading-relaxed line-clamp-4">
                    {item.content}
                </p>
            </div>

            {/* Action Button */}
            <button
                className="mt-6 w-full py-3 rounded-xl bg-white text-[#07102D] font-bold text-sm 
        transition-all duration-300 opacity-90 hover:opacity-100 active:scale-95
        shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
                😂 Laugh
            </button>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-1/2 
      bg-gradient-to-r from-transparent via-blue-500 to-transparent transition-all duration-700 opacity-50" />
        </div>
    );
};

export default JokeCard;