import React, {useState} from 'react';
import {Link, useLocation, useSearchParams} from 'react-router-dom'
import {CatalogDB} from "../../Databases/Catalog";
import CarCard from "../disposable/carCard/CarCard";
import './Catalog.css'
import Button from "../UI/button/Button";
import Pagination from "../UI/pagination/Pagination";
import {usePage} from "../../hooks/usePage/usePage";
import Filters from "../Filters/Filters";
import {filtersType} from "../../types/FiltersType";
import cross from '../../assets/images/forms/cross.png'
import {useFilter} from "../../hooks/useFilter/useFilter";

const Catalog = () => {
    const location = useLocation()
    const [searchParams] = useSearchParams()
    const [filters, setFilters] = useState<filtersType>({
        drive: [],
        mileage: {
            isChecked: false,
            values: []
        },
        yearOfManufacture: {
            isChecked: false,
            values: []
        },
        price: {
            isChecked: false,
            values: []
        }
    })
    const numberOfPage = Number(searchParams.get('page'))

    const {filteredCatalog, search, setSearch} = useFilter({filters, setFilters})
    const {slicedDB, pagination, changePage} = usePage(filteredCatalog, numberOfPage, 6)

    const cards = location.pathname === '/' ? CatalogDB.slice(0, 3) : slicedDB

    return (
        <div className="catalog">
            <div className="container">
                <div className="catalog__content">
                    <h2 className="title">Каталог электромобилей</h2>
                    {
                        location.pathname === "/catalog" && <div className="catalog__search input">
                            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск авто..." type="text" className="catalog__input"/>
                            <div onClick={() => setSearch('')} className="form__cross"/>
                        </div>
                    }
                    <div className="catalog__bottom">
                        {
                            location.pathname === "/catalog" && <Filters filters={filters} setFilters={setFilters}/>
                        }
                        {
                            cards.length === 0 && <div className="catalog__notFound">
                                <img className="catalog__notFound_img" src={cross} alt=""/>
                                <h2 className="title">По вашим фильтрам ничего не найдено</h2>
                            </div>
                        }
                        <div className="catalog__cards">
                            {
                                cards.map(item => (
                                    <CarCard key={item.id} path={item.name} title={item.title} drive={item.drive} mileage={item.mileage} powerReserve={item.powerReserve} price={item.price} yearOfManufacture={item.yearOfManufacture} img={item.img}/>
                                ))
                            }
                        </div>
                    </div>
                    {
                        location.pathname === '/' && <Link to="/catalog?page=1">
                            <Button text="Посмотреть все автомобили" color="red"/>
                        </Link>
                    }
                    {
                        location.pathname === '/catalog' && <Pagination pathname={location.pathname} changePage={changePage} numberOfPage={numberOfPage} pagination={pagination}/>
                    }
                </div>
            </div>
        </div>
    );
};

export default Catalog;