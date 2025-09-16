import React, { useState } from 'react';
import "./toggle.css"

const info = [
    {
        id: 1,
        title: "Missiyamız nədən ibarətdir ?",
        content: `Missiyamız, insanların psixoloji rifahını gücləndirmək, fərdi və sosial inkişaflarına dəstək olmaq, və psixoloji bilikləri daha
         geniş kütləyə çatdırmaqdır. Biz istəyirik ki, hər bir insan ehtiyac duyduğu psixoloji dəstəyi kompleks və qorxuducu görmədən, asanlıqla 
         və güvən içində əldə edə bilsin. Cəmiyyətimizdə psixoloji mövzularda maariflənmə səviyyəsini artırmaq,insanların daxili tarazlığını tapmalarına yardımçı olmaq üçün buradayıq.`
    },
    {
        id: 2,
        title: "Bu platformanı yaratmaqda əsas məqsədimiz nədir?",
        content: `Əsas məqsədimiz, hər kəs üçün əlçatan və etibarlı psixoloji mənbə olmaqdır. Bir çox insan emosional sıxıntılarla baş-başa qalır,
         amma haradan başlayacağını və ya kimə müraciət edəcəyini bilmir. Biz bu boşluğu doldurmaq istəyirik. Saytımızda həm maarifləndirici 
         məlumatlar təqdim edirik, həm də peşəkar psixoloqlarla əlaqə yaratmaq imkanı yaradırıq. Məqsədimiz, hər ziyarətçinin burada özünü başa
          düşülmüş, dəyərli və güvəndə hiss etməsidir.`
    },
    {
        id: 3,
        title: "Komandamız kimlərdən ibarətdir?",
        content: `Komandamız müxtəlif sahələr üzrə ixtisaslaşmış peşəkar psixoloqlardan, psixoterapevtlərdən, müəlliflərdən və tədqiqatçılardan 
        ibarətdir. Hər bir üzvümüz insanlara dəstək olmaq, onları dinləmək və elmi yanaşma ilə doğru istiqamət vermək üçün buradadır.`
    },
    {
        id: 4,
        title: "Gələcək planlarımız nələrdir?",
        content: `Gələcəkdə daha geniş xidmətlər təqdim etmək, daha çox peşəkarı platformamıza cəlb etmək və regionlara yönəlmiş xüsusi proqramlar
         yaratmaq istəyirik. Məqsədimiz təkcə onlayn platforma olaraq qalmaq deyil, həm də cəmiyyətə real təsir göstərən psixoloji maarifləndirmə
          hərəkatının bir parçası olmaqdır.`
    }
]

function Toggle() {

    const [openId, setOpenId] = useState(null);

    const tog = (id) => {
        if (openId === id) {
            setOpenId(null)
        } else {
            setOpenId(id)
        }
    }



    return (
        <div style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: "5px", height: "250px",
            overflowY: "scroll"
        }} className="accordion">
            {info.map((item) => (
                <div key={item.id} className="accordion-item" id='item' style={{
                    border: "1px solid #ccc", marginBottom: "5px", borderRadius: "5px",
                    width: "80%"
                }}>
                    <div
                        onClick={() => tog(item.id)}
                        style={{ padding: "15px", cursor: "pointer", fontWeight: "bold", color: "#A57558" }}
                    >
                        {item.title}
                    </div>
                    {openId === item.id && (
                        <div style={{ padding: "10px", background: "#f9f9f9" }}>
                            {item.content}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export { Toggle }
