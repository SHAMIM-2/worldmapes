import "./pagesCss/About.css"
import data from "../api/ditel-api.json"
import { Aboutcard } from "./Aboutcard"
export const About = () => {
    return(<>
        <div className="main--about">
            <div className="contener  about-maindiv">
                <div className="about-top">
                    <h2>
                        here are the interesting facts <br /> we're proud of
                    </h2>
                </div>
                <div className="about-contant">
                    <ul className="grid grid-3-colum about-ul">
                        {
                            data.map((valu,index) => (
                                <Aboutcard key={index} valu={valu} index={index}/>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    </>)
}