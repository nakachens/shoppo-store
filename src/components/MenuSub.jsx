import { Link } from "react-router-dom"; 

export default function MenuSub(){
    return(
        <div>
            <nav className="MENU_SUB">
                <Link to="/about" >About</Link>
                <Link to="/invest" >Invest</Link>
                <Link to="/payments" >Payments</Link>
                <Link to="/contacts" >Contacts</Link>
            </nav>
        </div>
    );
}