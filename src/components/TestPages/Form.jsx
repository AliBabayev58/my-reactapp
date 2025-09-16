import React from 'react'
import style from "./form.module.css"
import { Test } from "./Test"
import { useForm, ValidationError } from "@formspree/react";


function Form() {

    const [state, handleSubmit] = useForm("mnnbwldn")

    if (state.succeeded) {
        return (<div>
            <div className={style.regis}>
                <p>Qeydiyyat uğurlu oldu!</p>
            </div>
            <Test />
        </div>)



    }

    return (
        <div>

            <section className={style.form_section}>



                <div className={style.all_form}>
                    <div className={style.back_style}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>

                    <div>
                        <ul>
                            <li>1. Bu test psixoloji vəziyyətinizi qiymətləndirir.</li>
                            <li>2. Suallara səmimi cavab verin.</li>
                            <li>3. Cavablarınız gizli saxlanılır.</li>
                            <li>4. Test nəticələri dərhal görünəcək.</li>
                            <li>5. Tövsiyələr avtomatik təqdim olunur.</li>
                        </ul>
                    </div>

                    <form onSubmit={handleSubmit} action="" className={style.form}>
                        <input type="text" name="live" id="child_input" placeholder='Yaşadığınız çətinliyin müddətini qeyd etməyiniz xahiş olunur.' />
                        <div className={style.name_surname}>
                            <input required type="text" name="name" id="" placeholder='Adınızı qeyd edin' />
                            <input required type="text" name="surname" id="" placeholder='Soyadınızı qeyd edin' />
                        </div>
                        <div className={style.wrapper}>
                            <input required type="number" name="phone" id="" placeholder='Əlaqə nömrəsi qeyd edin' />
                            <input required type="text" name="clinic" id="" placeholder='Klinikada olubsuz haçansa?' />
                        </div>
                        <input type="text" name="sleep" id="" placeholder='Son vaxtlar yuxu rejiminiz necədir?' />
                        <input type="submit" value={state.submitting ? "Göndərilir..." : "Göndər"} />
                    </form>
                </div>
            </section>

        </div>
    )
}

export { Form }



