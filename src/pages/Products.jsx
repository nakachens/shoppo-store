import { Link } from "react-router-dom";
import { products } from "../data/productData";

import MainLeft from "../components/MainLeft";
import MainMenu from "../components/MainMenu";
import MenuSub from "../components/MenuSub";


export default function Products(){
    const all_products = products
    return(
        <div>
            <MainMenu/>
            <MenuSub/>
            <MainLeft/>
            <div className="MAIN_BODY">
                <div className="MAIN_PANEL">
                    <div className="DIVISION_1" id="top"></div>
                    {all_products.map(product => (
                        <div className="PRODUCTS" key={product.id}>
                            <Link to = {`/products/${product.id}`}>
                            </Link>
                        </div>                   
                    ))}
                </div>
                <div className="TOP_BUTTON"><a href="#top"></a></div>
            </div>
        </div>
    )
}