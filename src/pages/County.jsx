import { useEffect, useTransition,useState } from "react"
import { getCountryData } from "../api/Postapi"
import { Countycard } from "./Countycard";
import { SearchFilter } from "./SearchFilter"
import "./County.css"


export const County = () => {
    const [isPending, startTransition] = useTransition();
    const [countries, setCountries] = useState([]);

    const [search, setSearch] = useState();
    const [filter, setFilter] = useState("all");
    useEffect(() => {
       startTransition(async() => {
        const res = await getCountryData();
        // console.log(res)
        setCountries(res.data);
       })
        
    },[])
    if(isPending){
        return <h1>Loading...</h1>
    }

    const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  };

  const filterRegion = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  };

  // here is the main logic
  const filterCountries = countries.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );
    return(<>

        <section className="kkkkkk">
            <section className="country-section contener ">
                <SearchFilter
                search={search}
                setSearch={setSearch}
                filter={filter}
                setFilter={setFilter}
                countries={countries}
                setCountries={setCountries}/>
            </section>
            <ul className="county contener grid grid-4-colum">
                {
                    filterCountries.map((country,index) => {
                        return <Countycard country={country} key={index} />
                    })
                }
            </ul>
        </section>
    </>)
}