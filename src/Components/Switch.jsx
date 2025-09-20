import { useContext , useEffect } from "react"; 
import { ThemeContext  } from "../Context/ThemeContext";


export default function Switch() { 
    const { theme ,toggleTheme } = useContext(ThemeContext); 
  
    useEffect(() => {
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(theme);
    }, [theme]);

  return (
    <>
      <div className="  flex flex-col items-center justify-center bg-white text-black  transition-colors duration-300">
        <h1 className="text-3xl font-bold mb-4">
          {theme === "light" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </h1>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 dark:bg-yellow-400 dark:hover:bg-yellow-500"
        >
          Switch to {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>
    </>
  );
}
 
