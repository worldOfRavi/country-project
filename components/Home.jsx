import React, { useState } from "react";
import SearchBar from "./SearchBar.jsx";
import SelectMenu from "./SelectMenu.jsx";
import CountriesList from "./CountriesList.jsx";
import { useTheme } from "../hooks/useTheme.jsx";

const Home = () => {
    const [query, setQuery] = useState("");
    const [isDark] = useTheme();
    
  return (
    <>
      <main className={isDark ? "dark" : ""}>
        <div className='search-filter-container'>
          <SearchBar setQuery = {setQuery} />
          <SelectMenu />
        </div>
        {
          query === "unmount"  ? "" : <CountriesList query = {query} />
        }
      </main>
    </>
  )
}

export default Home
