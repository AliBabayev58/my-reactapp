import React from 'react'
import { Header } from '../HomePages/Header'
import { Book } from './Book'
import { allObje } from '../../pictures'
import { Footer } from '../Footer/Footer'

function BookPages() {

    const TextObje = [
        {
            text: `Gerçəklik nədir? “Sən” kimsən? Qərarları necə verirsən? Sənin beyninə başqaları nə üçün lazımdır? İnsan olmaq anlayışını 
            texnologiya necə dəyişə bilər? Dünyaca məşhur müəllif öz tədqiqatında bizi ekstremal idman aləmi ilə tanış edir. Bizə cinayət və 
            ədalət, üz ifadələri, genosid, beyin cərrahiyyəsi, bağırsaq hissiyyatı, robot texnikası və ölümsüzlük axtarışları haqqında danışır. 
            Kəmərlərinizi bağlayın! Bir göz qırpımında insanın daxili kosmik dünyasına səyahətə çıxın. Milyardlarla beyin hüceyrəsinin sıx dolaşmış
             kələfi içində özünüzü görməyi gözləmirsiniz yəqin. Kitab iki suala cavab axtarır: həyat beynimizi necə formalaşdırır və beyin həyatımızı 
             necə formalaşdırır?`,
            image: allObje.book_1,
            title: "Beyin Sənin Hekayən - DAVID EAGLEMAN",
            link: "https://www.qanun.az/beyin-senin-hekayen-1295"
        },
        {
            text: `Məşhur vəkil Culian Məntl karyerasına başlayandan yalnız daha çox pul yığmaq haqda düşünür. Nəyin bahasına olur-olsun, 
            var-dövlətini artırmaq istəyir. Bütün il boyu istirahətsiz işləməsi sağlamlığı üçün baha başa gəlir. Bir gün məhkəmə zalında huşunu 
            itirib yıxılır. Bir müddət müalicə alandan sonra villalarını, “Ferrari”sini satıb ömrü boyu görmək arzusunda olduğu Hindistana səyahət
             edir. Burada rastlaşdığı müdrik ona daha mənalı yaşamağın yollarını öyrədir. Culian geri qayıdıb başına gələnləri keçmiş iş yoldaşına
              danışır. Yeni həyat tərzi Culianı necə dəyişibsə, iş yoldaşı da əvvəlcə onu tanımır. Kitabda mənalı yaşamağın yolları göstərilir. Bu
               əsər həyatını dəyişmək istəyənlər üçün stolüstü kitabdır.`,
            image: allObje.book_2,
            title: "Ferrarisini Satmış Rahibin Gizli Məktubları - ROBIN SHARMA",
            link: "https://www.qanun.az/ferrarisini-satan-rahib-400"
        },
        {
            text: `Bu kitabda Cim Ron özünəməxsus, unikal stildə, daha yaxşı həyat axtarışında olan insanlara ümid, ilham və suallarına cavab 
            ola biləcək ideya və fikirlərini çatdırır. Bu kitab, müəllifin “Siz hal-hazırda malik olduğunuzdan daha çox şeyə nail ola bilərsiniz, 
            çünki Siz daha böyük olmaq imkanına maliksiniz” fikri ilə şərik olanlara real dəyərlər və ilham bəxş edir. Həyat mozaikasının beş əsas
             fraqmentini oxuyub qavradıqda, Siz öz imkanlarınızı indiyə kimi görmədiyiniz şəkildə görəcəksiniz!`,
            image: allObje.book_3,
            title: "Həyat Mozaikasının Beş Əsas Fraqmenti - JIM ROHN",
            link: "https://www.qanun.az/heyat-mozaikasinin-bes-esas-fraqmenti-2600"
        },
        {
            text: `Dünyanın ən qabaqcıl natiqlərindən və fərdi uğur ekspertlərindən biri kimi Brayan Treysi ideal instruktordur. Qazanmaq üçün Danış 
            kitabında Treysi, oxuculara güclü təqdimat etmək, böyük və ya kiçik olmasından asılı olmayaraq istənilən auditoriya qarşısında güclü nitq 
            söyləmək imkanı verən zamanın sınağından keçmiş üsullar təqdim edir. Oxucular bu kitabdan istənilən auditoriya qarşısında inamlı, pozitiv və 
            rahat olmağı, ilk başlanğıcdan insanların diqqətini cəlb etməyi, dinləyicilərin diqqətini özlərində saxlamaq üçün bədən dilindən, vokal 
            üsullardan istifadə etməyi öyrənəcəklər.`,
            image: allObje.book_4,
            title: "Qazanmaq üçün Danış - BRIAN TRACY",
            link: "https://alinino.az/product/qazanmaq-ucun-danis?srsltid=AfmBOopWwsSAaOzjYegGdP6USUeLWI_6gD_8zNaMVST7c8ydxnwQgFnc"
        },
        {
            text: `Bir monet insanı varlandıra bilərmi? Deyəcəksiniz ki, əlbəttə yox. Bəs daha birini əlavə etsək? Daha birini? Başqa birini? 
            Hansısa məqamda kəmiyyət keyfiyyətə keçəcək. İndi təsəvvür edin ki, cüzi bir dəyişiklik həyatınızı tamamilə dəyişir. Fantastik 
            səslənir! Amma monet məsələsindəki kimi, mürəkkəb faiz təsiri işə düşür. Nəhayət, budur, kiçik, amma müntəzəm bir hərəkət böyük
             nəticələrə gətirib çıxarıb. Atomik vərdişlər içində nəhəng gücün gizləndiyi kiçik dəyişikliklərdir! Siz çoxdan dəyişmək istəyirsiniz,
              amma alınmır. Kədərlənməyin! Günahkar siz deyilsiniz, sistemdir. Ceyms Klir vərdişlər, motivasiya və iradə gücü haqqında mifləri 
              dağıdır. Elmi məlumatlar, tədqiqat nəticələri, şəxsi və uğurlu insanların təcrübəsinə söykənərək yaxşı vərdişləri qaçılmaz, pisləri 
              isə qeyri-mümkün etməyin yollarını sadə və başa düşülən dildə izah edir.`,
            image: allObje.book_5,
            title: "Atomik vərdişlər - CEYMS CLİR",
            link: "https://www.qanun.az/atomik-verdisler-3007"
        },
        {
            text: `Allan və Barbara Pizin “Bədən dili haqqında mükəm­məl kitab“ı “ətrafdakıların fikirlərinin onların jestlərinə görə oxunması” ilə bağlı
             hər kəsin şəxsi həyatının tamamilə bütün aspektlərinə və peşəkar fəaliyyətlərinə toxunur. “İstənilən insanı kitab kimi oxumaq”, düzgün 
             davranış qaydası seçmək, hər hansı bir vəziyyətdə özünü inamlı və rahat hiss etmək, ən doğru qərarlar qəbul etmək – bütün bunlar indi real və 
             hər kəsə əlçatandır. Bu kitab sizə həmçinin öz şəxsi qeyri-verbal siqnallarınızı dərk etməyə kömək edəcək və onlardan effektiv ünsiyyət üçün
              istifadə etməyi öyrədəcək. Bədən hərəkətlərinin dilinin yeni, müasir versiyasını öyrənin – belədə hökmən hər şeyə nail olacaqsınız!`,
            image: allObje.book_6,
            title: "Bədən dili - ALLAN & BARBARA PEASE",
            link: "https://www.qanun.az/beden-dili-haqqinda-mukemmel-kitab-260"

        },
        {
            text: `Robert Qrinin “Hakimiyyətin 48 Qanunu” kitabı güc, nüfuz və hakimiyyət oyunlarının mahiyyətini dərindən təhlil edir. Tarix boyu
             güc qazanmış şəxslərin davranış və strategiyalarından ilham alaraq yazılmış əsər, hər bir fəsildə hakimiyyətin müxtəlif aspektlərini
              təqdim edir. Qrin, 48 qanun vasitəsilə oxuculara güc qazanma, nüfuz əldə etmə və rəqiblərə qalib gəlmə yollarını göstərir. Kitabda 
              təqdim olunan qaydalar arasında “Heç vaxt müəlliminizin kölgəsində qalmayın,” “İnsanları özünüzdən asılı vəziyyətə salın,” və
               “Düşmənlərinizi tamamilə məhv edin” kimi prinsip və strategiyalar yer alır. Hər qanun tarixi nümunələrlə izah edilir və bu, 
               oxuculara real həyatda bu qanunların necə tətbiq oluna biləcəyini göstərir. “Hakimiyyətin 48 Qanunu” iş dünyasından şəxsi həyatadək
                müxtəlif sahələrdə təsirli olmaq istəyənlər üçün nəzərdə tutulmuş praktiki bir bələdçidir. `,
            image: allObje.book_7,
            title: "Hakimiyyətin 48 Qanunu -  ROBERT QRİNİN",
            link: "https://www.qanun.az/hakimiyyetin-48-qanunu-1793"
        },
        {
            text: `Deyl Karneginin “Narahatlığı necə aradan qaldırmalı və yaşamağa başlamalı” kitabı narahatlıq və streslə mübarizə aparmağın 
            effektiv yollarını təqdim edir. O, oxucuları narahat edən vəziyyətləri daha yaxşı başa düşməyə, mənfi düşüncələrlə mübarizə yolları 
            tapmağa,problemləri idarə etməyə və nikbin düşüncə tərzi inkişaf etdirməyə dəvət edir.Karneginin səmimi və aydın dili bu kitabı həm
             şəxsi, həm də peşəkar həyatda istifadə oluna bilən qiymətli resursa çevirir. Bu kitab narahatlıqla dolu bir dünyada rahatlıq tapmaq
              istəyənlər və stresdən azad həyat arzulayanlar üçün əvəzolunmaz bələdçidir.`,
            image: allObje.book_8,
            title: "Narahatlığı necə aradan qaldırmalı və yaşamağa başlamalı - DALE CARNEGIE",
            link: "https://www.qanun.az/narahatliga-nece-son-qoymali-ve-rahat-yasamali-dale-carnegie-502"
        },
        {
            text: `Bizim zamanda şirkət yalnız o vaxt gəlirlə işləyəcək ki, onda əməkdaşlıq ruhu hökm sürsün, rəhbər vəzifələri dəqiq 
            müəyyənləşdirsin, hər bir əməkdaş isə öz iş yerində şirkətin uğurunun qeydinə qalsın. Ona görə də rəhbərlərin öz ətraflarına istedadlı
             əməkdaşları toplaması həmişə çox mühümdür. C.C.Foksun kitabı bu çətin vəzifəni yerinə yetirmək üçün sınanmış və qeyri-standart 
             tövsiyələrdən ibarətdir. Tövsiyələr müəllifin və bir sıra Amerika şirkətlərinin aparıcı top-menecerlərinin real təcrübələrinə 
             əsaslanmışdır və yüksək səviyyədə praktiki əhəmiyyət kəsb edirlər. Kitab həm hazırda fəaliyyət göstərən rəhbərlər, həm də vəzifə 
             tutmağa çalışanlar və gələcəkdə böyük rəhbər olmaq istəyənlər üçün nəzərdə tutulmuşdur.`,
            image: allObje.book_9,
            title: "Necə böyük rəhbər olmalı - JEFFREY J. FOX",
            link: "https://alinino.az/product/nece-boyuk-rehber-olmali-2?srsltid=AfmBOopCEaZ8XFtpMAZKp3bJ1qh7-l2S-eHiTy0-Joq17O1FWghZ7nbO"
        },
        {
            text: `Bütün arzularımız həyata keçə bilərmi? Təkcə gələcəyimizi deyil, keçmişimizi də dəyişə bilərikmi? Düşüncə gücü ilə DNT-mizə
             təsir göstərmək mümkündürmü? Rezonans qanunu cavab verir: Bəli! Başımıza gələn hər şeyin səbəbini Rezonans qanununda tapa bilərik.
              Rezonans qanunu hamımıza təsir edir. Onun sayəsində istədiyimiz hər şeyi həyatımıza cəlb edə bilərik. Düzünə qalsa, onsuz da elə 
              belə edirik. Rezonans qanunu sübut edir ki, sərhədlər yalnız bizim beynimizdədir. Hər dövrün öz inkişaf yolu var və hər dövr öz 
              sərhədlərini qoyur. Əziz oxucu, sən də hal-hazırda yeni sərhədlərin astanasında dayanmısan. Bu kitab səni arzularına və məqsədlərinə
               çatdıracaq. Odur ki, arzu və məqsəd siyahın hazır olsun!`,
            image: allObje.book_10,
            title: "Rezonans qanunu - PYER FRANK",
            link: "https://www.qanun.az/rezonans-qanunu-2992"
        },
        {
            text: `Robert Qrinin “İnsan Təbiətinin Qanunları” əsəri, insan davranışlarını daha dərindən anlamaq, münasibətləri inkişaf etdirmək və 
            həyatdakı müxtəlif qarşılıq-lı təsirləri idarə etmək istəyənlər üçün mükəmməl bir bələdçidir. Müəllif, insan təbiətinin mürəkkəbliyini
             izah etmək üçün tarixi şəxsiyyətlərin təcrübələrindən, psixoloji analizlərdən və dərin fəlsəfi mülahizələrdən istifadə edir. Kitabda,
              insan emosiyalarını, ambisiyalarını və instinktlərini idarə etməyə kömək edən 18 əsas qanun təqdim olunur. Hər bir qanun, insan 
              təbiətinin fərqli tərəflərini izah edir və oxuculara həm öz daxili güclərini kəşf etməyə, həm də başqalarının davranışlarını daha
               yaxşı başa düşməyə imkan yaradır. Kitabın əsas mövzuları arasında:
             • Empati və başqalarının hisslərini anlamağın əhəmiyyəti,
             • Manipulyasiyadan qorunmaq yolları,
              • Öz zəifliklərini dərk edərək güclü tərəflərə çevirmək,
              • İnsan münasibətlərində daha təsirli və uğurlu olmaq üçün strategiyalar yer alır. “İnsan Təbiətinin Qanunları”, yalnız şəxsi 
              inkişaf deyil, həm də liderlik, münasibətlərin idarəsi və fərdi gücün artırılması üçün praktiki tövsiyələr təqdim edən bir əsərdir.`,
            image: allObje.book_11,
            title: "İnsan Təbiətinin Qanunları -",
            link: "https://www.qanun.az/insan-tebietinin-qanunlari-3089"
        },
    ]
    return (
        <div>
            <Header />
            <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                {TextObje.map((index, key) => {
                    return <Book key={key} image={index.image} text={index.text} title={index.title} link={index.link} />
                })}
            </div>
            <Footer />
        </div>
    )
}

export { BookPages }
