import React from "react";
import MainMenuTwo from "../components/MainMenuTwo";
import MainLeftTwo from "../components/MainLeftTwo";
import MenuSubAbout from "../components/MenuSubAbout";

export default function About(){
    return(
        <div>
            <MainMenuTwo/>
            <MenuSubAbout/>
            <MainLeftTwo/>
           <div className="MAIN_BODY">
                <div className="DIVISION_1" id="about_us"></div>
                <div className="PANEL_1"></div>
                <div className="DIVISION_2" id="the_name"></div>
                <div className="PANEL_2"></div>
                <div className="DIVISION_3" id="why_us"></div>
                <div className="PANEL_3"></div>
                <div className="DIVISION_4" id="the_goal"></div>
                <div className="PANEL_4"></div>
                <div className="DIVISION_5" id="conclusion"></div>
                <div className="PANEL_5"></div>
                <div className="TOP_BUTTON"><a href="#about_us"></a></div>
            </div> 
        </div>
    )
}