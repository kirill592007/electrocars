import React from 'react';
import './Button.css'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    text: string
    color: "red" | "green"
}
const Button: React.FC<ButtonProps> = ({text, color,  ...props}) => {
    return (
        <button className={`button ${color}__button`} {...props}>
            {text}
        </button>
    );
};

export default Button;