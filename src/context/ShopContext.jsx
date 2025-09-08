import React, { createContext, useState } from "react";
import { products } from "../data/productData";

// eslint-disable-next-line react-refresh/only-export-components
export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [likes, setLikes] = useState([]);

    const addtoCart = (product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing){
                alert('Product added to cart!');
                return prev.map((item) => 
                item.id === product.id 
                  ? {...item, quantity: item.quantity + 1}
                : item          
             );
            }
            alert('Product added to cart!');
            return [...prev, {...product, quantity: 1}];
        });
    };
    
    const addtoLikes = (product) => {
        setLikes((prev) =>{
            const exists = prev.find((item)=> item.id === product.id);
            if (exists) return prev;
            alert('You just liked a product!');
           return [...prev, product];
        });  
    };
    
    return (
        <ShopContext.Provider value={{ cart, likes, addtoCart, addtoLikes, products }}>
            {children}
        </ShopContext.Provider>
    );
};