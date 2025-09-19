import React from "react";
import "./CountryDetailShimmer.css";
const CountryDetailShimmer = () => {
  return (
    <div className="country-details-container">
      <div className="country-detail">
        <div className="image-container"></div>
        <div className="details-text-container">
          <h2 className="heading"></h2>
          <p className="population"></p>
          <p className="region"></p>
          <p className="capital"></p>
        </div>
      </div>
    </div>
  );
};

export default CountryDetailShimmer;
