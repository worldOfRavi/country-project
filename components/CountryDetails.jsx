import React, { useContext, useEffect, useState } from 'react'

import './CountryDetail.css'
import { Link, useLocation, useParams } from 'react-router-dom'
import CountryDetailShimmer from './CountryDetailShimmer';
import { ThemeContext } from '../contexts/ThemeContext';
import { UseWindow } from '../hooks/useWindow';

export default function CountryDetail() {
//   const countryName = new URLSearchParams(location.search).get('name')
const params = useParams();
const countryName = params.country;
// way to get the data from the url uisng useLocation.
// const state = useLocation().state;
const [isDark] = useContext(ThemeContext);


  const [countryData, setCountryData] = useState(null);
  const [foundError, setFoundError] = useState(false);
  const windowSize = UseWindow();

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
      .then((res) => res.json())
      .then(([data]) => {
        // console.log(data)
        setCountryData({
          name: data.name.common,
          nativeName: Object.values(data.name.nativeName || {})[0]?.common,
          population: data.population,
          region: data.region,
          subregion: data.subregion,
          capital: data.capital,
          flag: data.flags.svg,
          tld: data.tld,
          languages: Object.values(data.languages || {}).join(', '),
          currencies: Object.values(data.currencies || {})
            .map((currency) => currency.name)
            .join(', '),
            borders:[]
        })
        // data.borders?.map((border)=>{
        //     fetch(`https://restcountries.com/v3.1/alpha/${border}`)
        //     .then(res=>res.json())
        //     .then(([borderCountry])=>{
        //         console.log("Radhe Radhe")
        //         setCountryData((prevState)=>({...prevState, borders:[...prevState.borders, borderCountry.name.common]}))
        //     });
        // })

        if(!data.borders) data.borders = []; // if this is not done, Promise.all would through an error as it requires an array.

        Promise.all(data.borders?.map((border)=>{
            return fetch(`https://restcountries.com/v3.1/alpha/${border}`)
             .then(res=>res.json())
             .then(([borderCountry])=>borderCountry.name.common);
         }))
         .then((borderCountries)=>{
            setCountryData((prevState)=> ({...prevState, borders:borderCountries}))
         })
      })
      .catch(()=>setFoundError(true))
  }, [countryName])

  if(foundError){
    return <div>No such country found</div>
  }


  return (
    <main className={isDark ? "dark" : ""}>
      {/* <div style={{textAlign:"center"}}>{windowSize.width} X {windowSize.height}</div> */}

      {/* <h2>Hello this is {state.name} and my job is {state.post} and I earn CAD {state.salary} per annum</h2> */}
      <div className="country-details-container">
        <span className="back-button" onClick={()=>history.back()}>
          <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
        </span>
        {
          countryData === null ? <CountryDetailShimmer />
          :
          <div className="country-details">
          <img src={countryData.flag} alt={`${countryData.name} flag`} />
          <div className="details-text-container">
            <h1>{countryData.name}</h1>
            <div className="details-text">
              <p>
                <b>Native Name: {countryData.nativeName || countryData.name}</b>
                <span className="native-name"></span>
              </p>
              <p>
                <b>
                  Population: {countryData.population.toLocaleString('en-IN')}
                </b>
                <span className="population"></span>
              </p>
              <p>
                <b>Region: {countryData.region}</b>
                <span className="region"></span>
              </p>
              <p>
                <b>Sub Region: {countryData.subregion}</b>
                <span className="sub-region"></span>
              </p>
              <p>
                <b>Capital: {countryData.capital?.join(', ')}</b>
                <span className="capital"></span>
              </p>
              <p>
                <b>Top Level Domain: {countryData.tld}</b>
                <span className="top-level-domain"></span>
              </p>
              <p>
                <b>Currencies: {countryData.currencies}</b>
                <span className="currencies"></span>
              </p>
              <p>
                <b>Languages: {countryData.languages}</b>
                <span className="languages"></span>
              </p>
            </div>
            { countryData.borders.length>0 && <div className="border-countries">
              <b>Border Countries: </b>&nbsp;
              {
                countryData.borders.map((border)=><Link key={border} to={`/${border}`}>{border}</Link>)
              }
            </div>}
          </div>
        </div>
        }
        
      </div>
    </main>
  )
}