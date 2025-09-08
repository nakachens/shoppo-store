import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Profile(){
    const {user, logout } = useContext(AuthContext);

    return(
        <div>
            <div className="MAIN_BODY">
                    {user ? (
                        <>
                        <div className="MAIN_PANEL_WELCOME">
                            <div className="WELCOME_GIF"></div>
                            <button className="CART_BTN"><Link to="/cart" ></Link></button>
                            <button className="LIKES_BTN"><Link to="/likes" ></Link></button>
                            <button onClick={logout}>Logout</button>
                        </div>
                        </>
                    ) : (
                      <div className="MAIN_PANEL_NEW">
                            <div className="NEW_GIF"></div>
                            <button className="LOGIN_BTN"><Link to="/login" ></Link></button>
                            <button className="SIGNUP_BTN"><Link to="/signup" ></Link></button>
                        </div>  
                    )}
            </div>
        </div>
    )
}