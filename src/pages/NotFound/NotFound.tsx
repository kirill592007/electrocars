import React from 'react';
import {Link} from 'react-router-dom'
import './NotFound.css'
const NotFound = () => {
    return (
        <div className="notFound">
            <h2 className="title">Ай ай ай куда перешел?</h2>
            <Link className="subtitle" to="/">На главую</Link>
        </div>
    );
};

export default NotFound;