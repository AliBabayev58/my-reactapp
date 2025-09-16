import React, { useState } from 'react'
import style from "../onlinePages/onlinepay.module.css"
import { OnlinePay } from "./OnlinePay"


function İncrease({ clear }) {
    const [increase, setIncrease] = useState(1)


    const increaseClick = () => {
        setIncrease(prev => prev + 1);
    };

    const reduceClick = () => {
        if (increase > 1) {
            setIncrease(prev => prev - 1);
        }
    };
    const total = clear * increase
    return (

        <div>
            <div className={style.inc_div} style={{ display: 'flex', fontSize: "1.5rem", gap: "13px" }}>
                <span style={{ cursor: "pointer" }} onClick={reduceClick}>-</span>
                <p>{increase}</p>
                <span style={{ cursor: "pointer" }} onClick={increaseClick}>+</span>
            </div>
            <h1 className={style.inc_h1}>{total.toFixed(2)}</h1>
        </div>
    )
}

export { İncrease }
