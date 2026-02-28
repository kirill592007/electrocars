import React, {useState} from 'react';
import './Questions.css'
import Button from "../../UI/button/Button";
import {QuestionsDB} from "../../../Databases/Questions";
import {ModalStore} from "../../../store/modal";

const Questions = () => {
    const [answer, setAnswer] = useState<number[]>([])
    const setIsQuestionModalOpen = ModalStore((s) => s.setIsQuestionModalOpen);

    const showAnswer = (id: number) => {
        const filterAnswers = answer.filter(item => item !== id)
        answer.includes(id) ? setAnswer(filterAnswers) : setAnswer([...answer, id])
    }

    return (
        <div className="questions">
            <div className="container">
                <div className="questions__content">
                    <h2 className="title">Справочный центр</h2>
                    <Button onClick={() => setIsQuestionModalOpen(prev => true)} text="Задать вопрос" color="green"/>
                    <div className="questions__bottom">
                        <h2 className="title">Часто задаваемые вопросы</h2>
                        <div className="questions__box">
                            {
                                QuestionsDB.map(item => (
                                    <div onClick={() => showAnswer(item.id)} key={item.id} className="question">
                                        <div className="question__left">
                                            <h3 className={`title__small ${answer.includes(item.id) && "question__title"}`}>{item.question}</h3>
                                            <p className={`subtitle ${answer.includes(item.id) && "answer"}`}>{item.answer}</p>
                                        </div>
                                        <div className={`question__arrow ${answer.includes(item.id) && "question__arrow_reverse"}`}/>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Questions;