import React from 'react';
import './Input.css'

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    classname?: string
}

const Input: React.FC<InputProps> = ({className, ...props}) => {
    return (
        <input type="text" className={className ? `input ${className}` : 'input'} {...props}/>
    );
};

export default Input;