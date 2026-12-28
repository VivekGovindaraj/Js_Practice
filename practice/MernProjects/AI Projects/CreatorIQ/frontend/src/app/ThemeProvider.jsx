import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext(null);

export const ThemeProvider = ({children}) => {

    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("creatorIQ-theme") || "light";
    });

    useEffect(() =>{
            document.documentElement.setAttribute("data-theme", theme);
            localStorage.setItem("creatorIQ-theme", theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme( (currentTheme) => currentTheme === 'light' ? 'dark' : "light")
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeContext)
    if(!context){
        throw  new Error("UseTheme must be used inside ThemeProvider")
    }

    return context
}
