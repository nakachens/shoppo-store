import React from "react";
import MainMenuTwo from "../components/MainMenuTwo";
import MainLeftTwo from "../components/MainLeftTwo";
import MenuSubInvest from "../components/MenuSubInvest";

export default function About(){
    return(
        <div>
            <MainMenuTwo/>
            <MenuSubInvest/>
            <MainLeftTwo/>
           <div className="MAIN_BODY">
                <div className="DIVISION_1" id="why"></div>
                <div className="PANEL_1"></div>
                <div className="DIVISION_2" id="how"></div>
                <div className="PANEL_2"></div>
                <div className="DIVISION_3" id="donate"></div>
                <div className="PANEL_3">
                    <div className="BUTTONS">
                        <a href="https://youtu.be/wB62r76PMpc?si=qigqKIxkR9936bDB" target="_blank" rel="noopener noreferrer"> 
                        <button className="KOFI_BTN">Ko-fi</button>
                        </a>
                        <a href="https://youtu.be/wB62r76PMpc?si=qigqKIxkR9936bDB" target="_blank" rel="noopener noreferrer"> 
                        <button className="PAYPAL_BTN">paypal</button>
                        </a> 
                    </div>       
                </div>
                <div className="TOP_BUTTON"><a href="#why"></a></div>
            </div> 
        </div>
    )
}