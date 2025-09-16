import React from 'react'
import { BookPages } from './BookPages'
import { allObje } from "../../pictures"
import style from "./book.module.css"
import { Footer } from '../Footer/Footer'

function Book(props) {

    const handle = () => {
        window.location.href = props.link
    }

    return (
        <div>


            <div onClick={handle} className={style.book}>
                <div className={style.book_text}>
                    <h1>{props.title}</h1>
                    <p>{props.text}</p>
                </div>
                <div className={style.book_img}>
                    <img src={props.image} alt="" />
                </div>
            </div>
        </div>
    )
}

export { Book }
