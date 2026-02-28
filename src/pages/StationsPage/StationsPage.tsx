import React from 'react';
import ChargingStations from "../../components/ChargingStations/ChargingStations";
import OpenStations from "../../components/forms/OpenStations/OpenStations";

const StationsPage = () => {
    return (
        <div>
            <ChargingStations/>
            <OpenStations/>
        </div>
    );
};

export default StationsPage;