import "../pages/pagesCss/Home.css"
import { FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
export const MainSection = () => {
    return(<>
        <main>
            <div className="main-div contener grid grid-2-colum">
                <div className="div-left">
                    <h1>
                        explore the world, one country at a time
                    </h1>
                    <p>
                        discover the history, culture, and beauty of every nation. sort secrch,and filter through countries to find the details you need
                    </p>
                    <div>
                        <NavLink to="/county">
                            <button className="btn"> start exploring <FaArrowRight /></button>
                        </NavLink>
                    </div>
                </div>
                <div className="div-right">
                    <img className="main-img" src="img.png" alt="pic"  width="200"/>
                    <img className="main-img" src="img2.png" alt="pic"  width="200"/>
                </div>
            </div>
        </main>
    </>)
}