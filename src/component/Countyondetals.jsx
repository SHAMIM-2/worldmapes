import { useEffect, useState, useTransition } from "react";
import { useParams } from "react-router-dom";
import { getCountryIndData } from "../api/Postapi";
import { useNavigate } from "react-router-dom";
import "./Countyondetals.css"

export const Countyondetals = () => {
    const back = useNavigate();
    const back_now = () => {
        return back(-1);
    }
  const { id } = useParams();

  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    startTransition(async () => {
      try {
        const res = await getCountryIndData(id);
        console.log("API Response:", res);

        if (res.status === 200 && res.data.length > 0) {
          setCountry(res.data[0]);
          console.log(
            "Native Names:",
            Object.keys(res.data[0].name.nativeName || {})
          );
        }
      } catch (error) {
        console.error("Error fetching country:", error);
      }
    });
  }, [id]);

  if (isPending) {
    return <h1>Loading...</h1>;
  }

  if (!country) {
    return <h1>No country data found</h1>;
  }

  return (
    <div className="onditel contener ">
      <div className="main--div">
        <img src={country.flags.svg} alt={country.flags.alt} width={200} />
            <div className="dit">
              <h1>{country.name.common}</h1>
              <p>Region: {country.region}</p>
              <p>Subregion: {country.subregion}</p>
              <p>Capital: {country.capital?.[0]}</p>
              <p>Population: {country.population.toLocaleString()}</p>
              <p>TLD: {country.tld?.join(", ")}</p>
              <button className="bbb" onClick={back_now}>Go Back</button>
            </div>
        </div>
    </div>
  );
};
