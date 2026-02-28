import React, {useState} from 'react';
import '../Forms.css'
import Input from "../../UI/input/Input";
import Button from "../../UI/button/Button";
import open_stations from '../../../assets/images/forms/open_stations.png'
import cross from '../../../assets/images/forms/cross.png'
import check from '../../../assets/images/forms/check.png'
import {useSubmitForm} from "../../../hooks/useSubmitForm/useSubmitForm";
import {FormValues} from "../../../types/formsType";
import {useValidate} from "../../../hooks/useValidate/useValidate";

const OpenStations = () => {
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
    const {submitForm, status} = useSubmitForm(`👍${values.name} хочет открыть новую СТАНЦИЮ ПОДЗАРЯДКИ❗❗❗\n📞Он указал свой телефон: ${values.phone}\n🫵Где же ему хочется открыть СТАНЦИЮ ПОДЗАРЯДКИ❓❓❓\n🫓а вот здесь: ${values.text?.value}\n${!values.agree ? "❌" : "✅"}И ему было бы ${!values.agree ? "не " : ""}удобно заряжаться там`)
    const {handleChangeInput, handleSubmit, handleChangeTextarea, errors} = useValidate({values, setValues, submitForm, carName})

    return (
        <div className="form open__stations">
            <div className="container">
                <div className="form__content">
                    <img className="form__img" src={open_stations} alt=""/>
                    {
                        status === 'idle' ? <>
                            <div className="form__right">
                                <div className="form__text">
                                    <h2 className="title__20">Где открыть следующую станцию подзарядки?</h2>
                                    <p className="subtitle">Есть идеи, напишите нам.</p>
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
                                        <textarea name="text" value={values.text?.value} onChange={handleChangeTextarea} rows={5} className={`${errors.text && "input__error"} input textarea`} placeholder="Место для новой зарядной станции"/>
                                    </div>
                                    <div className="checkbox-wrapper-1">
                                        <input name="agree" checked={values.agree} onChange={handleChangeInput} className="substituted" type="checkbox" aria-hidden="true" />
                                        <p className="subtitle__small">Да, мне было бы удобно заряжаться в предложенном мной месте</p>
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
            </div>
        </div>
    );
};
export default OpenStations;