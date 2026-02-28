import React, {useState} from 'react';
import Input from "../../UI/input/Input";
import Button from "../../UI/button/Button";
import MainModal from "../../modal/MainModal/MainModal";
import {ModalStore} from "../../../store/modal";
import recall from '../../../assets/images/forms/recall.png'
import {useSubmitForm} from "../../../hooks/useSubmitForm/useSubmitForm";
import check from "../../../assets/images/forms/check.png";
import cross from "../../../assets/images/forms/cross.png";
import {FormValues} from "../../../types/formsType";
import {useValidate} from "../../../hooks/useValidate/useValidate";

const Recall = () => {
    const isRecallModalOpen = ModalStore((s) => s.isRecallModalOpen);
    const setIsRecallModalOpen = ModalStore((s) => s.setIsRecallModalOpen);
    const setIsUserAgreementModalOpen = ModalStore((s) => s.setIsUserAgreementModalOpen);

    const [values, setValues] = useState<FormValues>({
        name: "",
        phone: "",
        agree: false,
    });

    const carName = "noCarName"
    const {submitForm, status} = useSubmitForm(`❗СРОЧНО ПЕРЕЗВОНИТЬ ${values.name}❗❗❗\n📲Телефон: ${values.phone}\n${!values.agree ? "❌" : "✅"}А также он ${!values.agree ? "не " : ""}принимает пользовательское соглашение\n🤣🤣🤣🤣🤣🤣🤣🤣🤣`)
    const {handleChangeInput, handleSubmit, errors} = useValidate({values, setValues, submitForm, carName})
    return (
        <MainModal isModalOpen={isRecallModalOpen} setIsModalOpen={setIsRecallModalOpen}>
                    <div className="form__content">
                        <div onClick={() => setIsRecallModalOpen(prev => false)} className="form__cross"/>
                        <img src={recall} alt="" className="form__img"/>
                        {
                            status === 'idle' ? <>
                                <div className="form__right">
                                    <div className="form__text form__text_center">
                                        <h2 className="title">Заказать обратный звонок</h2>
                                        <p className="subtitle">Отправьте нам свой номер телефона и мы Вам позвоним!</p>
                                    </div>
                                    <form className="form__bottom" onSubmit={handleSubmit}>
                                        <div>
                                            <p className="subtitle error">{errors.name ? errors.name : <br/>}</p>
                                            <Input className={errors.name && "input__error"} name="name" value={values.name} onChange={handleChangeInput} maxLength={25} placeholder="Имя"/>
                                        </div>
                                        <div>
                                            <p className="subtitle error">{errors.phone ? errors.phone : <br/>}</p>
                                            <Input className={errors.phone && "input__error"} name="phone" value={values.phone} onChange={handleChangeInput} maxLength={35} placeholder="Телефон"/>
                                        </div>
                                        <div className="checkbox-wrapper-1">
                                            <input name="agree" checked={values.agree} onChange={handleChangeInput} className="substituted" type="checkbox" aria-hidden="true" />
                                            <p className="subtitle__small">Я принимаю <span onClick={() => setIsUserAgreementModalOpen(prev => true)} className="link">пользовательское соглашение</span></p>
                                        </div>
                                        <Button type="submit" text="Отправить" color="green"/>
                                    </form>
                                </div>
                            </> : <div className="form__status">
                                {
                                    status === "loading" ? <div className="form__loader"/> : <img className="form__status_img" src={status === "success" ? check : cross} alt=""/>
                                }
                                <h2 className="title__20">{status === "success" ? "Отправлено!" : status === "loading" ? "Загрузка..." : status === "network-error" ? "Нет соединения с интернетом" : "Ошибка сервера"}</h2>
                                <h2 className="title__20">{status === "success" ? "С вами свяжутся в ближайшее время" : status === "loading" ? "" : status === "network-error" ? "Проверьте подключение" : "Попробуйте позже"}</h2>
                            </div>
                        }
                    </div>
        </MainModal>
    );
};

export default Recall;