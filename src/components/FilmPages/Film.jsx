import React from 'react'
import style from "./film.module.css"
import { Footer } from '../Footer/Footer'

function Film(props) {
    const handle = () => {
        window.location.href = props.link
    }
    return (
        <div>
            <section onClick={handle} className={style.film_sec}>
                <div className={style.film_text}>
                    <h1>{props.title}</h1>
                    <p>{props.text}</p>
                </div>


                <div className={style.film_image}>
                    <img src={props.image} alt="" />
                </div>

            </section>
        </div>
    )
}

export { Film }
