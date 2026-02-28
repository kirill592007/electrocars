import React from 'react';
import {Link, useParams} from "react-router-dom";
import {InformationDB} from "../../../Databases/Information";
import './News.css'
import Button from "../../UI/button/Button";

const News = () => {
    const params = useParams()
    const news = InformationDB.filter(item => params.news === item.name)

    const nextPage = () => {
        if (news[0].id === InformationDB.length) {
            return 1
        } else {
            return news[0].id + 1
        }
    }

    const prevPage = () => {
        if (news[0].id >= 2) {
            return news[0].id - 1
        } else {
            return InformationDB.length
        }
    }

    return (
        <div className="news">
            <div className="container">
                <div className="news__content">
                    {
                        news[0].more.map((item, idx) => (
                            item.type === "mainTitle" ? <h2 className="title">{item.content}</h2> :
                                item.type === "title" ? <h3 className="title__small">{item.content}</h3> :
                                    item.type === "subtitle" ? <p className="subtitle">{item.content}</p> :
                                        <div key={idx} className="news__img_box">
                                            <img className="news__img" src={item.content} alt=""/>
                                        </div>
                        ))
                    }
                    <div className="buttons__block">
                        <Link to={`/information/${prevPage()}`}>
                            <Button text="Предыдущая новость" color="red"/>
                        </Link>
                        <Link to={`/information/${nextPage()}`}>
                            <Button text="Следуюшая новость" color="green"/>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default News;