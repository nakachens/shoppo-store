import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

import MainLeft from "../components/MainLeft";
import MainMenu from "../components/MainMenu";
import MenuSub from "../components/MenuSub";

export default function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {login} = useContext(AuthContext);
    const navigate = useNavigate;

    const handleLogin = (e)=> {
        e.preventDefault();
        if (email && password){
            login(email);
            navigate("/profile")
        }
    };

    return(
        <div>
            <MainMenu/>
            <MenuSub/>
            <MainLeft/>
            <div className="MAIN_BODY">
                <div className="MAIN_PANEL">
                    <form onSubmit={handleLogin}>
                        <input
                           type="email"
                           value={email}
                           placeholder="enter email haha"
                           onChange={(e) => setEmail(e.target.value)}
                           required
                           className="EMAIL_INPUT"
                        />
                        <input
                           type="password"
                           value={password}
                           placeholder="enter password haha"
                           onChange={(e)=> setPassword(e.target.value)}
                           required
                        />
                    </form>
                    <p>
                        <Link to="/signup" className="SIGNUP_LINK">
                        Sign Up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}