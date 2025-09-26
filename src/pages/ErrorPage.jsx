import { useRouteError } from "react-router-dom"
import { useNavigate } from "react-router-dom";
export const ErrorPage = () => {
    const back = useNavigate();
    const back_now = () => {
        return back(-1);
    }
    const error = useRouteError();
    console.log(error)
    return<>
        <h1>Error 404</h1>
        <button onClick={back_now}>Go Back</button>
    </>
}