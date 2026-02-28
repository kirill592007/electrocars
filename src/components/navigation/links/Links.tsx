import React from 'react';
import {NavLink} from "react-router-dom";
import './Links.css'
const Links = () => {
    return (
        <div className="links">
            <NavLink to="/"><p className="subtitle">Главная cтраница</p></NavLink>
            <NavLink to="/catalog?page=1"><p className="subtitle">Каталог автомобилей</p></NavLink>
            <NavLink to="/stations"><p className="subtitle">Сеть зарядных станций</p></NavLink>
            <NavLink to="/questions"><p className="subtitle">Вопрос-ответ</p></NavLink>
            <NavLink to="/information?page=1"><p className="subtitle">Полезная информация</p></NavLink>
        </div>
    );
};

export default Links;