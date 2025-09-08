import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function MainMenu(){
    const navigate = useNavigate();

    const [showLocationPopup, setShowLocationPopup] = useState(false);
    const [showCategories, setShowCategories] = useState(false);
    const [showProfilePopup, setshowProfilePopup] = useState(false);
    const [showCartPopup, setShowCartPopup] = useState(false);
    const [showLikesPopup, setShowLikesPopup] = useState(false);
    
    const [location, setLocation] = useState("");
    const [manualLocation, setManualLocation] = useState("");
    
    const getLocation = () => {
        if (navigator.geolocation){
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setLocation (`${pos.coords.latitude},${pos.coords.longitude}`);
                },
                ()=> setLocation ("Permission denied")
            );
        } else {
            setLocation("Sorry not supported ehe");
        };
    };
    const [searchQuery, setSearchQuery] = useState("");
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim() !== ""){
            navigate(`/products?q=${encodeURIComponent(searchQuery)}`);
        }
    };

    return(
        <div>
            <ul className="MAIN_MENU">
                <li><div className="LOCATION_BTN">
                    onClick={()=> setShowLocationPopup(!showLocationPopup)}
                    </div></li>
                <li><div className="SEARCH_BAR">
                    <form className="search-bar" onSubmit={handleSearch}>
                                        <input
                                            type="text"
                                            placeholder="Search lol"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)} 
                                        />
                                        <button type="submit" className="search-icon">
                                            search
                                        </button>
                                    </form>
                    </div></li>
                <li><div className="CATEGORY_BTN">
                    <button className="drowndown-idk" onClick={()=> setShowCategories(!showCategories)}>
                                        arrow
                                    </button>
                    </div></li>
                <li><div className="PROFILE_BTN">
                    onClick={()=> setshowProfilePopup(!showProfilePopup)}
                    </div></li>
                <li><div className="CART_BTN">
                    onClick={()=> setShowCartPopup(!showCartPopup)}
                    </div></li>
                <li><div className="LIKES_BTN">
                    onClick={()=> setShowLikesPopup(!showLikesPopup)}
                    </div></li>
            </ul>

            {showLocationPopup && (
                <div className="popup">
                    <p>Location</p>
                    <button onClick={getLocation}>get location</button>
                    <p> input idk: </p>
                    <input
                    type="text"
                    placeholder="enter ur area"
                    value={manualLocation}
                    onChange={(e)=> setManualLocation(e.target.value)}
                    />
                    <button onClick={() => setLocation(manualLocation)}>done</button>
                    {location && <p>current: {location}</p>}
                    </div>
                )}
                
            {showLikesPopup && (
                <div className="popup">
                    <p> likes items </p>
                    <button onClick={()=>navigate("/likes")}>View</button>
                    </div>
                )}
                    
            {showCartPopup && (
                <div className="popup">
                    <p> cart items </p>
                    <button onClick={()=>navigate("/cart")}>View</button>
                    </div>
                )}
                        
            {showProfilePopup&& (
                <div className="popup">
                    <p> profile </p>
                    <button onClick={()=>navigate("/profile")}>View</button>
                    <p> select language</p>
                    <div id="google_translate_element"></div>
                </div>
                )}
                            
            {showCategories && (
                <ul className="categories-dropdown">
                    <li onClick={()=> navigate("/products?category=suits")}>Suits</li>
                    <li onClick={()=> navigate("/products?category=dresses")}>Dresses</li>
                    <li onClick={()=> navigate("/products?category=casual-wear")}>Casual</li>
                    <li onClick={()=> navigate("/products?category=battlesuits")}>Battlesuits</li>
                    </ul>
                )}
        </div>
    )
}