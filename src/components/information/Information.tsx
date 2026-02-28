import React from 'react';
import './Information.css'
import {InformationDB} from "../../Databases/Information";
import Button from "../UI/button/Button";
import {Link, useLocation, useSearchParams} from "react-router-dom";
import {usePage} from "../../hooks/usePage/usePage";
import Pagination from "../UI/pagination/Pagination";

const Information = () => {
    const location = useLocation()
    const [searchParams] = useSearchParams()

    const numberOfPage = Number(searchParams.get('page'))

    const {slicedDB, pagination, changePage} = usePage(InformationDB, numberOfPage, 2)

    const cards = location.pathname === '/' ? InformationDB.slice(0, 1) : slicedDB
    return (
        <section className="information">
            <div className="container">
                <div className="information__content">
                    <h2 className="title">Полезные материалы</h2>
                    <div className="information__blocks">
                        {
                            cards.map(item => (
                                <div key={item.id} className="information__block">
                                    <img className="information__img" src={item.img} alt=""/>
                                    <div className="information__text">
                                        <h3 className="title__small">{item.title}</h3>
                                        <p className="subtitle">{item.subtitle}</p>
                                        <Link className="information__link" to={`/information/` + item.id}>
                                            <Button text="Подробнее" color="green"/>
                                        </Link>
                                    </div>
                                </div>
                            ))
                        }
                        {
                            location.pathname === '/information' ? <Pagination pathname={location.pathname} changePage={changePage} numberOfPage={numberOfPage} pagination={pagination}/> : ""
                        }
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Information;