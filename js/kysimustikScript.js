
// Nime lugemine tekstikastist
function nimiLugemineKastist() {
    let vastus1 = document.getElementById("vastus1");
    let nimi = document.getElementById("nimi");

    vastus1.textContent = "Sisestatud nimi on: " + nimi.value;
    vastus1.style.backgroundColor = "lightgreen";

    return nimi.value;
}


// Perenime lugemine tekstikastist
function perenimiLugemineKastist() {
    let vastus6 = document.getElementById("vastus6");
    let perenimi = document.getElementById("perenimi");

    vastus6.textContent = "Sisestatud perenimi on: " + perenimi.value;
    vastus6.style.backgroundColor = "lightgreen";

    return perenimi.value;
}


// Radio valikud
function radioValik() {
    let vastus2 = document.getElementById("vastus2");
    let valitud = document.querySelector('input[name="saal"]:checked');

    let valik = "";

    if (valitud) {
        valik = valitud.value;
    } else {
        valik = "Palun tee oma valik!";
    }

    vastus2.textContent = "Valitud jõusaal: " + valik;
    vastus2.style.backgroundColor = "lightgreen";

    return valitud ? valitud.value : "Ei ole valitud";
}


// Checkbox valikud
function checkboxValik() {
    let vastus3 = document.getElementById("vastus3");

    let valitud = document.querySelectorAll(
        'input[name="lemmikud"]:checked'
    );

    let valikud = [];

    for (let i = 0; i < valitud.length; i++) {
        valikud.push(valitud[i].value);
    }

    let valik2 = "";

    if (valikud.length > 0) {
        valik2 = valikud.join(", ");
    } else {
        valik2 = "Tee oma valik!";
    }

    vastus3.textContent = "Sinu lemmikud on: " + valik2;
    vastus3.style.backgroundColor = "lightgreen";

    return valikud.length > 0 ? valik2 : "Ei ole valitud";
}


// Range valik
function rangeValik() {
    let vastus4 = document.getElementById("vastus4");
    let ajakava = document.getElementById("ajakava");

    vastus4.textContent =
        "Treeninguid nädalas: " + ajakava.value;

    vastus4.style.backgroundColor = "lightgreen";

    return ajakava.value;
}


// Select valik
function selectValik() {
    let vastus5 = document.getElementById("vastus5");
    let stiil = document.getElementById("stiil");

    let valik = "";

    if (stiil.selectedIndex !== 0) {
        valik = stiil.options[stiil.selectedIndex].text;
        vastus5.textContent = "Sa valisid: " + valik;
    } else {
        vastus5.textContent = "Palun tee oma valik!";
        valik = "Ei ole valitud";
    }

    vastus5.style.backgroundColor = "lightgreen";

    return valik;
}


// Kõikide andmete näitamine
function naitaKoike() {
    let vastusKoik = document.getElementById("vastusKoik");

    let nimi = nimiLugemineKastist();
    let perenimi = perenimiLugemineKastist();
    let saal = radioValik();
    let lemmikud = checkboxValik();
    let treeningud = rangeValik();
    let sport = selectValik();

    let email = document.getElementById("email").value;
    let kuupaev = document.getElementById("kuupaev").value;
    let varv = document.getElementById("varv").value;
    let vanus = document.getElementById("vanus").value;

    let fail = document.getElementById("fail");
    let failiNimi = "Faili pole valitud";

    if (fail.files.length > 0) {
        failiNimi = fail.files[0].name;
    }

    // Koondame kõik vastused ühte kohta
    let kokkuvote = [
        "SINU ANDMED:",
        "Nimi: " + (nimi || "Pole sisestatud"),
        "Perenimi: " + (perenimi || "Pole sisestatud"),
        "Lemmik sport: " + sport,
        "Jõusaal: " + saal,
        "Lemmik ansamblid: " + lemmikud,
        "Treeninguid nädalas: " + treeningud,
        "E-post: " + (email || "Pole sisestatud"),
        "Sünnikuupäev: " + (kuupaev || "Pole valitud"),
        "Lemmikvärv: " + varv,
        "Vanus: " + (vanus || "Pole sisestatud"),
        "Fail: " + failiNimi
    ];

    vastusKoik.textContent = kokkuvote.join("\n");
    vastusKoik.style.whiteSpace = "pre-line";
    vastusKoik.style.backgroundColor = "lightyellow";
}


// Andmete puhastamine
function puhasta() {
    document.getElementById("vastus1").textContent = "";
    document.getElementById("vastus2").textContent = "";
    document.getElementById("vastus3").textContent = "";
    document.getElementById("vastus4").textContent = "";
    document.getElementById("vastus5").textContent = "";
    document.getElementById("vastus6").textContent = "";
    document.getElementById("vastusKoik").textContent = "";
}
