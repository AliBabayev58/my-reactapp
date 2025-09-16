import React from 'react'
import style from "./about.module.css"
import { Header } from '../HomePages/Header'
import { Footer } from '../Footer/Footer'

function About() {



    return (
        <div>
            <Header />
            <section className={style.about}>
                <ul>
                    <p>Psixologiya saytı olaraq biz kimik?</p>
                    <li>Biz, psixoloji bilikləri hər kəs üçün əlçatan və başa düşülən hala gətirmək istəyən mütəxəssislər və könüllülər komandasıyıq.</li>
                    <li>Saytımız mütəxəssis psixoloqlar, psixoterapevtlər, tədqiqatçılar və könüllülərin bir araya gəldiyi bir platformadır.
                        Hədəfimiz, psixologiyanı yalnız akademik çərçivədə saxlamaq deyil, gündəlik həyatın içində başa düşülən və tətbiq edilə
                        bilən bir bilik sahəsinə çevirməkdir.</li>
                    <li>İnanırıq ki, psixoloji sağlamlıq cəmiyyətin rifahı üçün fundamental əhəmiyyət daşıyır və hər kəsin bu sahədə maarifli
                        olması vacibdir.</li>
                </ul>
                <ul>
                    <p>Sayt nə vaxt və hansı məqsədlə yaradılıb?</p>
                    <li>Saytımız 08.04.2024 tarixində fəaliyyətə başlayıb. Əsas məqsədimiz, psixoloji mövzularda yanlış təsəvvürlərin qarşısını
                        almaq, insanları doğru məlumatlarla silahlandırmaq və psixoloji dəstəyə ehtiyacı olanlara etibarlı mənbə təqdim
                        etməkdir.</li>
                    <li>Bununla yanaşı, psixologiya elmini daha əlçatan etmək, elmi və praktiki bilikləri sadə dillə izah etmək əsas
                        prioritetlərimizdəndir.</li>
                    <li>Sayt, təkcə problemlərlə mübarizə aparmaq üçün deyil, həm də şəxsi inkişaf, emosional zəka və həyat keyfiyyətinin
                        artırılması istiqamətində faydalı ola bilər.</li>
                    <li>Dəyərli psixoloqlarımız sizə hər cür psixoloji dəstəyi göstərməyə daima hazırdır yetər ki siz istəyin. Biz sizə ən doğru
                        yol xəritəsi verəcək və daima sizin yanınızda olacağıq.</li>
                </ul>
                <ul>
                    <p>Saytın əsas fəaliyyət sahələri nələrdir?</p>
                    <li>
                        <span>Maarifləndirici məqalələr:</span>
                        Psixoloji mövzuların əhatəli və anlaşıqlı şəkildə izah edildiyi yazılar. Bu məqalələr elmi araşdırmalara, təcrübəyə və
                        praktiki nümunələrə əsaslanır.
                    </li>
                    <li>
                        <span>Psixoloji testlər və özünüqiymətləndirmə alətləri:</span>
                        İstifadəçilərin öz daxili dünyaları ilə əlaqə qurmasına, hiss və davranışlarını anlamağa yardım edən interaktiv vasitələr.
                    </li>
                    <li>
                        <span>Mütəxəssis müsahibələri və təhlillər:</span>
                        Təcrübəli psixoloqlarla aparılan söhbətlər, fərqli baxış bucaqları və gündəmdə olan psixoloji məsələlərə dair izahlar.
                    </li>
                    <li>
                        <span>Onlayn tədbirlər:</span>
                        Vebinarlar, canlı yayım sual-cavab sessiyaları, psixoloji mövzulu canlı təlimlər və diskussiyalar.
                    </li>
                </ul>
                <ul>
                    <p>Komandada kimlər var?</p>
                    <li>Komandamız müxtəlif sahələr üzrə təcrübəli psixoloqlardan, psixoterapevtlərdən, müəlliflərdən və könüllülərdən ibarətdir.
                        Hər bir üzvümüz sahəsində müvafiq təhsil almış və ya praktik təcrübəyə malikdir. Biz birlikdə çalışaraq elmi bilikləri
                        cəmiyyətə faydalı formada təqdim etməyə çalışırıq.</li>
                    <li>Eyni zamanda kontent menecerlərimiz, dizaynerlər və texniki heyətimiz də saytın funksionallığını və vizual keyfiyyətini təmin edir.</li>
                    <li>Saytımızda təqdim olunan bütün məqalələr, testlər və məzmunlar beynəlxalq elmi mənbələrə, psixoloji tədqiqatlara və
                        akademik standartlara əsaslanır.</li>
                    <li>Əgər siz və ya yaxınlarınız psixoloji baxımdan ciddi narahatlıq hiss edirsinizsə, birbaşa ixtisaslı psixoloq və ya
                        psixoterapevtə müraciət etməyiniz çox önəmlidir. Bizim məqsədimiz məlumatlandırmaq, istiqamət vermək və ehtiyac yaranarsa
                        mütəxəssisə yönləndirməkdir.</li>
                </ul>
            </section>
            <Footer />
        </div>
    )
}

export { About }
