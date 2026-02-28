import React from 'react';
import "./Footer.css"
import Links from "../links/Links";
import logo from "../../../assets/images/logo.png";
import Info from "../info/Info";
const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__content">
                    <Links/>
                    <div className="footer__bottom">
                        <img src={logo} alt=""/>
                        <p className="subtitle">©ИнкоАвто 2021</p>
                        <Info/>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;