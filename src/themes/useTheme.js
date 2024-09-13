import { useState } from "react";
import { lightTheme, darkTheme } from "./index";

function useTheme(initialTheme = lightTheme) {
  const [theme, setTheme] = useState(initialTheme);

  const toggleTheme = () => {
    setTheme(theme === darkTheme ? lightTheme : darkTheme);
  };

  return { theme, toggleTheme };
}

export default useTheme;
