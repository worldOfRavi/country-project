import React, { useState } from 'react';

import "./App.css";
import Header from '../components/Header';
import { Outlet } from 'react-router-dom';
import { ThemeProvider } from '../contexts/ThemeContext';
const App = () => {
  const [isDark, setIsDark] = useState(JSON.parse(localStorage.getItem("isDarkMode")));
  return (
      <ThemeProvider>
      {/* passing state and setState as a prob */}
      {/* <Header theme={[isDark, setIsDark]} /> */} 
      <Header />

      {/* we can pass the state uisng context in outlet then consume it using useOutletContext*/}
      {/* <Outlet context={{isDark}} /> */}
      <Outlet />
      </ThemeProvider>
  )
}

export default App
