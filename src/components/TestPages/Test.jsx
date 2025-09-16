import React, { useState } from 'react'
import style from "./test.module.css"
import { Button } from '../HomePages/Button'

function Test() {
    const [result, resultSet] = useState(0)
    const [reduce, reduceSet] = useState(0)
    const Click = () => {
        resultSet(prev => {
            return prev + 1

        })


    }



    const handleClick = () => {
        reduceSet(prev => {

            return prev + 1

        })
    }

    const resultButton = () => {
        if (result >= 4) {
            confirm("Yüksək depressiya riski var. Psixoloqla danışmaq yaxşı olar. ⚠️");

        }
        else if (result >= 2) {
            confirm("Orta risk. Özünü müşahidə et və dəstək axtar. 🟡");

        }
        else {
            confirm("Depressiya riski aşağıdır. ✅")

        }

    }

    return (
        <div>
            <section className={style.section_question}>
                <h2>Psixoloji Test</h2>
                <div className={style.question}>

                    {questions.map((q, index) => (
                        <div className={style.questionItem} key={index}>
                            <h3>{q.question}</h3>
                            <div className={style.options}>
                                <label>
                                    <input onClick={Click} type="radio" name={`question-${index}`} value="bəli" />
                                    Bəli
                                </label>
                                <label>
                                    <input onClick={handleClick} type="radio" name={`question-${index}`} value="xeyr" />
                                    Xeyr
                                </label>
                            </div>
                        </div>
                    ))}

                </div>
                <div className={style.btn_div}>
                    <Button onClick={resultButton}>Nəticə</Button>
                    <h3>Bəli seçilənlər: {result}</h3>
                    <h3>Xeyr seçilənlər: {reduce}</h3>
                </div>
            </section>


        </div>
    )
}

const questions = [
    { question: "Son 2 həftədə tez-tez özünü yorğun hiss etmisən?" },
    { question: "Sən əvvəllər zövq aldığın şeylərdən indi az həzz alırsan?" },
    { question: "Yuxu rejimində dəyişiklik olub? (çox yatmaq və ya az yatmaq)" },
    { question: "Özünü tez-tez kədərli və ümidsiz hiss edirsən?" },
    { question: "Konsentrasiya etməkdə çətinlik çəkirsən?" }
];

export { Test }
