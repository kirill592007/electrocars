import React from 'react';
import {Link} from "react-router-dom";
import './Pagination.css'
import {paginationType} from "../../../types/paginationType";

type PaginationProps = {
    changePage: (char: "-" | "+") => number;
    pagination: paginationType[]
    numberOfPage: number;
    pathname: string
}

const Pagination: React.FC<PaginationProps> = ({changePage, pagination, numberOfPage, pathname}) => {
    return (
        <div className="pagination">
            <Link to={`${pathname}?page=${changePage("-")}`} className="arrow">
                <div className="arrow_left"/>
                <div className="arrow_right"/>
            </Link>
            {
                pagination.map(item => (
                    <Link key={item.id} to={`${pathname}?page=${item.page}`} className={`circle ${numberOfPage === item.page ? "circle_active" : ""}`}>{item.page}</Link>
                ))
            }
            <Link to={`${pathname}?page=${changePage("+")}`} className="arrow">
                <div className="arrow_right"/>
                <div className="arrow_left"/>
            </Link>
        </div>
    );
};

export default Pagination;