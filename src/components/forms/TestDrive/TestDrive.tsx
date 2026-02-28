import React, {useState} from 'react';
import MainModal from "../../modal/MainModal/MainModal";
import {ModalStore} from "../../../store/modal";
import Input from "../../UI/input/Input";
import '../Forms.css'
import test_drive from '../../../assets/images/forms/test_drive.png'
import Button from "../../UI/button/Button";
import { Link } from 'react-router-dom';
import {useSubmitForm} from "../../../hooks/useSubmitForm/useSubmitForm";
import check from "../../../assets/images/forms/check.png";
import cross from "../../../assets/images/forms/cross.png";
import {useValidate} from "../../../hooks/useValidate/useValidate";
import {FormValues} from "../../../types/formsType";

const TestDrive = () => {
    const setIsTestDriveModalOpen = ModalStore((s) => s.setIsTestDriveModalOpen);
    const isTestDriveModalOpen = ModalStore((s) => s.isTestDriveModalOpen);
    const carName = ModalStore((s) => s.carName);
    const setIsUserAgreementModalOpen = ModalStore((s) => s.setIsUserAgreementModalOpen);

    const [values, setValues] = useState<FormValues>({
        name: "",
        phone: "",
        date: {
            exist: true,
            value: ""
        },
        time: {
            exist: true,
            value: ""
        },
        agree: false,
    });

    const [carNameError, setCarNameError] = useState(false)

    const {submitForm, status} = useSubmitForm(`🍅${values.name} хочет прокатиться за БЕСПЛАТНО на вашем автомобиле❗❗❗\n⚽Он выбрал: ${carName}\n📦Позвоните ему на: ${values.phone}\n🍥А дата и время: ${values.date?.value} ${values.time?.value}\n${!values.agree ? "❌" : "✅"}А также он ${!values.agree ? "не " : ""}принимает пользовательское соглашение\n🤣🤣🤣🤣🤣🤣🤣🤣🤣`)
    const {handleChangeInput, handleSubmit, errors} = useValidate({values, setValues, carName, setCarNameError, submitForm})

    return (
        <>
            <MainModal isModalOpen={isTestDriveModalOpen} setIsModalOpen={setIsTestDriveModalOpen}>
                <div className="form__content">
                    <div onClick={() => setIsTestDriveModalOpen(prev => false)} className="form__cross"/>
                    <img className="form__img" src={test_drive} alt=""/>
                    {
                        status === 'idle' ? <div className="form__right">
                            <div className="form__text form__text_center">
                                <h2 className="title">Запись на тест драйв</h2>
                                {
                                    carName === "" ? <Link onClick={() => setIsTestDriveModalOpen(prev => false)} to="/catalog?page=1" className="subtitle">Выбрать автомобиль {'>'}</Link> :
                                        <p className="subtitle">Вы выбрали: {carName}</p>
                                }
                                {
                                    carNameError && <p className="subtitle error">Вы не выбрали автомобиль!!!</p>
                                }
                            </div>
                            <form className="form__bottom" onSubmit={handleSubmit} noValidate>
                                <div>
                                    <p className="subtitle error">{errors.name ? errors.name : <br/>}</p>
                                    <Input className={errors.name && "input__error"} name="name" value={values.name} onChange={handleChangeInput} maxLength={25} placeholder="Имя"/>
                                </div>
                                <div>
                                    <p className="subtitle error">{errors.phone ? errors.phone : <br/>}</p>
                                    <Input className={errors.phone && "input__error"} name="phone" value={values.phone} onChange={handleChangeInput} maxLength={35} placeholder="Телефон"/>
                                </div>
                                <div className="form__date">
                                    <div className="form__date_box">
                                        <p className="subtitle">Дата</p>
                                        <p className="subtitle error">{errors.date ? errors.date : <br/>}</p>
                                        <Input name="date" value={values.date?.value} onChange={handleChangeInput} className={errors.date ? "date input__error" : "date"} type="date"/>
                                    </div>
                                    <div className="form__date_box">
                                        <p className="subtitle">Время</p>
                                        <p className="subtitle error">{errors.time ? errors.time : <br/>}</p>
                                        <Input name="time" value={values.time?.value} onChange={handleChangeInput} className={errors.time ? "date input__error" : "date"} type="time"/>
                                    </div>
                                </div>
                                <div className="checkbox-wrapper-1">
                                    <input name="agree" checked={values.agree} onChange={handleChangeInput} className="substituted" type="checkbox" aria-hidden="true" />
                                    <p className="subtitle__small">Я принимаю <span onClick={() => setIsUserAgreementModalOpen(prev => true)} className="link">пользовательское соглашение</span></p>
                                </div>
                                <Button type="submit" text="Записаться" color="green"/>
                            </form>
                        </div> : <div className="form__status">
                            {
                                status === "loading" ? <div className="form__loader"/> : <img className="form__status_img" src={status === "success" ? check : cross} alt=""/>
                            }
                            <h2 className="title__20">{status === "success" ? "Отправлено!" : status === "loading" ? "Загрузка..." : status === "network-error" ? "Нет соединения с интернетом" : "Ошибка сервера"}</h2>
                            <h2 className="title__20">{status === "success" ? "С вами свяжутся в ближайшее время" : status === "loading" ? "" : status === "network-error" ? "Проверьте подключение" : "Попробуйте позже"}</h2>
                        </div>
                    }
                </div>
            </MainModal>
        </>
    );
};

export default TestDrive;