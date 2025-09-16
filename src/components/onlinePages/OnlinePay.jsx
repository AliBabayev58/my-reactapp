import React, { useState } from 'react'
import style from "../onlinePages/onlinepay.module.css"
import { İncrease } from "./İncrease"
import { allObje } from "../../pictures"
import { Button } from "../HomePages/Button"

function OnlinePay() {

    const [clear, setClear] = useState("")
    const [selectedDoctor, setSelectedDoctor] = useState([]);


    const temizle = () => {
        setClear("")
    }

    const onClick = () => {
        clear * clear

    }

    const doc = (e) => {
        const sel = e.target.selectedIndex;
        const opt = e.target.options[sel].text;
        setSelectedDoctor(opt)
    }


    return (
        <div>
            <section className={style.online_pay}>
                <div className={style.onlinepay_div}>
                    <img src={allObje.onlinePay} alt="" />
                </div>
                <div className={style.payment}>
                    <div className={style.payment_text}>
                        <h3>Onlayn Ödəmə</h3>
                        <span>80💵 - 290💵</span>
                    </div>


                    <select onClick={doc} value={clear} onChange={(e) => setClear(parseFloat(e.target.value))}
                    >
                        <option value="">Seçim edin</option>
                        <option value="79.99">Aytən Həsənova - 79.99💵</option>
                        <option value="89.99">Aytən Həsənova - 89.99💵</option>
                        <option value="269.99">Aytən Həsənova - 269.99💵</option>
                        <option value="289.99">Aytən Həsənova - 289.99💵</option>
                        <option value="94.99">Emilya Ağazadə - 94.99💵</option>
                        <option value="119.99">Emilya Ağazadə - 119.99💵</option>
                        <option value="220.99">Emilya Ağazadə - 220.99💵</option>
                        <option value="249.99">Emilya Ağazadə - 249.99💵</option>
                        <option value="289.99">Emilya Ağazadə - 289.99💵</option>
                        <option value="99.99">Aysel Həsənova - 99.99💵</option>
                        <option value="139.99">Aysel Həsənova - 139.99💵</option>
                        <option value="179.99">Aysel Həsənova - 179.99💵</option>
                        <option value="269.99">Aysel Həsənova - 269.99💵</option>
                        <option value="99.99">Xanım Nəcəfzadə - 99.99💵</option>
                        <option value="104.99">Xanım Nəcəfzadə - 104.99💵</option>
                        <option value="190.99">Xanım Nəcəfzadə - 190.99💵</option>
                        <option value="284.99">Xanım Nəcəfzadə - 284.99💵</option>
                    </select>

                    {clear !== "" && (
                        <span onClick={temizle}
                            style={{
                                cursor: "pointer",
                                fontSize: "1.2rem",
                                color: "#25B24C",
                                marginTop: "10px",
                                display: "inline-block"
                            }}
                        >
                            Təmizlə
                        </span>
                    )}



                    <div className={style.select_doc} style={{ marginTop: "10px" }}>
                        <strong>Seçilmiş həkimlər:</strong>
                        <ul>
                            {selectedDoctor}
                        </ul>
                    </div>

                    


                    <İncrease clear={clear} />
                    <Button>Səbətə əlavə et</Button>
                </div>
            </section>
        </div>
    )
}

export { OnlinePay }
