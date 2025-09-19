import React, { useEffect, useState } from "react";
import CountriCard from "./CountriCard.jsx";
import CountryListShimmer from "./CountryListShimmer.jsx";
import { UseWindow } from "../hooks/useWindow.jsx";
// import countriesData from "../countrisData.js";

const CountriesList = ({ query }) => {
  const [countriesData, setCountiresData] = useState([]);
  const windowSize = UseWindow();
  

  

 
// console.log(countriesData);

  const filteredCountires = countriesData.filter((country) =>
    country.name.toLowerCase().includes(query)
  );

  useEffect(() => {
    fetch("https://countriesnow.space/api/v0.1/countries/flag/images")
      .then((res) => res.json())
      .then((data) => setCountiresData(data.data))
      
  }, []);

  if(countriesData.length==0){
    return <div className="countries-container">
      {Array.from({length:10},(_,id)=>{
      return <CountryListShimmer key={id} />
     })}
    </div>
  }

  return (
    <>
      {/* <div style={{textAlign:"center"}}>{windowSize.width} X {windowSize.height}</div> */}
      <div className="countries-container">
      {/* <CountryListShimmer /> */}
        {filteredCountires.length > 0
          ? filteredCountires.map((country, id) => {
              return (
                <CountriCard 
                  key={Date.now() + id}
                  name={country.name}
                  flag={country.flag}
                  // population={country.population}
                  // region={country.region}
                  // capital={country.capital?.[0]}
                ></CountriCard>
              );
            })
          : "No such country found"}
      </div>
    </>
  );
};

export default CountriesList;
