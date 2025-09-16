import React, { useState } from 'react'
import style from "./result.module.css"
import { allObje } from '../../pictures'
import { Count } from "./Count"

function Result() {
    const say = Count(500, 5, 20)
    return (
        <div className={style.result_div}>


            <div>
                <img src={allObje.mental_1} alt="" />
                <Count target={500} step={5} intervalMs={20} />
                <span>Müraciət sayı</span>
            </div>
            <div>
                <img src={allObje.mental_2} alt="" />
                <Count target={120} step={5} intervalMs={20} />
                <span>Təlim sayı</span>
            </div>
            <div>
                <img src={allObje.mental_3} alt="" />
                <Count target={90} step={5} intervalMs={20} />
                <span>Seans sayı</span>
            </div>
            <div>
                <img src={allObje.mental_4} alt="" />
                <Count target={11} step={5} intervalMs={20} />
                <span>Mütəxəssis</span>
            </div>

        </div>
    )
}

export { Result }
