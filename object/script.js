// =====================================
// 1. OBJEKTI LOOMINE JA OMADUSED
// =====================================

let auto = {
    mark: "Toyota",
    mudel: "Corolla",
    aasta: 2022,
    varv: "punane",
    lisavarustus: [
        "kliimaseade",
        "elektriaknad",
        "navigatsioonisüsteem"
    ]
};

console.log("=== 1. OBJEKTI LOOMINE ===");
console.log(auto);
console.log(auto.mark);
console.log(auto.mudel);
console.log(auto.aasta);
console.log(auto.varv);

document.getElementById("autoTulemus").textContent =
    `Mark: ${auto.mark}
Mudel: ${auto.mudel}
Aasta: ${auto.aasta}
Värv: ${auto.varv}
Lisavarustus: ${auto.lisavarustus.join(", ")}`;


// =====================================
// 2. OBJEKTI MEETODID JA THIS
// =====================================

let auto2 = {
    mark: "Toyota",
    mudel: "Corolla L",
    aasta: 2022,
    varv: "punane",

    omadused: [
        "kliimaseade",
        "elektriaknad",
        "navigatsioonisüsteem"
    ],

    taisnimi() {
        return this.mark + " " + this.mudel;
    },

    kuvaOmadused() {
        this.omadused.forEach(omadus => {
            console.log(omadus);
        });
    }
};

console.log("=== 2. MEETODID JA THIS ===");
console.log(auto2.taisnimi());
auto2.kuvaOmadused();

document.getElementById("meetodiTulemus").textContent =
    `Auto täisnimi: ${auto2.taisnimi()}
Omadused: ${auto2.omadused.join(", ")}
Aasta: ${auto2.aasta}
Värv: ${auto2.varv}`;


// =====================================
// 3. OBJEKTIDE MASSIIV
// =====================================

let autod = [
    {
        mark: "Toyota",
        mudel: "Corolla",
        aasta: 2007
    },
    {
        mark: "Honda",
        mudel: "Civic",
        aasta: 2012
    },
    {
        mark: "Tesla",
        mudel: "Model 3",
        aasta: 2019
    },
    {
        mark: "Anton Zymak",
        mudel: "TTHK",
        aasta: 2000
    }
];

console.log("=== 3. OBJEKTIDE MASSIIV ===");
console.log(autod);

let autodeTekst = "";

autod.forEach(auto => {
    let tekst =
        `Mark: ${auto.mark}, Mudel: ${auto.mudel}, Aasta: ${auto.aasta}`;

    console.log(tekst);
    autodeTekst += tekst + "\n";
});

document.getElementById("massiiviTulemus").textContent =
    autodeTekst;


// =====================================
// 4. PUSH JA UNSHIFT
// =====================================

console.log("=== 4. PUSH JA UNSHIFT ===");

autod.push({
    mark: "BMW",
    mudel: "320i",
    aasta: 2015
});

autod.unshift({
    mark: "Ford",
    mudel: "Focus",
    aasta: 2020
});

console.log(autod);

let lisamiseTekst = "";

autod.forEach(auto => {
    lisamiseTekst +=
        `${auto.mark} ${auto.mudel} - ${auto.aasta}\n`;
});

document.getElementById("lisamiseTulemus").textContent =
    lisamiseTekst + "\nAutode arv: " + autod.length;


// =====================================
// 5. FIND
// =====================================

console.log("=== 5. FIND ===");

let otsing = autod.find(auto => auto.aasta > 2018);

let otsingTesla = autod.find(
    auto => auto.aasta > 2018 && auto.mark === "Tesla"
);

console.log(otsing);
console.log(otsingTesla);

document.getElementById("findTulemus").textContent =
    "Esimene auto, mille aasta on suurem kui 2018:\n" +
    JSON.stringify(otsing, null, 2) +
    "\n\nTesla, mille aasta on suurem kui 2018:\n" +
    JSON.stringify(otsingTesla, null, 2);


// =====================================
// 6. FILTER
// =====================================

console.log("=== 6. FILTER ===");

let arvud = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let filtreeritud = arvud.filter(
    arv => arv % 2 === 0
);

console.log(filtreeritud);

document.getElementById("filterTulemus").textContent =
    `Algne massiiv: ${arvud.join(", ")}
Paarisarvud: ${filtreeritud.join(", ")}`;


// =====================================
// 7. SORT
// =====================================

console.log("=== 7. SORT ===");

let autodSort = [
    {
        mark: "Toyota",
        mudel: "Corolla",
        aasta: 2007
    },
    {
        mark: "Honda",
        mudel: "Civic",
        aasta: 2012
    },
    {
        mark: "Tesla",
        mudel: "Model 3",
        aasta: 2019
    }
];

autodSort.sort((a, b) => a.aasta - b.aasta);

console.log(autodSort);

document.getElementById("sortTulemus").textContent =
    autodSort.map(auto =>
        `${auto.mark} ${auto.mudel} - ${auto.aasta}`
    ).join("\n");


// =====================================
// 8. RAAMATU OBJEKT
// =====================================

const raamat = {
    pealkiri: "Tõde ja õigus",
    autor: "A. H. Tammsaare",
    aasta: 1926,

    kuvaKirjeldus() {
        return `${this.pealkiri} - ${this.autor}, ${this.aasta}.`;
    },

    muudaAastat(uusAasta) {
        this.aasta = uusAasta;

        console.log("Raamatu uus ilmumisaasta:", this.aasta);
    }
};

