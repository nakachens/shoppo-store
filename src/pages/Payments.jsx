import React from "react";
import { Link } from "react-router-dom";
import MainMenuTwo from "../components/MainMenuTwo";
import MainLeftTwo from "../components/MainLeftTwo";
import MenuSubPayments from "../components/MenuSubPayments";

export default function About(){
    return(
        <div>
            <MainMenuTwo/>
            <MenuSubPayments/>
            <MainLeftTwo/>
           <div className="MAIN_BODY">
                <div className="DIVISION_1" id="requests"></div>
                <div className="PANEL_1"></div>
                <div className="DIVISION_2" id="methods"></div>
                <div className="PANEL_2"></div>
                <div className="DIVISION_3" id="payments"></div>
                <div className="PANEL_3">
                    <div className="BUTTONS">
                         <Link to="/contacts">
                        <button className="CONTACT_BTN">Contacts</button>
                        </Link>
                        <a href="https://youtu.be/wB62r76PMpc?si=qigqKIxkR9936bDB" target="_blank" rel="noopener noreferrer"> 
                        <button className="PAYPAL_BTN">paypal</button>
                        </a> 
                    </div>       
                </div>
                <div className="TOP_BUTTON"><a href="#requests"></a></div>
            </div> 
        </div>
    )
}