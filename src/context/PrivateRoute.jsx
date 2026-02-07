import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthProvider";
import Loading from "../components/Loading";


export const PrivateRoute = ({ children }) =>{
    const {isAutheticated, isLoading} = useContext(AuthContext)

    if(isLoading)
        return(
    <div>
        <Loading/>
    </div>
        );

    return isAutheticated ? children : <Navigate to="/login" />;
}