import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { products } from "../data/productData";

import MainLeft from "../components/MainLeft";
import MainMenu from "../components/MainMenu";
import MenuSub from "../components/MenuSub";

export default function Home(){
    const navigate = useNavigate();
    return(
        <div>
            <MainMenu/>
            <MenuSub/>
            <MainLeft/>
            <div className="MAIN_BODY">
                <div className="PANEL_1">
                    <div className="PANEL_LINK_1"onClick={()=> navigate("/products?category=new")}></div>
                </div>
                <div className="PANEL_2">
                    <div className="DIVISION_1" id="top"></div>
                    <div className="PANEL_LINK_2"onClick={()=> navigate("/products?category=new2")}></div>
                </div>
                <div className="PANEL_3">
                    <div className="DIVISION_2" id="mid"></div>
                    {products.slice(0,3).map(product => (
                        <div className="PRODUCTS" key={product.id}>
                            <Link to = {`/products/${product.id}`}>
                            </Link>
                        </div>                   
                    ))}
                    <div className="ALL_PRODUCTS_BTN">
                        <Link to = "/showcase"></Link>
                    </div>
                </div>
                <div className="ADVERT" onClick={()=> navigate("/products?category=new")}></div>
                <div className="TOP_BUTTON"><a href="#top"></a></div>
            </div>
        </div>
    )
}