import React, { useContext } from "react";
import { ThemeContext } from "../../Context/TMContext";
import { Moon, Sun } from "lucide-react";

const ThemeBtn = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle theme"
      className="cursor-pointer rounded-full border border-slate-200 p-2 text-lg leading-none text-slate-700 transition hover:bg-slate-100"
    >
      {theme === "light" ? (
        <Moon size={20} color="#ffd700" />
      ) : (
        <Sun size={20} color="#ffd700" />
      )}
    </button>
  );
};

export default ThemeBtn;
