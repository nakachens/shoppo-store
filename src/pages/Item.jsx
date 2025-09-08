import { useParams } from "react-router-dom";
import { products } from "../data/productData";

import { ShopContext } from "../context/ShopContext";
import { useContext } from "react";

import MainLeft from "../components/MainLeft";
import MainMenu from "../components/MainMenu";
import MenuSub from "../components/MenuSub";

export default function Item() {

    const {addToCart, addToLikes } = useContext(ShopContext);
    const {id} = useParams();

    const product = products.find(p => p.id === parseInt(id));

    if(!product) {
        return <div className="card"><h3>product no foundo</h3></div>;
    }

    return(
        <div>
            <MainMenu/>
            <MenuSub/>
            <MainLeft/>
            <div className="MAIN_BODY">
                <div className="DIVISION_1" id="top"></div>
                <div className="Panel_1">
                    <h2 className="heading">{product.name} </h2>
                    <img src={product.image} alt={product.name} className="img"/>
                    <p className="price"><strong>Price: {product.price} </strong></p>
                    <p className="info">{product.description}</p>
                    <div className="buttons-container">
                        <a href="https://youtu.be/wB62r76PMpc?si=qigqKIxkR9936bDB" target="_blank" rel="noopener noreferrer"> 
                        <button className="BUY_BTN">buy now</button>
                        </a>
                        <button className="CART_BTN" onClick={()=> addToCart(product)}>cart</button>
                        <button className="LIKE_BTN" onClick={()=> addToLikes(product)}>like</button>
                        <a href="#details"><button className="DETAILS_BTN">details</button></a>
                    </div>
                </div>
                <div className="DIVISION_1" id="details"></div>
                <div className="Panel_2">
                    <h1>{product.heading_details}</h1>
                    <p>{product.details}</p>
                </div>
                <div className="TOP_BUTTON"><a href="#top"></a></div>
            </div>
        </div>
    )
}