import React from 'react'
import { Film } from './Film'
import { Header } from '../HomePages/Header'
import { allObje } from '../../pictures'
import { Footer } from '../Footer/Footer'

function FilmWatch() {
    const FilmObje = [
        {
            text: `Nina Sayers adlı gənc və utancaq balerina, Nyu York balet truppasında çalışır və həyatı yalnız rəqs ətrafında qurulub. O, 
            mükəmməllik üçün çalışan, anasının nəzarətində yaşayan və emosional baxımdan sıxılmış bir insandır. Teatr yeni mövsümdə Çaykovskinin
             məşhur “Swan Lake” (Qu gölü) baletini səhnələşdirməyə hazırlaşır. Nina həm saf və incə Ağ Qu quşunu, həm də ehtiraslı və qaranlıq 
             Qara Qu quşunu canlandırmaq üçün seçilir. Lakin bu ikiqat rolu oynamaq onun psixoloji sabitliyini sarsıdır. O, Ağ Qu roluna uyğundur,
             lakin Qara Qu rolunu ifa etmək üçün içindəki qaranlıq tərəfi oyatmağa çalışarkən psixoloji gərginlik və halüsinasiyalar yaşamağa 
             başlayır. Yeni rəqqasə Lily ilə rəqabət və eyni zamanda cazibə içindəki münasibəti, Nina'nın iç dünyasında parçalanma yaradır. O, 
             Lily-nin yerinə keçmək istədiyini düşünür və zamanla öz reallığını itirməyə başlayır. Güzgülərdəki əksləri, dəyişən bədəni, 
             halüsinasiyalar və təqib hissləri onu dərin psixoz vəziyyətinə salır. `,
            image: allObje.film_1,
            title: "Black Swan (2010)",
            link: "https://www.imdb.com/title/tt0947798/"
        },
        {
            text: `Film 1954-cü ildə, ABŞ federal marşalı Teddy Daniels və onun yeni təyin olunmuş ortağı Chuck Aule-un Shutter Island adlı uzaq
             və təcrid olunmuş bir adada yerləşən Ashecliffe adlı psixiatriya xəstəxanasına gəlməsi ilə başlayır. Onların missiyası — ruhi 
             xəstələr üçün təhlükəli olan bu müəssisədən bir qadın xəstənin, Rachel Solando-nun müəmmalı şəkildə yoxa çıxmasını araşdırmaqdır. 
             Teddy araşdırma zamanı müəssisənin içində qəribəliklər hiss edir: həkimlər və personal ondan məlumatları gizlədir, xəstələr qorxu 
             içindədir və adada hər şey sanki reallıqdan bir az uzaqdır. Teddy-nin özü də psixoloji travmalar yaşayır. O, İkinci Dünya 
             Müharibəsində iştirak etmiş, Dachau düşərgəsinin azad olunmasında olmuş və həyat yoldaşını bir piroman tərəfindən törədilmiş yanğında
              itirmişdir. Xəstəxananın ən təhlükəli qanadlarından biri olan "Ward C"yə girməyə çalışdıqca, onun ətrafındakı reallıq daha da 
              bulanıqlaşır. Paralel olaraq halüsinasiyalar, kabuslar və keçmişə dair ağrılı xatirələr onu izləyir. Bu araşdırma onu getdikcə daha 
              çox öz keçmişinə və adadakı həqiqətə yaxınlaşdırır.`,
            image: allObje.film_2,
            title: "Shutter Island (2010)",
            link: "https://www.imdb.com/title/tt1130884/"
        },
        {
            text: `Film 1980-ci illərin Gotham şəhərində baş verir. Baş qəhrəman Arthur Fleck — zehni pozğunluqdan əziyyət çəkən, tək yaşayan,
             anası Penny Fleck ilə birlikdə yaşayan kasıb bir adamdır. O, gündüzlər uşaq partilərində kloun kimi işləyir, axşamlar isə stand-up
              komediyaçı olmaq arzusundadır. Arthur, həm zehni xəstəlikləri, həm də cəmiyyətin ona qarşı laqeyd münasibəti səbəbilə getdikcə 
              cəmiyyətə qarşı içində qəzəb və nifrət hissləri yığmağa başlayır. Arthur-un əsas problemlərindən biri — nevroloji bir pozğunluq 
              səbəbindən istəmədən və nəzarətsiz şəkildə gülməsidir. İnsanlar onu anlamır, qəribə və təhlükəli hesab edirlər. Onun bu vəziyyəti 
              onu həm işdən, həm sosial həyatından uzaqlaşdırır. Ən böyük təsir isə dövlətin səhiyyə sisteminin kəsilməsi nəticəsində aldığı 
              dərman və psixoloji dəstəyin dayandırılması ilə olur. Artıq Arthur heç bir şəkildə özünü sabit və nəzarətli saxlaya bilmir. Film 
              anarxiya, sosial bərabərsizlik, zehni xəstəliklər və cəmiyyətin marginal insanlara münasibəti mövzularını dərin və narahatedici 
              şəkildə araşdırır. Joker — burada sadəcə bir superqəhrəmanın düşməni deyil, sistemin yaratdığı, laqeydlik və zorakılıq içində 
              formalaşmış bir anti-qəhrəmandır.`,
            image: allObje.film_3,
            title: "Joker (2019)",
            link: "https://www.imdb.com/title/tt7286456/"
        },
        {
            text: `Film, yazıçı Gillian Flynn-in eyni adlı romanından ekranlaşdırılıb və rejissoru David Fincher-dir. Hadisələr Nick və Amy Dunne 
            adlı evli cütlüyün həyatında baş verir. Onların nikahı əvvəlcə mükəmməl görünsə də, Amy-nin itkin düşməsi ilə bütün həyatları alt-üst
             olur. Amy-nin yoxa çıxması mediasın, polis və ictimaiyyətin diqqətini cəlb edir. Nick polis tərəfindən əsas şübhəli kimi görülür, 
             çünki onun davranışları şübhəlidir və evlilikləri ilə bağlı bəzi sirrlər açılır. Film iki paralel süjet xəttindən ibarətdir: bir 
             tərəfdə Amy-nin yoxa çıxması və polis araşdırması, digər tərəfdə isə Amy-nin öz şəxsi gündəliyi vasitəsilə keçmişini və evlilikdə
              yaşadığı narazılıqları təsvir edir. Tamaşaçı yavaş-yavaş anlayır ki, Amy özü yoxa çıxmağın planını qurub, məqsədi isə Nick-i
               cəzalandırmaqdır. Onun əri ilə münasibətləri çox gərgindir, xüsusilə Nick-in ona qarşı xəyanəti və soyuq münasibəti Amy-ni belə 
               ekstremal addımlar atmağa sövq edir. Amy-nin planı çox mürəkkəb və hiyləgərdir — o, öz yoxa çıxmasını süni qətl kimi göstərir və
                Nick-i bu cinayətdə ittiham etmək üçün sübutlar qoyur.`,
            image: allObje.film_4,
            title: "Gone Girl (2014)",
            link: "https://www.imdb.com/title/tt2267998/"
        },
        {
            text: `Film M. Night Shyamalan tərəfindən rejissorluğu edilmiş psixoloji triller janrındadır. Hadisələr Kevin Wendell Crumb adlı bir 
            kişinin ətrafında cərəyan edir. Kevin-də Dissosiativ Şəxsiyyət Pozğunluğu (DŞP) mövcuddur və onun şəxsiyyətlərinin sayı 23-dür. Hər 
            bir şəxsiyyətin öz xarakteri, səsi, davranış tərzi və fiziki xüsusiyyətləri vardır. Film başlandığında Kevin, məktəb qızlarından üçünü
             qaçırır və onları gizli bir yerdə saxlayır. Gənc qızlar bu şəraitdə həyatda qalmaq üçün müxtəlif yollar axtarır və Kevin-in 
             şəxsiyyətləri ilə qarşılaşırlar. Kevin-in içindəki fərqli şəxsiyyətlərdən biri — “The Beast” (Canavar) — qeyri-adi güc və çeviklik 
             göstərən təhlükəli və qorxunc bir varlıqdır. Bu şəxsiyyətin ortaya çıxması ilə vəziyyət daha da gərginləşir. Psixiatr Dr. Fletcher
              Kevin ilə görüşərək onun şəxsiyyətləri və daxili mübarizəsi barədə məlumat əldə etməyə çalışır. Onun vasitəsilə tamaşaçı Kevin-in 
              psixikasına, travmalarına və şəxsiyyətlər arasındakı kompleks münasibətlərə yaxınlaşır. Film zamanı yavaş-yavaş ortaya çıxır ki, 
              Kevin-in şəxsiyyətləri yalnız sadə dəyişikliklər deyil, eyni zamanda keçmişdə yaşadığı ağır travmaların və şiddətin nəticəsidir.`,
            image: allObje.film_5,
            title: "Split (2016)",
            link: "https://www.imdb.com/title/tt4972582/"
        },
    ]
    return (
        <div>
            <Header />
            <div>
                {
                    FilmObje.map((index, key) => {
                        return <Film key={key} text={index.text} image={index.image} title={index.title} link={index.link} />
                    })
                }
            </div>
            <Footer />

        </div>
    )
}

export { FilmWatch }