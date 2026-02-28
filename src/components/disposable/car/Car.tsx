import React, {useEffect, useState} from 'react';
import {CatalogDB} from "../../../Databases/Catalog";
import {Link, useParams} from 'react-router-dom'
import Button from "../../UI/button/Button";
import './Car.css'
import {ModalStore} from "../../../store/modal";

const Car = () => {
    const params = useParams()
    const car = CatalogDB.filter(item => params.car === item.name)
    const [carImg, setCarImg] = useState(car[0].img)
    const [carImgId, setCarImgId] = useState(0)

    const setIsTestDriveModalOpen = ModalStore((s) => s.setIsTestDriveModalOpen);
    const isTestDriveModalOpen = ModalStore((s) => s.isTestDriveModalOpen);
    const setCarName = ModalStore((s) => s.setCarName);
    const setIsRentModalOpen = ModalStore((s) => s.setIsRentModalOpen);

    useEffect(() => {
        setCarImg(car[0].more.imgs[0])
        setCarImgId(0)
        setCarName(prev => car[0].title)
    }, [params.car])

    const nextPage = () => {
        if (car[0].id === CatalogDB.length) {
            return 0
        } else {
            return car[0].id
        }
    }

    const prevPage = () => {
        if (car[0].id >= 2) {
            return car[0].id - 2
        } else {
            return CatalogDB.length - 1
        }
    }

    const nextAutoImage = () => {
        if (carImgId === car[0].more.imgs.length - 1) {
            return 0
        } else {
            return carImgId + 1
        }
    }

    const prevAutoImage = () => {
        if (carImgId >= 1) {
            return carImgId - 1
        } else {
            return car[0].more.imgs.length - 1
        }
    }

    return (
        <div className={isTestDriveModalOpen ? "car modal__active" : "car"}>
            <div className="container">
                <div className="car__content">
                    <div className="car__top">
                        <img className="car__main_img" src={carImg} alt=""/>
                        <div className="car__info">
                            <h2 className="title__small title__center">{car[0].title}</h2>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Марка</h3>
                                <p className="subtitle">{car[0].more.brand}</p>
                            </div>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Модель</h3>
                                <p className="subtitle">{car[0].more.model}</p>
                            </div>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Тип кузова</h3>
                                <p className="subtitle">{car[0].more.bodyType}</p>
                            </div>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Вид</h3>
                                <p className="subtitle">{car[0].more.type}</p>
                            </div>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Мощность</h3>
                                <p className="subtitle">{car[0].more.power}</p>
                            </div>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Батарея</h3>
                                <p className="subtitle">{car[0].more.battery}</p>
                            </div>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Запас хода</h3>
                                <p className="subtitle">{car[0].powerReserve}</p>
                            </div>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Время зарядки</h3>
                                <p className="subtitle">{car[0].more.chargingTime}</p>
                            </div>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Разгон 0-100 км/ч</h3>
                                <p className="subtitle">{car[0].more.acceleration}</p>
                            </div>
                            <div className="car__info_block">
                                <h3 className="car__info_title">Максимальная скорость</h3>
                                <p className="subtitle">{car[0].more.maxSpeed}</p>
                            </div>
                        </div>
                    </div>
                    <div className="car__images">
                        <div onClick={() => {
                            setCarImg(car[0].more.imgs[prevAutoImage()])
                            setCarImgId(prevAutoImage())
                        }} className="arrow">
                            <div className="arrow_left"/>
                            <div className="arrow_right"/>
                        </div>
                        <div className="car__images_block">
                            {car[0].more.imgs.map((item, idx) => (
                                <img onClick={() => {
                                    setCarImg(car[0].more.imgs[idx])
                                    setCarImgId(idx)
                                }} key={idx} className="car__img" src={item} alt=""/>
                            ))}
                        </div>
                        <div onClick={() => {
                            setCarImg(car[0].more.imgs[nextAutoImage()])
                            setCarImgId(nextAutoImage())
                        }} className="arrow">
                            <div className="arrow_right"/>
                            <div className="arrow_left"/>
                        </div>
                    </div>
                    <div className="buttons__block">
                        <Link to={`/catalog/${CatalogDB[prevPage()].name}`}>
                            <Button text="Предыдущий автомобиль" color="green"/>
                        </Link>
                        <Link to={`/catalog/${CatalogDB[nextPage()].name}`}>
                            <Button text="Следующий автомобиль" color="red"/>
                        </Link>
                    </div>
                    <div className="car__description">
                        <h2 className="title__small">Описание</h2>
                        {car[0].more.description.map((item, idx) => (
                            <p key={idx} className="subtitle">{item}</p>
                        ))}
                    </div>
                    <div className="buttons__block">
                        <Button onClick={() => setIsTestDriveModalOpen(prev => true)} text="Записаться на Тест драйв" color="green"/>
                        <Button onClick={() => setIsRentModalOpen(prev => true)} text="Взять в аренду" color="red"/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Car;