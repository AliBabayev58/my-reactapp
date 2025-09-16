import style from "../Contact/contact.module.css"
import { Header } from '../HomePages/Header'
import { allObje } from "../../pictures";
import React, { useState } from 'react';
import { Footer } from "../Footer/Footer";


function Contact() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !topic || !message) {
      setError("Zəhmət olmasa bütün sahələri doldurun.")
    }
    else {
      setError("")
      console.log("Form göndərildi!");

    }

  }
  return (
    <div>
      <Header />
      <div className={style.contact_img_wrapper}>
        <img className={style.contact_img} src={allObje.contact} alt="" />

        <div className={style.contact_text}>
          <h1>Bizimlə əlaqə</h1>
          <p><i>Seansa yazılmaq haqqında və ya sizə qaranlıq qalan mövzular haqqında bizimlə əlaqə saxlaya bilərsiniz.</i></p>
        </div>
      </div>

      <div className={style.all_contact}>
        <form className={style.form} onSubmit={handleSubmit} action="">
          <h2 className={style.form_h2}>Nəsə qaranlıq qaldı?</h2>
          <div className={style.firstDiv}>
            <input onChange={(e) => { setName(e.target.value); if (error) setError(''); }} value={name} className={style.name} type="text" placeholder='Ad Soyad*' />
            <input onChange={(e) => setEmail(e.target.value)} value={email} className={style.email} type="email" name="" id="" placeholder='E-poçt*' />
          </div>
          <select className={style.select_contact}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}>
            <option value="Psixoterapiya ilə bağlı">Psixoterapiya ilə bağlı</option>
            <option value="Təlimlərə qoşulmaq üçün">Təlimlərə qoşulmaq üçün</option>
            <option value="Şikayət">Şikayət</option>
            <option value="Rəhbər heyət ilə görüş">Rəhbər heyət ilə görüş</option>
            <option value="Təklif">Təklif</option>
          </select>
          <textarea className={style.contact_textarea} value={message}
            onChange={(e) => setMessage(e.target.value)} name="" id="" placeholder='Mesajınız*'></textarea>
          {error && <p style={{ color: 'red', marginTop: '5px' }}>{error}</p>}
          <button onSubmit={handleSubmit} className={style.button}>
            Göndərin
          </button>
        </form>

        <div style={{ fontFamily: "Math" }}>

          <div className={style.check_contact}>
            <i class="fa-solid fa-envelope-circle-check"></i>
            <h4 className={style.h4}>Əlaqə</h4>
          </div>
          <div className={style.phone_gmail}>
            <p className={style.phone}>Telefon:<span style={{ color: "black", fontWeight: "900", marginLeft: "5px" }}>+994 50 000 00 00</span></p>
            <p className={style.gmail}>Gmail:<span style={{ color: "black", fontWeight: "900", marginLeft: "15px" }}>demo.project@gmail.com</span></p>
          </div>


        </div>

        <div style={{ fontFamily: "Math" }}>

          <div className={style.clock_contact}>
            <i class="fa-regular fa-clock"></i>
            <h4 className={style.h4}>İş saatları</h4>
          </div>
          <div className={style.contact_hours}>
            <p className={style.week}>Həftə içi:<span style={{ color: "black", fontWeight: "900", marginLeft: "35px" }}>09:00 - 19:00</span></p>
            <p className={style.saturday}>Şənbə günü:<span style={{ color: "black", fontWeight: "900", marginLeft: "9px" }}>10:00 - 19:00</span></p>
            <p className={style.day}>Bazar günü:<span style={{ color: "black", fontWeight: "900", marginLeft: "15px" }}>Fəaliyyət göstərmir!</span></p>

          </div>

        </div>
        <div>

        </div>

      </div>
      <div className={style.map}>
        <a
          href="https://www.google.com/maps/place/Nizami+metro+stansiyas%C4%B1/@40.3796241,49.8277491,17z/data=!3m1!4b1!4m6!3m5!1s0x40307dbd53a26039:0xa03a1a9879723644!8m2!3d40.37962!4d49.830324!16s%2Fg%2F11t88y8zfq?entry=ttu&g_ep=EgoyMDI1MDcyOC4wIKXMDSoASAFQAw%3D%3D"
          className={style.mapLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          📍   Konum al
        </a>
      </div>
      <Footer />
    </div>

  )
}

export { Contact }
