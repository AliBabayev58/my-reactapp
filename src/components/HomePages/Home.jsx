import React, { useEffect, useState } from 'react';
import { Header } from './Header';
import { Doctors } from './Doctors';
import { allObje } from "../../pictures";
import { Meeting } from './Meeting';
import { Psychology } from './Psychology';
import style from "../HomePages/home.module.css";
import { First } from './First';
import { Result } from "./Result"
import { Comment } from './Comment';
import styleComment from "../HomePages/comment.module.css";
import { Toggle } from './Toggle';
import { Footer } from '../Footer/Footer';

const backimg = [
    allObje.homescreen_1,
    allObje.homescreen_2,
    allObje.homescreen_3,
    allObje.homescreen_4,
];

const texts = [
    {
        name: "Aysel Həmidova",
        text: `Seansa gələndə çox həyəcanlı idim və nə gözləyəcəyimi bilmirdim. Amma terapevt çox səmimi qarşıladı və özümü rahat hiss etdim.
        Hisslərimi açıqca danışa bildim və çox faydalı tövsiyələr aldım. Çıxanda elə bil uzun müddət ağırlıq çəkmişəm, indi rahatam. Mütləq yenidən gələcəyəm.`
    },
    {
        name: "Elvin İsayev",
        text: `İlk dəfə psixoloqa gəldim və əvvəlcə utandım. Amma danışdıqca rahatladım və problemimlə daha səmimi üzləşdim. Terapiya zamanı 
        özümü çox başa düşülmüş hiss etdim. Həqiqətən seans faydalı oldu və həyatıma fərqli baxış qazandırdı.`
    },
    {
        name: "Nigar Abbaslı",
        text: `Seansdan sonra hiss edirəm ki, daxilimdəki gərginlik azalır. Terapevt məni diqqətlə dinlədi və konkret məsləhətlər verdi. Artıq
        mənəvi olaraq daha yüngüləm və həyatla bağlı perspektivim dəyişdi. Bu təcrübəni hər kəsə tövsiyə edə bilərəm.`
    },
    {
        name: "Tunar Qədirov",
        text: `Gələndə fikirləşirdim ki, mənim problemim kiçikdir və əhəmiyyətli deyil. Amma seansdan sonra anladım ki, hər bir duyğu vacibdir
        və üzərinə getmək lazımdır. Çıxanda özümə və emosiyalarıma daha çox hörmət hiss etdim. Terapevt çox mehriban və anlayışlı idi.`
    },
    {
        name: "Həsən Həsənli",
        text: `Seansa gəlməzdən əvvəl çox tərəddüd edirdim, çünki heç vaxt psixoloqla görüşməmişdim. İlk dəqiqələrdə özümü bir az gərgin hiss 
        etdim, amma danışmağa başladıqca rahatladım. Psixoloqun diqqətlə dinləməsi və heç bir qınama olmadan məni anlaması çox xoş idi. Mənim üçün ən 
        böyük rahatlıq hisslərimi azad şəkildə ifadə edə bilmək oldu. Çox vaxt yaxınlarıma danışanda ya məsləhət verirlər, ya da başa düşmürlər, amma
         burda tam əksini gördüm.`

    },
    {
        name: "Elmira Namazov",
        text: `Bu seans mənim üçün çox dəyərli oldu. Uzun müddətdir ki, daxilimdə qarışıqlıq, özümə inamsızlıq yaşayırdım. Hisslərimi ifadə edə 
        bilmirdim, amma burda rahat danışa bildim. Psixoloq sadəcə məni dinləməklə kifayətlənmədi, həm də mənə həyatıma fərqli tərəfdən baxmağı
         öyrətdi. Əvvəlcə düşündüyüm problemlərin bəzilərinin əslində kiçik və idarə oluna bilən şeylər olduğunu başa düşdüm.`
    },
    {
        name: "Miray Əlizadə",
        text: `Uzun müddət stress və gərginlik içində idim, elə bil həyatım bir yükə çevrilmişdi. Psixoloqa gəldiyim ilk görüşdə özümü qəribə hiss 
        edirdim, çünki nə danışacağımı bilmirdim. Amma o qədər səmimi atmosfer yaratdılar ki, qısa müddətdə açıldım.`
    },
    {
        name: "Fatimə Quliyeva",
        text: `Artıq mənəvi olaraq daha yüngüləm və həyatla bağlı perspektivim dəyişdi. Bu təcrübəni hər kəsə tövsiyə edə bilərəm. Artıq hiss 
        edirəm ki, həyatımı daha balanslı idarə edə bilərəm`
    },
    {
        name: "Aslan Aslanov",
        text: `Seansa gəlməmişdən öncə çox fikirləşirdim ki, bəlkə də bu, mənə kömək etməyəcək. Amma artıq ilk görüşdən sonra düşüncəm dəyişdi. 
        Çox dərin və səmimi bir söhbət oldu. Mənə elə gəldi ki, nəhayət, kimsə məni doğrudan da anlayır və dinləyir. Uşaqlıqdan qalan bəzi 
        travmalarımı danışmaq çətin idi, amma psixoloq o qədər peşəkar yanaşdı ki, çəkinmədən paylaşa bildim.`
    },
    {
        name: "Leyla Məmmədova",
        text: `Əvvəlcə düşünürdüm ki, psixoloqa getmək yalnız çox ciddi problemi olan insanlar üçündür. Amma buraya gəldiyimdən sonra anladım ki, 
        əslində hər kəsin belə bir dəstəyə ehtiyacı var. Çünki həyatımızda çox zaman özümüzü anlaya bilmirik və doğru yolda olub-olmadığımızı
         bilmirik. Bu seansda mən həm özüm haqqında, həm də münasibətlərim haqqında dərin düşüncələrə getdim.`
    },
    {
        name: "Səbuhi Babazadə",
        text: `Psixoloq çox diqqətlə və empatiya ilə yanaşdı, məni rahatlatdı və özümü daha yaxşı tanımağıma kömək etdi. İndi həyatımı daha 
        balanslı və məqsədli şəkildə yaşamaq istəyirəm. Məncə bu təcrübə həyatımı dəyişməyə başlayacaq. Ən çox xoşuma gələn şey – məni hazır 
        həllərə yönləndirməmələri, özümün cavabları tapmağıma dəstək olmaları idi. Bu, mənə daha güclü və azad hiss etdirdi. Çıxanda hiss etdim
         ki, beynimdəki qarışıqlıq bir az aydınlığa çevrildi.`
    },
];