console.log("=== RAAMATU OBJEKT ===");
console.log(raamat);
console.log(raamat.kuvaKirjeldus());

raamat.muudaAastat(1927);

document.getElementById("raamatuTulemus").textContent =
    raamat.kuvaKirjeldus();


// =====================================
// 9. RAAMATUKOGU OBJEKT
// =====================================

const raamatukogu = {

    raamatud: [
        {
            pealkiri: "Tõde ja õigus",
            autor: "A. H. Tammsaare",
            aasta: 1926
        },
        {
            pealkiri: "Kevade",
            autor: "Oskar Luts",
            aasta: 1912
        },
        {
            pealkiri: "Harry Potter",
            autor: "J. K. Rowling",
            aasta: 1997
        },
        {
            pealkiri: "The Hobbit",
            autor: "J. R. R. Tolkien",
            aasta: 1937
        },
        {
            pealkiri: "Atomic Habits",
            autor: "James Clear",
            aasta: 2018
        }
    ],

    kuvaRaamatud() {
        this.raamatud.forEach(raamat => {
            console.log(
                `${raamat.pealkiri} - ${raamat.autor}, ${raamat.aasta}`
            );
        });
    },

    lisaRaamat(uusRaamat) {
        this.raamatud.push(uusRaamat);
    },

    koguArv() {
        return this.raamatud.length;
    },

    parast2000() {
        const tulemused = this.raamatud.filter(
            raamat => raamat.aasta >= 2000
        );

        return tulemused.length;
    },
    enne2000() {
        const tulemused = this.raamatud.filter(
            raamat => raamat.aasta <= 2000
        );

        return tulemused.length;
    },

    vahel19101940() {
        const tulemused = this.raamatud.filter(
            raamat => raamat.aasta >= 1910 && raamat.aasta <= 1940
        );

        return tulemused.length;
    },

    leiaUusim() {
        return this.raamatud.reduce((uusim, raamat) => {
            return raamat.aasta > uusim.aasta ? raamat : uusim;
        });
    }
};


// =====================================
// 10. RAAMATUKOGU TULEMUSED
// =====================================

console.log("=== RAAMATUKOGU OBJEKT ===");
console.log(raamatukogu);

console.log("=== KÕIK RAAMATUD ===");
raamatukogu.kuvaRaamatud();

raamatukogu.lisaRaamat({
    pealkiri: "Clean Code",
    autor: "Robert C. Martin",
    aasta: 2008
});


// =====================================
// 11. RAAMATUTE KUVAMINE HTML-IS
// =====================================

const nimekiri = document.getElementById("raamatuteNimekiri");

raamatukogu.raamatud.forEach((raamat, index) => {

    const div = document.createElement("div");
    div.className = "book";

    const pealkiri = document.createElement("h3");
    pealkiri.textContent =
        `${index + 1}. ${raamat.pealkiri}`;

    const autor = document.createElement("p");
    autor.textContent = "Autor: " + raamat.autor;

    const aasta = document.createElement("p");
    aasta.textContent = "Aasta: " + raamat.aasta;

    div.appendChild(pealkiri);
    div.appendChild(autor);
    div.appendChild(aasta);

    nimekiri.appendChild(div);
});


// =====================================
// 12. RAAMATUKOGU STATISTIKA
// =====================================

document.getElementById("statistikaTulemus").textContent =
    `Raamatute koguarv: ${raamatukogu.koguArv()}
Pärast 2000. aastat ilmunud raamatuid: ${raamatukogu.parast2000()}`;

console.log("Raamatute koguarv:", raamatukogu.koguArv());

console.log(
    "Pärast 2000. aastat ilmunud raamatuid:",
    raamatukogu.parast2000()
);


// =====================================
// 13. KÕIGE UUEM RAAMAT
// =====================================

const uusim = raamatukogu.leiaUusim();

document.getElementById("uusimRaamat").textContent =
    `Pealkiri: ${uusim.pealkiri}
Autor: ${uusim.autor}
Aasta: ${uusim.aasta}`;

console.log("Kõige uuem raamat:", uusim);


// =====================================
// 14. SISSEEHITATUD OBJEKTID
// =====================================

console.log("=== SISSEEHITATUD OBJEKTID ===");

console.log("Math:", Math.round(4.7));
console.log("Date:", new Date().getFullYear());
console.log("Array:", Array.isArray(autod));
console.log("String:", "JavaScript".toUpperCase());
console.log("Object:", Object.keys(raamat));


// =====================================
// TÖÖ LÕPP
// =====================================

console.log("=== Raamat ===");

document.getElementById("statistikaTulemus2").textContent =
    `Raamatute koguarv: ${raamatukogu.koguArv()}
Enne 2000. aastat ilmunud raamatuid: ${raamatukogu.enne2000()}`;

console.log("Raamatute koguarv:", raamatukogu.koguArv());

console.log(
    "Enne 2000. aastat ilmunud raamatuid:",
    raamatukogu.enne2000()
);

console.log("=== Мфруд ===");

document.getElementById("statistikaTulemus3").textContent =
    `Raamatute koguarv: ${raamatukogu.koguArv()}
Vahel 1910-1940. aastat ilmunud raamatuid: ${raamatukogu.vahel19101940()}`;

console.log("Raamatute koguarv:", raamatukogu.koguArv());

console.log(
    "Enne 2000. aastat ilmunud raamatuid:",
    raamatukogu.enne2000()
);
