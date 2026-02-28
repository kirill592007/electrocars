import React, {Dispatch, SetStateAction, useState} from "react";
import {FormValues, FormErrors} from "../../types/formsType";

type useValidateParams = {
    values: FormValues,
    setValues: Dispatch<SetStateAction<FormValues>>
    carName?: string
    setCarNameError?: Dispatch<SetStateAction<boolean>>
    submitForm: () => void
}

export const useValidate = ({values, setValues, carName, setCarNameError, submitForm}: useValidateParams) => {
    const [errors, setErrors] = useState<FormErrors>({});

    const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, type, value, checked } = e.target;
        setValues(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : type === "date" || type === "time" || name === "text" ? {exist: true, value: value} : value,
        }));
    };

    const handleChangeTextarea = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setValues(prev => ({
            ...prev,
            [name]: {exist: true, value: value},
        }));
    }

    const validate = (): FormErrors => {
        const newErrors: FormErrors = {};

        if (!values.name.trim()) {
            newErrors.name = "Имя обязательно";
        } else if (values.name.length < 3) {
            newErrors.name = "Минимум 3 символа";
        }

        if (!values.phone) {
            newErrors.phone = "Телефон обязательно"
        }

        if (values.text?.exist) {
            if (!values.text.value) {
                newErrors.text = "Введите текст"
            }
        }

        if (values.date?.exist) {
            if (!values.date.value) {
                newErrors.date = "Выберите дату";
            } else {
                const today = new Date();
                const selectedDate = new Date(values.date.value);
                if (selectedDate <= today) {
                    newErrors.date = "Эту дату нельзя выбрать";
                }
            }
        }

        if (values.time?.exist) {
            if (!values.time) {
                newErrors.time = "Выберите время";
            } else {
                const time = Number(values.time.value.slice(0, 2))
                if (time < 8 || time > 18) {
                    newErrors.time = "08:00 - 18:00"
                }
            }
        }

        return newErrors;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            if (carName) {
                Object.keys(values).map(item => setValues(prev => ({...prev, [item]: item === 'agree' ? false : item === 'date' || item === "time" || item === "text" ? {exist: true, value: ""} : ""})))
                submitForm()
            } else {
                if (setCarNameError) {
                    setCarNameError(true)
                    setTimeout(() => {
                        setCarNameError(false)
                    }, 2000)
                }
            }
        }
    };

    return {handleChangeInput, handleSubmit, handleChangeTextarea ,errors}
}