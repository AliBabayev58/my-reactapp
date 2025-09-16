import React, { useState } from 'react'
import { allObje } from "../../pictures"
import style from "../HomePages/meetingform.module.css"
import { Button } from "../HomePages/Button"

function MeetingForm() {

    const [show, setshow] = useState(true)

    const Click = () => {
        setshow(prev => !prev)
    }

    return (
        <div style={{ position: 'relative' }}>

            {show && <section className={style.secMetting}>


                <div className={style.meetingImg}>
                    <img src={allObje.meetingImg} alt="" />
                </div>


                <div className={style.text_form}>
                    <form className={style.meeting_form} action="">

                        <input type="text" name="" id="" placeholder='Adınızı qeyd edin' />
                        <input type="text" name="" id="" placeholder='Mobil nömrə qeyd edin' />
                        <input type="email" name="" id="" placeholder='Gmail qeyd edin' />
                        <select className={style.meeting_select} name="" id="">
                            <option value="">Psixoloqunu seç</option>
                            <option value="">Aytən Həsənova</option>
                            <option value="">Emilya Ağazadə</option>
                            <option value="">Aysel Həsənova</option>
                            <option value="">Xanım Nəcəfzadə</option>
                        </select>
                        <textarea className={style.form_select} placeholder='Mesajınızı qısa qeyd edin...' name="" id=""></textarea>
                        <Button>Göndər</Button>
                    </form>
                </div>
                <i onClick={Click} className={`fa-solid fa-square-xmark ${style.form_x}`}></i>
            </section>
            }
        </div>
    )
}

export { MeetingForm }
