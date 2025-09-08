import { Link } from "react-router-dom"; 

export default function Header(){
    return (
        <div>
            <div className="header">
                <div className="logo">
                    <Link to="/" >Home</Link>
                </div>
            </div>
        </div>
    )
}