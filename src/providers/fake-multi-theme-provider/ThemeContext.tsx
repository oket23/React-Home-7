import {createContext} from "react";

type ThemeContextType = {
    theme: "light" | "dark";
    setTheme: (theme: "light" | "dark") => void;
}

const ThemeContext = createContext<ThemeContextType>({
    theme: "light",
    setTheme: () => {}
});

export default ThemeContext;