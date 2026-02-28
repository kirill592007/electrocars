import React from 'react';
import MainModal from "../MainModal/MainModal";
import {ModalStore} from "../../../store/modal";

const UserAgreement = () => {
    const isUserAgreementModalOpen = ModalStore((s) => s.isUserAgreementModalOpen);
    const setIsUserAgreementModalOpen = ModalStore((s) => s.setIsUserAgreementModalOpen);
    return (
        <MainModal isModalOpen={isUserAgreementModalOpen} setIsModalOpen={setIsUserAgreementModalOpen}>
            <div className="form__text userAgreement">
                <h2 className="title">Пользовательское соглашение</h2>
                <p className="subtitle">1. Вы обязаны купить автомобиль</p>
                <p className="subtitle">2. Потом съешьте огурец</p>
                <p className="subtitle">3. А потом еще и помидор</p>
            </div>
        </MainModal>
    );
};

export default UserAgreement;