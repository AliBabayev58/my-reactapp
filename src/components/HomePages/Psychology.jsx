import React from 'react'
import style from "../HomePages/psychology.module.css"

function Psychology() {
    return (
        <div>

            <section className={style.psychology}>

                <div className={style.psychology_1}>
                    <h2>🧠 Psixologiya nədir?</h2>
                    <p>Psixologiya — insanın və heyvanların davranışlarını, duyğularını, düşüncələrini və psixi proseslərini öyrənən elmdir.
                        Bu elm sahəsi həm fərdi, həm də qrup halında davranışları araşdırır və onların arxasındakı səbəbləri anlamağa çalışır.
                        Psixologiya elmi həm də fəaliyyət və ünsiyyətin psixoloji problemlərini öyrənir. Psixika fəaliyyət və ünsiyyət prosesində
                        müxtəlif formalarda təzahür edir. Psixologiya beyində obyektiv aləmin subyektiv surəti kimi əmələ gələn psixikanın
                        faktları, qanunauyğunluqları və mexanizmləri haqqında elmdir. Psixologiya elmi qədim tarixə malikdir. Psixoloji anlayışlar
                        sistem şəklində ilk dəfə olaraq Aristotelin (eramızdan əvvəl IV əsr) "Ruh haqqında" traktatında şərh olunmuşdur. Traktat
                        psixologiya yox, "ruh haqqında" adlanır. Bu da təsadüfi deyildir. Uzun müddət (XIX əsrin sonlarına qədər) psixologiya
                        elmi fəlsəfəyə aid fənn hesab olunub. Avropa ədəbiyyatında mental (latın sözü olub "psixi olan" deməkdir) fəlsəfə,
                        ruhiyyat, pnevmatalogiya (pnevma – yunan sözü olub nəfəs, ruh deməkdir) adlandırılmışlar.
                        XVIII əsrin sonuna qədər psixologiya sözü nə ingilis, nə də fransız ədəbiyyatında işlənmişdir. Alman ədəbiyyatında isə psixologiya sözü ensiklopedist alim Xristian Volfun 1732-ci ildə "Emprik psixologiya" və 1734-cü ildə "Rasional psixologiya" kitabları nəşr olunandan sonra məlum olmuşdur.</p>
                </div>
             
                <div className={style.psychology_2}>
                    <h2>🧩 Psixologiya hansı sahələri əhatə edir?</h2>
                    <ul>
                        <li>💼 Klinik psixologiya – Psixi pozuntuların diaqnostikası və müalicəsi</li>
                        <li>👶 Uşaq psixologiyası – Uşaqların psixi və emosional inkişafı</li>
                        <li>🏫 Təhsil psixologiyası – Təlim və öyrənmə proseslərində davranışların araşdırılması</li>
                        <li>👥 Sosial psixologiya – İnsanların sosial mühitdə necə davrandıqları</li>
                        <li>🧑‍💼 İş və təşkilat psixologiyası – İş mühitində psixoloji amillərin öyrənilməsi</li>
                    </ul>
                </div>

            </section>

        </div>
    )
}

export { Psychology }
