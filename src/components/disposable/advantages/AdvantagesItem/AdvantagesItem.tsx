import React from 'react';
import './AdvantagesItem.css'

type AdvantagesItemProps = {
    img: string
    title: string
    subtitle: string
}
const AdvantagesItem: React.FC<AdvantagesItemProps> = ({img, title, subtitle}) => {
    return (
        <div className="advantagesItem">
            <img className="advantagesItem__img" src={img} alt=""/>
            <div className="advantagesItem__content">
                <h3 className="advantages__title">{title}</h3>
                <p className="subtitle">{subtitle}</p>
            </div>
        </div>
    );
};

export default AdvantagesItem;