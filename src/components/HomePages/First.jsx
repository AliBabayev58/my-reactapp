import React from 'react'
import { allObje } from '../../pictures'
import { Button } from "./Button"
import style from "./first.module.css"
import { Link } from 'react-router-dom'
function First() {
    return (
        <div>

            <section className={style.first}>
                <div className={style.first_div}>
                    <div className={style.first_text}>
                        <h1>Daxili Sükunətə Səyahətiniz Buradan Başlayır</h1>
                        <p>Xoş gəlmisiniz! Burada siz özünüzü daha yaxşı tanıya, duyğularınızı anlamağa başlaya və həyat keyfiyyətinizi artırmağa
                            kömək edəcək elmi əsaslı psixoloji dəstək tapa bilərsiniz.</p>
                    </div>
                    <Link className={style.appeal} to="contact">Bizə müraciət edin!</Link>
                </div>
            </section>

        </div>
    )
}

export { First }
