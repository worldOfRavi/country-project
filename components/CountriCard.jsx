import React from 'react'
import { Link } from 'react-router-dom'

// export default function CountriCard({ name, flag, population, region, capital }) {
  export default function CountriCard({ name, flag }) {
  return (
    <Link className="country-card" to={`/${name}`} state={{name:"Raj", post:"Full Stack Software Developer",salary:"190k"}}>
      {/* we can send the data from the link and also can get those data using useLocation hook */}
      <img src={flag} alt={name + ' Flag'} />
      <div className="card-text">
        <h3 className="card-title">{name}</h3>
        {/* <p>
          <b>Population: </b>
          {population.toLocaleString('en-IN')}
        </p>
        <p>
          <b>Region: </b>{region}
        </p>
        <p>
          <b>Capital: </b>{capital}
        </p> */}
      </div>
    </Link>
  )
}