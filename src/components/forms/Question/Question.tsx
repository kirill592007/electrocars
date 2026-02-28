import React, {useState} from 'react';
import MainModal from "../../modal/MainModal/MainModal";
import question from "../../../assets/images/forms/question.png";
import Input from "../../UI/input/Input";
import Button from "../../UI/button/Button";
import {ModalStore} from "../../../store/modal";
import {useSubmitForm} from "../../../hooks/useSubmitForm/useSubmitForm";
import check from "../../../assets/images/forms/check.png";
import cross from "../../../assets/images/forms/cross.png";
import {FormValues} from "../../../types/formsType";
import {useValidate} from "../../../hooks/useValidate/useValidate";

const Question = () => {
    const setIsQuestionModalOpen = ModalStore((s) => s.setIsQuestionModalOpen);
    const setIsUserAgreementModalOpen = ModalStore((s) => s.setIsUserAgreementModalOpen);
    const isQuestionModalOpen = ModalStore((s) => s.isQuestionModalOpen);

    const [values, setValues] = useState<FormValues>({
        name: "",
        phone: "",
        text: {
            exist: true,
            value: ""
        },
        agree: false,
    });

    const carName = "noCarName"
    const {submitForm, status} = useSubmitForm(`❓ ${values.name} задаёт свой никому не нужный вопрос❗❗❗\n☎А его телефон: ${values.phone}\n🪛А вопрос таков: ${values.text?.value}\n${!values.agree ? "❌" : "✅"}А также он ${!values.agree ? "не " : ""}принимает пользовательское соглашение\n🤣🤣🤣🤣🤣🤣🤣🤣🤣`)
    const {handleChangeInput, handleSubmit, handleChangeTextarea, errors} = useValidate({values, setValues, submitForm, carName})

    return (
        <MainModal isModalOpen={isQuestionModalOpen} setIsModalOpen={setIsQuestionModalOpen}>
            <div className="form__content">
                <div onClick={() => setIsQuestionModalOpen(prev => false)} className="form__cross"/>
                <img className="form__img" src={question} alt=""/>
                {
                    status === 'idle' ? <>
                        <div className="form__right">
                            <div className="form__text form__text_center">
                                <h2 className="title">Задать вопрос</h2>
                                <p className="subtitle">Если Вы не нашли ответ на вопрос, заполните форму</p>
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
                                <div>
                                    <p className="subtitle error">{errors.text ? errors.text : <br/>}</p>
                                    <textarea name="text" value={values.text?.value} onChange={handleChangeTextarea} rows={5} className={`${errors.text && "input__error"} input textarea`} placeholder="Ваш вопрос..."/>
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

export default Question;