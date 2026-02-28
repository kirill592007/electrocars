import React from 'react';
import TestDrive from "../forms/TestDrive/TestDrive";
import {ModalStore} from "../../store/modal";
import Recall from "../forms/Recall/Recall";
import Question from "../forms/Question/Question";
import Rent from "../forms/Rent/Rent";
import UserAgreement from "./UserAgreement/UserAgreement";

const Modals = () => {
    const isTestDriveModalOpen = ModalStore((s) => s.isTestDriveModalOpen);
    const isRecallModalOpen = ModalStore((s) => s.isRecallModalOpen);
    const isQuestionModalOpen = ModalStore((s) => s.isQuestionModalOpen);
    const isRentModalOpen = ModalStore((s) => s.isRentModalOpen);
    const isUserAgreementModalOpen = ModalStore((s) => s.isUserAgreementModalOpen);
    return (
        <>
            {isTestDriveModalOpen && <TestDrive/>}
            {isRecallModalOpen && <Recall/>}
            {isQuestionModalOpen && <Question/>}
            {isRentModalOpen && <Rent/>}
            {isUserAgreementModalOpen && <UserAgreement/>}
        </>
    );
};

export default Modals;