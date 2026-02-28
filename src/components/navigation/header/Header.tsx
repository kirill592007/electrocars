import React, {useState} from 'react';
import './Header.css'
import Info from "../info/Info";
import logo from "../../../assets/images/logo.png"
import Links from "../links/Links"
const Header = () => {
    const [links, setLinks] = useState(false)
    const [burger, setBurger] = useState(false)
    return (
        <header className="header">
                <div className="header__content">
                        <div className="header__top">
                            <div className="container">
                                <img src={logo} alt=""/>
                                <div className="header__top_info">
                                    <Info/>
                                </div>
                                <div onClick={() => setBurger(!burger)} className="burger">
                                    <div className="burger__line"/>
                                </div>
                                {
                                    burger && <div className="burger__menu">
                                        <Info/>
                                    </div>
                                }
                            </div>
                        </div>
                            <div className="container">
                                <div className="header__links before876">
                                    <Links/>
                                </div>
                                <div className="header__links after876">
                                    <div onClick={() => setLinks(!links)} className={`arrow ${links && "arrow__reverse"}`}>
                                        <div className="arrow_left"/>
                                        <div className="arrow_right"/>
                                    </div>
                                    {links && <Links/>}
                                </div>
                            </div>
                </div>
        </header>
    );
};

export default Header;