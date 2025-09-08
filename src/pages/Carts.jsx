import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

import MainLeft from "../components/MainLeft";
import MainMenu from "../components/MainMenu";
import MenuSub from "../components/MenuSub";

export default function Cart(){
    const {cart} = useContext(ShopContext);

    if (cart.length === 0) {
        return <div className="cart_card"><h3>UR cart is EMPTY</h3></div>
    }
    return(
        <div>
            <MainMenu/>
            <MenuSub/>
            <MainLeft/>
            <div className="MAIN_BODY">
                <div className="MAIN_PANEL">
                    {cart.map((product) => (
                        <div className="products">
                            <img src={product.image} alt={product.name}/>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}