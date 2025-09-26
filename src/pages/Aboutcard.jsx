import "./pagesCss/Aboutcard.css"
export const Aboutcard = ({valu,index}) => {
    const {name, capital, region, population, area_km2, official_language, currency, history_note} = valu

    return(<>
        <li id={index} className="aboutCard">
            <h3>{name}</h3>
            <p>capital : {capital}</p>
            <p>area_km2 : {area_km2}</p>
            <p>population : {population}</p>
            <p>region : {region}</p>
            <p>official_language : {official_language}</p>
            <p>currency : {currency}</p>
            <p>history_note: {history_note}</p>

        </li>
    </>)
}