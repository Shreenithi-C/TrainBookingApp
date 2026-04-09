import React from "react";
import {FaTrain} from "react-icons/fa";
import "../styles/header.scss";

function Header(){
    return (
        <div className="header">
            <FaTrain className="train-icon"/>
            <h1> RAILWAY </h1>
            <h3> BOOK YOUR JOURNEY </h3>
        </div>
    );
}

export default Header;