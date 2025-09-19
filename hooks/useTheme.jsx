import React, { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext';

// export const useTheme = () =>{
//     const [isDark, setIsDark] = useContext(ThemeContext);
//     return [isDark, setIsDark]
// };

// the above code can be written in one line as below.
export const useTheme = () =>useContext(ThemeContext);
