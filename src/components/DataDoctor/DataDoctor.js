
import { allObje } from "../../pictures"
let Data_Doctor = [
    {
        id: 1,
        name: "Aytən Həsənova",
        text: `Dr. Aytən Həsənova Bakı Dövlət Universitetinin Psixologiya fakültəsini fərqlənmə diplomu ilə bitirmişdir. Təhsilini daha sonra 
        Türkiyədə İstanbul Universitetində "Klinik Psixologiya" üzrə magistratura ilə davam etdirmişdir. O, psixoloji yardım sahəsində 9 ildən 
        artıq təcrübəyə malikdir və həm fərdi, həm də qrup terapiyası aparmışdır.

        Aytən xanım əsasən depressiya, panik atak, özgüvən çatışmazlığı, uşaqlarda davranış pozuntuları və ailə münasibətləri üzrə ixtisaslaşıb. Bir çox
        beynəlxalq seminarlarda və konfranslarda iştirak edərək müasir psixoterapiya metodlarını öyrənmişdir.

        Onun yanaşma prinsipi insanın daxili gücünü kəşf etməsinə və gündəlik həyatda emosional balansı qoruyaraq daha sağlam münasibətlər qurmasına 
        dəstək olmaqdır. Pasiyentləri tərəfindən anlayışlı, dəstəkləyici və motivasiyaedici bir psixoloq kimi tanınır.`,
        img: allObje.doctor1

    },
    {
        id: 2,
        name: "Emilya Ağazadə",
        text: `Dr. Emilya Ağazadə Bakı Dövlət Universitetinin Psixologiya fakültəsini bitirmişdir. O, təhsil illərindən başlayaraq uşaq və 
        yeniyetmələrlə psixoloji iş sahəsinə xüsusi maraq göstərmiş, müxtəlif mərkəzlərdə təcrübə keçmişdir. Hazırda 7 ildən artıq peşəkar 
        təcrübəyə malikdir və bir çox məktəb və psixoloji mərkəzlərdə fəaliyyət göstərmişdir.

        Emilya xanım əsasən uşaqlarda davranış pozuntuları, yeniyetmələrdə emosional dəyişikliklər, diqqət və yaddaş problemləri, həmçinin ailədaxili 
        münasibətlərin uşaqlara təsiri sahəsində ixtisaslaşıb. O, həm fərdi, həm də qrup terapiyaları apararaq uşaqların sosial bacarıqlarının inkişafına 
        və özünüifadə qabiliyyətinin güclənməsinə dəstək olur.

        Bakı və regionlarda keçirilən müxtəlif seminar və təlimlərdə iştirak edərək oyun terapiyası, art-terapiya və koqnitiv-bihevioral terapiya
        metodlarını mənimsəmişdir.`,
        img: allObje.doctor2
    },
    {
        id: 3,
        name: "Aysel Həsənova",
        text: `Dr. Aysel Həsənova Xəzər Universitetinin Psixologiya fakültəsini müvəffəqiyyətlə bitirmişdir. O, universitet illərində elmi 
        fəaliyyətlə aktiv şəkildə məşğul olmuş, ailə münasibətləri və emosional bağlılıq mövzularında tədqiqat işləri aparmışdır. Təhsilini başa
        vurduqdan sonra həm yerli, həm də beynəlxalq psixoloji mərkəzlərdə təcrübə keçərək peşəkarlığını daha da inkişaf etdirmişdir.

        Aysel xanımın 10 ildən artıq təcrübəsi var və əsas ixtisas sahəsi ailədaxili münasibətlər, evlilik problemləri, boşanma sonrası adaptasiya, 
        valideyn-uşaq münasibətləri və emosional bağlılıq çətinlikləridir. O, həm fərdi, həm də cütlüklərlə işləyərək onların sağlam ünsiyyət qurmasına, 
        qarşılıqlı anlaşma və etimad yaratmasına kömək edir.

        Bir çox beynəlxalq seminar və təlimlərdə iştirak edərək “Evlilikdə effektiv ünsiyyət texnikaları”, “Ailə sistemləri terapiyası” və “Gestalt 
        terapiya” metodlarını öyrənmişdir. Onun əsas prinsipi pasiyentlərinə yalnız problem həll etməyi deyil, həm də gələcəkdə münasibətlərini daha möhkəm qurmağı öyrətməkdir.`,
        img: allObje.doctor3
    },
    {
        id: 4,
        name: "Xanım Nəcəfzadə",
        text: `Dr. Xanım Nəcəfzadə Türkiyənin nüfuzlu İstanbul Universitetinin Psixologiya fakültəsini bitirmişdir. Təhsil illərində klinik 
        psixologiya üzrə dərin biliklər qazanmış, müxtəlif xəstəxana və psixoloji mərkəzlərdə təcrübə keçərək fərqli yaş qruplarından olan 
        pasiyentlərlə işləmək bacarığını inkişaf etdirmişdir.

        O, artıq 8 ildən çoxdur ki, psixoloji yardım sahəsində fəaliyyət göstərir. Əsas ixtisas sahələri anksiyete (həyəcan pozuntuları), 
        depressiya, panik atak, posttravmatik stress pozuntusu (PTSP) və fərdi inkişaf mövzularıdır. Xanım xanım həm fərdi, həm də qrup t
        erapiyalarında aktiv iştirak edərək pasiyentlərinin gündəlik həyat keyfiyyətini yüksəltməyə çalışır.

        O, bir çox beynəlxalq təlim və seminarlarda iştirak edərək Koqnitiv-Bihevioral Terapiya (KBT), Dialektik Davranış Terapiyası (DBT) və 
        Mindfulness əsaslı terapiya üsullarını mənimsəmişdir. Pasiyentlərinə yanaşmasında isə empatiya, hörmət və dəstək əsas prinsipləridir.`,
        img: allObje.doctor4
    },
    {
        id: 5,
        name: "Nəcəf Nəcəfzadə",
        text: `Dr. Nəcəf Nəcəfzadə İstanbul Universiteti, Cerrahpaşa Tıp Fakültesi Psixologiya və Neuropsixologiya proqramını bitirmişdir. Təhsil 
        üddətində sinir sistemi və beyin funksiyaları üzrə dərin biliklər qazanmış, klinik təcrübəsini Türkiyədə və Azərbaycanda müxtəlif psixoloji
         və nevroloji mərkəzlərdə tətbiq etmişdir.

        O, artıq 9 ildən artıq müddətdə neyropsixologiya, yaddaş və diqqət pozuntuları, beyin zədələri sonrası reabilitasiya, kognitiv 
        funksiyaların inkişafı və yaşlılarda demensiya sahələrində fəaliyyət göstərir. Dr. Nəcəfzadə həm fərdi, həm də qrup müalicələrində müasir
         metodları tətbiq edir və pasiyentlərin gündəlik funksionallığını artırmağa çalışır.

        O, beynəlxalq seminarlarda iştirak edərək kognitiv reabilitasiya, neyrofeedback və davranış terapiyası metodlarını mənimsəmişdir. Onun
         yanaşması empatiya və elmi biliklər üzərində qurulub, pasiyentlərinin emosional və kognitiv sağlamlığını bərpa etməyə yönəlib.

        Dr. Nəcəf Nəcəfzadə klinik praktikada elmi yanaşmanı birləşdirərək insanların həyat keyfiyyətini artırmaq və onların beyin potensialını 
        maksimum dərəcədə inkişaf etdirmələrinə dəstək olur.`,
        img: allObje.doctor5
    },
    {
        id: 6,
        name: "Əsmər Abdullayeva",
        text: `Dr. Əsmər Abdullayeva Azərbaycan Tibb Universitetinin Psixologiya fakültəsini bitirmişdir. Təhsil müddətində insan psixikasının 
        müxtəlif sahələrini dərindən öyrənmiş, həmçinin psixoloji yardım və fərdi yanaşma prinsipləri üzrə praktik bacarıqlar qazanmışdır.

        Əsmər xanımın 8 ildən artıq iş təcrübəsi var və əsas ixtisas sahələri anksiyete və stress pozuntuları, depressiya, ailədaxili 
        münasibətlərin tənzimlənməsi, fərdi terapiya və emosional dəstəkdir. O, həm uşaqlar, həm yeniyetmələr, həm də böyüklərlə fərdi və qrup 
        terapiyaları aparır.

        O, beynəlxalq seminar və təlimlərdə iştirak edərək Koqnitiv-Bihevioral Terapiya (KBT), Dialektik Davranış Terapiyası (DBT) və Mindfulness 
        metodlarını mənimsəmişdir. Dr. Əsmər Abdullayeva pasiyentlərinə dəstək göstərərkən empatiya və anlayışla yanaşır, onların daxili 
        potensialını kəşf etmələrinə və emosional balans qurmalarına yardım edir.`,
        img: allObje.doctor6
    }
]


export { Data_Doctor }