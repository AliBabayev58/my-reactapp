import React, { useState } from 'react';
import style from "../HomePages/meeting.module.css";
import buttonStyle from "../HomePages/button.module.css";
import { Button } from '../HomePages/Button';
import { allObje } from "../../pictures";
import { MeetingForm } from './MeetingForm';

function Meeting() {
    const [disable, setdisable] = useState(false);

    const handleClick = () => {
        if (!disable) {
            setdisable(true); 
        }
    };

    return (
        <div>
            <section className={style.meeting}>
                <div className={style.meeting_text}>
                    <span>İşinizi peşəkarlara həvalə edin!</span>
                    <h2>Komandamız Sizə Kömək Etməyə Daima Hazırdır</h2>


                    <Button className={buttonStyle.medium} onClick={handleClick}>
                        Görüş Təyin et
                    </Button>
                </div>

                <div className={style.therapySession_div}>
                    <img
                        className={style.therapySession_img}
                        src={allObje.therapySession}
                        alt=""
                    />
                </div>
            </section>


            {disable ? <MeetingForm /> : null}
        </div>
    );
}

export { Meeting };
