import fdata from "../api/footer.json"
import { MdPlace } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";
import "./Footer.css"
export const Footer = () => {
    const foti = {
        MdPlace:<MdPlace />,
        IoCallSharp :<IoCallSharp />,
        TbMailPlus:<TbMailPlus />
    }
    return<>
        <footer>
            <div className="footer-maindiv contener grid grid-3-colum">
                {
                    fdata.map((valu,index) => {
                        const{icon,title,details} = valu
                        return(<div className="footercard" key={index}>
                            <div className="ficon">
                               {foti[icon]}
                            </div>
                            <div className="ftitle">
                                <h5>{title}</h5>
                                <p>{details}</p>
                            </div>
                        </div>)
                    })
                }
            </div>
        </footer>
    </>
}