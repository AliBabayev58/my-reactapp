import React from 'react'
import style from "./comment.module.css"

function Comment(props) {

    return (
        <div>

            <section className={style.commentSection}>
                <p>{props.text}</p>
                <h3>{props.name}</h3>
                <span>⭐⭐⭐⭐⭐</span>
            </section>

            

        </div>
    )
}

export { Comment }
