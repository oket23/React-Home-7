import React, {type FC, useState} from 'react';
import ThemeContext from "./ThemeContext.tsx";

type ThemeProviderProps = {
    children: React.ReactNode;
}

const FakeMultiThemeProvider: FC<ThemeProviderProps> = ({children}) => {
    const [theme, setTheme] = useState<"light" | "dark">("light");

    return (
        <ThemeContext.Provider value={{theme, setTheme}}>
            {children}
        </ThemeContext.Provider>
    );
};

export default FakeMultiThemeProvider;