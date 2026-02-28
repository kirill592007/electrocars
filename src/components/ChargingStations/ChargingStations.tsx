import React from 'react';
import "./ChargingStations.css"
const ChargingStations = () => {
    return (
        <section className="chargingStations">
            <div className="container">
                <h2 className="title">Карта электрозаправок</h2>
            </div>
            <iframe className="map" src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d54863.169988964844!2d39.504698543581895!3d52.576257412365095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1z0K3Qu9C10LrRgtGA0L7Qt9Cw0L_RgNCw0LLQutC4INCb0LjQv9C10YbQug!5e0!3m2!1sru!2skg!4v1767190403858!5m2!1sru!2skg" loading="lazy"/>
        </section>
    );
};

export default ChargingStations;