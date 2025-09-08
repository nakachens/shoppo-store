import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

import MainLeft from "../components/MainLeft";
import MainMenu from "../components/MainMenu";
import MenuSub from "../components/MenuSub";

export default function Cart(){
    const {likes} = useContext(ShopContext);

    if (likes.length === 0) {
        return <div className="likes_card"><h3>no liked items</h3></div>
    }
    return(
        <div>
            <MainMenu/>
            <MenuSub/>
            <MainLeft/>
            <div className="MAIN_BODY">
                <div className="MAIN_PANEL">
                    {likes.map((product) => (
                        <div className="products">
                            <img src={product.image} alt={product.name}/>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}