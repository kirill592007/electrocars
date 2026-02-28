import React from 'react';
import './Advantages.css'
import {AdvantageItems} from "../../../Databases/AdvantagesItems"
import AdvantagesItem from "./AdvantagesItem/AdvantagesItem";
const Advantages = () => {
    return (
        <section className="advantages">
            <div className="container">
                <div className="advantages__content">
                    <h2 className="title">Преимущества электротранспорта</h2>
                    <div className="advantagesItems">
                        {AdvantageItems.map(item => (
                            <AdvantagesItem key={item.id} img={item.img} title={item.title} subtitle={item.subtitle}/>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Advantages;