function Home() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent(prev => (prev === backimg.length - 1 ? 0 : prev + 1));
        }, 3000);
        return () => clearInterval(interval);
    }, []);


    const [show, setShow] = useState(4)
    function Again() {
        setShow(prev => {
            const newShow = prev + 2;
            if (newShow >= texts.length) {
                alert("Şərhlər sona çatdı");
                return texts.length; 
            }
            return newShow;
        });
    }


    return (
        <div>
            <div
                className={style.back}
                style={{ backgroundImage: `url(${backimg[current]})` }}
            >
                <Header />
                <First />
            </div>


            <div className={style.home_doctors}>
                <Doctors id={1} name="Aytən Həsənova" education="Türkiyənin Hacettepe Universitetinin məzunu" image={allObje.doctor1} />
                <Doctors id={2} name="Emilya Ağazadə" education="Bakı Dövlət Universitetinin məzunu" image={allObje.doctor2} />
                <Doctors id={3} name="Aysel Həsənova" education="Xəzər Universitetinin məzunu" image={allObje.doctor3} />
                <Doctors id={4} name="Xanım Nəcəfzadə" education="Türkiyənin İstanbul Üniversitesinin məzunu" image={allObje.doctor4} />
                <Doctors id={5} name="Nəcəf Nəcəfzadə" education="İstanbul Üniversitesi Cerrahpaşa Tıp Fakültesi" image={allObje.doctor5} />
                <Doctors id={6} name="Əsmər Abdullayeva" education="Azərbaycan Tibb Universiteti" image={allObje.doctor6} />
            </div>


            <Meeting />
            <Psychology />
            <Result />
            <Toggle />
            <div className={styleComment.comment}>
                {texts.slice(0, show).map((item, index) => (
                    <Comment key={index} name={item.name} text={item.text} />

                ))}
            </div>
            <button onClick={Again} className={style.again}>
                🔄 Yenə göstər
            </button>

            <Footer />
        </div>
    );
}

export { Home };
