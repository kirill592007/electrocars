import React from 'react';

type FiltersItemProps = {
    text: string;
    id: string;
    func: () => void
}

const FiltersItem: React.FC<FiltersItemProps> = ({text, id, func}) => {
    return (
        <div className="checkbox-wrapper-1">
            <input onChange={() => func()} id={`example-` + id} className="substituted" type="checkbox" aria-hidden="true" />
            <label className="subtitle__small" htmlFor={`example-` + id}>{text}</label>
        </div>
    );
};

export default FiltersItem;