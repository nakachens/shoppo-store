import { Link } from "react-router-dom"; 

export default function MainLeftTwo(){
    return(
        <div>
            <div className="MAIN_LEFT_TWO">
                <div className="MAIN_LEFT_HEADING"></div>
                <div className="grp1">
                    <div className="grp_1link">
                        <Link to="/about" >About</Link>
                    </div>
                </div>
                <div className="grp2">
                    <div className="grp_2link">
                        <Link to="/invest" >Invest</Link>
                    </div>
                </div>
                <div className="grp3">
                    <div className="grp_3link">
                        <Link to="/payments" >Payments</Link>
                    </div>
                </div>
                <div className="grp4">
                    <div className="grp_4link">
                        <Link to="/contacts" >Contacts</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}