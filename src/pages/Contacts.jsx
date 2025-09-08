import React from "react";
import MainMenuTwo from "../components/MainMenuTwo";
import MainLeftTwo from "../components/MainLeftTwo";
import MenuSubContacts from "../components/MenuSubContacts";

export default function About(){
    return(
        <div>
            <MainMenuTwo/>
            <MenuSubContacts/>
            <MainLeftTwo/>
           <div className="MAIN_BODY">
                <div className="DIVISION_3" id="socials"></div>
                <div className="PANEL_1">
                    <div className="BUTTONS">
                        <a href="https://youtu.be/wB62r76PMpc?si=qigqKIxkR9936bDB" target="_blank" rel="noopener noreferrer"> 
                        <button className="MAIL_BTN"></button>
                        </a>
                        <a href="https://youtu.be/wB62r76PMpc?si=qigqKIxkR9936bDB" target="_blank" rel="noopener noreferrer"> 
                        <button className="YT_BTN"></button>
                        </a>
                        <a href="https://youtu.be/wB62r76PMpc?si=qigqKIxkR9936bDB" target="_blank" rel="noopener noreferrer"> 
                        <button className="LN_BTN"></button>
                        </a>
                        <a href="https://youtu.be/wB62r76PMpc?si=qigqKIxkR9936bDB" target="_blank" rel="noopener noreferrer"> 
                        <button className="GH_BTN"></button>
                        </a> 
                        <a href="https://youtu.be/wB62r76PMpc?si=qigqKIxkR9936bDB" target="_blank" rel="noopener noreferrer"> 
                        <button className="IG_BTN"></button>
                        </a> 
                    </div>       
                </div>
                <div className="TOP_BUTTON"><a href="#socials"></a></div>
            </div> 
        </div>
    )
}