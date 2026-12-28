import { Button } from "bootstrap";
import { useTheme } from "../../app/ThemeProvider.jsx";
import {Sun, Moon} from 'lucide-react'
export const ThemeToggle = () => {
    const {theme, toggleTheme} = useTheme();
    return(
        <button type="button" className="theme-toggle"
            aria-label = {`Switch to ${theme =='light' ? 'dark' : "light"} mode`}
            title={`Switch to ${theme =='light' ? 'dark' : "light"} mode`}
            onClick={toggleTheme}>{
                theme === 'light' ? (<Sun size={18}/> ): (<Moon size={18}/>)
            }
        </button>
    )
}