import React, {Dispatch, SetStateAction} from 'react';
import './Filters.css'
import {filtersType} from "../../types/FiltersType";
import {useFilter} from "../../hooks/useFilter/useFilter";
import FiltersItem from "./FiltersItem/FiltersItem";

type FiltersProps = {
    filters: filtersType;
    setFilters: Dispatch<SetStateAction<filtersType>>
}

const Filters: React.FC<FiltersProps> = ({filters, setFilters}) => {
    const {addFilterDrive, addFilter} = useFilter({filters, setFilters})

    return (
            <div className="filters">
                <div className="filters__content">
                    <h2 className="title">Фильтры:</h2>
                    <div className="filters__bottom">
                        <div className="filters__column">
                            <h3 className="title__20">Привод:</h3>
                            <FiltersItem text="rwd" id="1" func={() => addFilterDrive("rwd")}/>
                            <FiltersItem text="fwd" id="2" func={() => addFilterDrive("fwd")}/>
                            <FiltersItem text="awd" id="3" func={() => addFilterDrive("awd")}/>
                        </div>
                        <div className="filters__column">
                            <h3 className="title__20">Пробег:</h3>
                            <FiltersItem text="0 - 20000 миль" id="4" func={() => addFilter(0, 20000, filters.mileage.values, "mileage")}/>
                            <FiltersItem text="20000 - 50000 миль" id="5" func={() => addFilter(20001, 50000, filters.mileage.values, "mileage")}/>
                            <FiltersItem text="50000 - 100000 миль" id="6" func={() => addFilter(50001, 100000, filters.mileage.values, "mileage")}/>
                            <FiltersItem text="100000+ миль" id="7" func={() => addFilter(100001, 999999999, filters.mileage.values, "mileage")}/>
                        </div>
                        <div className="filters__column">
                            <h3 className="title__20">Год выпуска:</h3>
                            <FiltersItem text="2000 - 2015" id="8" func={() => addFilter(2000, 2015, filters.yearOfManufacture.values, "yearOfManufacture")}/>
                            <FiltersItem text="2016 - 2017" id="9" func={() => addFilter(2016, 2017, filters.yearOfManufacture.values, "yearOfManufacture")}/>
                            <FiltersItem text="2018 - 2019" id="10" func={() => addFilter(2018, 2019, filters.yearOfManufacture.values, "yearOfManufacture")}/>
                            <FiltersItem text="2020+" id="11" func={() => addFilter(2020, 3000, filters.yearOfManufacture.values, "yearOfManufacture")}/>
                        </div>
                        <div className="filters__column">
                            <h3 className="title__20">Цена:</h3>
                            <FiltersItem text="0$ - 10000$" id="12" func={() => addFilter(0, 10000, filters.price.values, "price")}/>
                            <FiltersItem text="10000$ - 20000$" id="13" func={() => addFilter(10001, 20000, filters.price.values, "price")}/>
                            <FiltersItem text="20000$ - 50000$" id="14" func={() => addFilter(20001, 50000, filters.price.values, "price")}/>
                            <FiltersItem text="50000$+" id="15" func={() => addFilter(50001, 99999999, filters.price.values, "price")}/>
                        </div>
                    </div>
                </div>
            </div>
    );
};

export default Filters;