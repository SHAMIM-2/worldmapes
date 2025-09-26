import { NavLink } from "react-router-dom"
import "./Countycard.css"
export const Countycard = ({country}) => {
    const{flags,name,population,region,capital} = country
    return(<>
        <li className="mainlicard" >
            <img src={flags.svg} alt={flags.alt} width={100}/>
            <div className="licardcounty">
                <p>{name.common}</p>
                <p>region : {region}</p>
                <p>capital : {capital[0]}</p>
                <p>population : {population.toLocaleString()}</p>
            </div>
            <NavLink className="NavLink" to={`/county/${name.common}`}>
                <button>read more</button>
            </NavLink>
        </li>
    </>)
}