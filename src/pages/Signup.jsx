import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";


 
export default function Signup(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {signup} = useContext(AuthContext);
    const navigate = useNavigate;

    const handleSignup = (e)=> {
        e.preventDefault();
        if (name && email && password){
            signup(name);
            navigate("/profile")
        }
    };
    return(
        <div>
            <div className="MAIN_BODY">
                <div className="MAIN_PANEL">
                    <form onSubmit={handleSignup}>
                        <input
                           type="text"
                           value={name}
                           placeholder="enter ur name haha"
                           onChange={(e) => setName(e.target.value)}
                           required
                           className="EMAIL_INPUT"
                        />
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
                        <Link to="/login" className="LOGIN_LINK">
                        Login
                        </Link>
                    </p>
                </div>
            </div>

        </div>
    )
}