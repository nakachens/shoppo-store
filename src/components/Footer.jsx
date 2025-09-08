import { HashLink } from "react-router-hash-link";

export default function Footer(){
    return(
        <div>
            <div className="FOOTER">
                <div className="card-1">
                    <ul className="about-links">
                        <li>
                            <HashLink smooth to="/about#about_us">
                            About Us
                            </HashLink>
                        </li>
                        <li>
                            <HashLink smooth to="/about#the_name">
                            The Name
                            </HashLink>
                        </li>
                        <li>
                            <HashLink smooth to="/about#why_us">
                            Why Us
                            </HashLink>
                        </li>
                        <li>
                            <HashLink smooth to="/about#the_goal">
                            The Goal
                            </HashLink>
                        </li>
                        <li>
                            <HashLink smooth to="/about#conclusion">
                            Conclusion
                            </HashLink>
                        </li>
                    </ul>
                </div>
                <div className="card-2">
                    <ul className="invest-links">
                        <li>
                            <HashLink smooth to="/invest#why">
                            Why Invest
                            </HashLink>
                        </li>
                        <li>
                            <HashLink smooth to="/invest#how">
                            How To Help
                            </HashLink>
                        </li>
                        <li>
                            <HashLink smooth to="/invest#donate">
                            Donate
                            </HashLink>
                        </li>
                    </ul>
                </div>
                <div className="card-3">
                    <ul className="payment-links">
                        <li>
                            <HashLink smooth to="/payments#requests">
                            Requests
                            </HashLink>
                        </li>
                        <li>
                            <HashLink smooth to="/payments#methods">
                            Methods
                            </HashLink>
                        </li>
                        <li>
                            <HashLink smooth to="/payments#payment">
                            Payment
                            </HashLink>
                        </li>
                    </ul>
                </div>
                <div className="card-4">
                    <ul className="contacts">
                        <li>
                            <HashLink smooth to="/contact#socials">
                                Socials
                            </HashLink>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}