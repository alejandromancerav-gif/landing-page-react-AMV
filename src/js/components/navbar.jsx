import React from "react";

const Navbar = () => {
    return ( 
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
            <a className="navbar-brand" href="#">Start Bootstrap</a>
            <ul className="navbar-nav ms-auto d-flex flex-row">
                <li className="nav-item mx-2">
                    <a className="nav-link text-white" href="#">Home</a>
                </li>
                <li className="nav-item mx-2">
                    <a className="nav-link text-white" href="#">About</a>
                </li>
                <li className="nav-item mx-2">
                    <a className="nav-link text-white" href="#">Services</a>
                </li>
                <li className="nav-item mx-2">
                    <a className="nav-link text-white" href="#">Contact</a>
                </li>
            </ul>
        </div>
        </nav>
    );
};

export default Navbar;