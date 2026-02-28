import React from 'react';
import './Stock.css'
import Button from "../../UI/button/Button";
import BMW from '../../../assets/images/stock/BMW-i3 1.png'
import StockItem from "./stockItem/StockItem";
import peoples from '../../../assets/images/stock/peoples.png'
import information from '../../../assets/images/stock/information.png'
import battery from '../../../assets/images/stock/battery.png'
import {ModalStore} from "../../../store/modal";
const Stock = () => {
    const setIsTestDriveModalOpen = ModalStore((s) => s.setIsTestDriveModalOpen);
    const setCarName = ModalStore((s) => s.setCarName);
    const setIsRentModalOpen = ModalStore((s) => s.setIsRentModalOpen);
    return (
        <section className="stock">
            <div className="container">
                <div className="stock__content">
                    <div className="stock__top">
                        <h1 className="stock__title">Электромобили в Липецке<br/>в наличии</h1>
                        <p className="stock__subtitle">Узнайте, как использовать самый экологичный <br/> автомобиль в повседневной жизни</p>
                        <div className="stock__buttons">
                                <Button onClick={() => {
                                    setIsTestDriveModalOpen(prev => true)
                                    setCarName(prev => "")
                                }} text="Тест драйв" color="green"/>
                                <Button onClick={() => {
                                    setIsRentModalOpen(prev => true)
                                    setCarName(prev => "")
                                }} text="Аренда электромобиля" color="red"/>
                        </div>
                    </div>
                    <div className="stock__bottom">
                        <StockItem img={peoples} text={`Приобщись к сообществу\nлюбителей современных\nэкологичных автомобилей`}/>
                        <StockItem img={information} text={`Полезная информация\nоб электромобилях`}/>
                        <StockItem img={battery} text={`Развитая сеть зарядных\nустройств`}/>
                    </div>
                </div>
                <img className="stock__img" src={BMW} alt=""/>
            </div>
        </section>
    );
};

export default Stock;