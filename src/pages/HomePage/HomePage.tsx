import React from 'react';
import Stock from "../../components/disposable/stock/Stock";
import Advantages from "../../components/disposable/advantages/Advantages";
import ChargingStations from "../../components/ChargingStations/ChargingStations";
import Information from "../../components/information/Information";
import Catalog from "../../components/catalog/Catalog";


const HomePage = () => {
    return (
        <>
            <Stock/>
            <Catalog/>
            <Advantages/>
            <ChargingStations/>
            <Information/>
        </>
    );
};

export default HomePage;