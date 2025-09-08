import { Link } from "react-router-dom"; 
import { useNavigate } from "react-router-dom";


export default function MainMenuTwo(){
    const navigate = useNavigate();

    return(
        <div>
            <nav className="MAIN_MENU_TWO">
                <button className="home_btn">
                    <Link to="/" >Home</Link>
                </button>
                <button className="new_btn" onClick={()=> navigate("/products?category=new")}>
                    New
                </button>
                <button className="hot_btn" onClick={()=> navigate("/products?category=hot")}>
                    Hot
                </button>
                <button className="casual_btn"onClick={()=> navigate("/products?category=casual")}>
                    Casual
                </button>
                <button className="all_btn">
                    <Link to="/products" >All</Link>
                </button>
            </nav>
        </div>
    );
}