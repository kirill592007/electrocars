import React from 'react';

type StockItemProps = {
    img: string;
    text: string
}
const StockItem: React.FC<StockItemProps> = ({img, text}) => {
    return (
        <div className="stock__item">
            <img className="stock__item_img" src={img} alt=""/>
            <p className="subtitle">{text}</p>
        </div>
    );
};

export default StockItem;