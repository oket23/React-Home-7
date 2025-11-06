import { useContext } from "react";
import ThemeContext from "../../providers/fake-multi-theme-provider/ThemeContext.tsx";
import { cn } from "../../utils/cn.ts";

const Header = () => {
    const { theme, setTheme } = useContext(ThemeContext);

    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center min-h-[200px] transition-colors duration-500",
                theme === "light"
                    ? "bg-gradient-to-b from-gray-100 to-white text-gray-800"
                    : "bg-gradient-to-b from-gray-900 to-gray-800 text-white"
            )}
        >
            <h1 className="text-4xl font-bold mb-4 tracking-wide">
                {theme === "light" ? "Light Theme" : "Dark Theme"}
            </h1>

            <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className={cn(
                    "px-6 py-3 rounded-2xl font-semibold shadow-md transform transition-all duration-300 hover:scale-105 focus:outline-none",
                    theme === "light"
                        ? "bg-gray-800 text-white hover:bg-gray-700"
                        : "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                )}
            >
                Switch theme
            </button>
        </div>
    );
};

export default Header;
