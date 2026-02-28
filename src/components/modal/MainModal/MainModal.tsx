import React from 'react';
import './MainModal.css'

type MainModalProps = {
    isModalOpen: boolean
    setIsModalOpen: (fn: (prev: boolean) => boolean) => void
    children: React.ReactNode
}

const MainModal: React.FC<MainModalProps> = ({isModalOpen, setIsModalOpen, children}) => {
    return (
        <div onClick={() => setIsModalOpen(prev => false)} className="modal">
            <div onClick={(e) => e.stopPropagation()} className="modal__content">
                {children}
            </div>
        </div>
    );
};

export default MainModal;