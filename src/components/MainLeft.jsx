import { useNavigate } from "react-router-dom";

export default function MainLeft(){
    const navigate = useNavigate();
    return(
        <div>
            <div className="MAIN_LEFT">
                <div className="MAIN_LEFT_HEADING"></div>
                <div className="grp_1">
                    <div className="grplink1" onClick={()=> navigate("/products?category=new")}></div>
                </div>
                <div className="grp_2">
                    <div className="grplink2"onClick={()=> navigate("/products?category=new2")}></div>
                </div>
                <div className="grp_3">
                    <div className="grplink3"onClick={()=> navigate("/products?category=aura_farmers")}></div>
                </div>
                <div className="grp_4">
                    <div className="grplink4"onClick={()=> navigate("/products?category=hot_picks")}></div>
                </div>
                <div className="grp_5">
                    <div className="grplink5"onClick={()=> navigate("/products?category=casual")}></div>
                </div>
                <div className="grp_6">
                    <div className="grplink6"onClick={()=> navigate("/products?category=clocked")}></div>
                </div>
                <div className="grp_7">
                    <div className="grplink7"onClick={()=> navigate("/products?category=rizz_master")}></div>
                </div>
            </div>
        </div>
    )
}