
function nimiLugemineKastist(){
    let vastus1=document.getElementById("vastus1");
    let nimi=document.getElementById("nimi");

    vastus1.innerHTML="Sisestatud nimi on: "+nimi.value;
    vastus1.style.backgroundColor="lightgreen";

    return nimi.value;
}

function perenimiLugemineKastist(){
    let vastus6=document.getElementById("vastus6");
    let perenimi=document.getElementById("perenimi");

    vastus6.innerHTML="Sisestatud perenimi on: "+perenimi.value;
    vastus6.style.backgroundColor="lightgreen";

    return perenimi.value;
}


//radio valikud
function radioValik(){
    let vastus2=document.getElementById("vastus2");
    let gym=document.getElementById("gym");
    let myfitness=document.getElementById("myfitness");
    let lemongym=document.getElementById("lemongym");
    let BallGym=document.getElementById("BallGym");

    let valik="";

    if(gym.checked){
        valik=gym.value;
    } else if(myfitness.checked){
        valik=myfitness.value;
    } else if(lemongym.checked){
        valik=lemongym.value;
    } else if(BallGym.checked){
        valik=BallGym.value;
    } else{
        valik="palun tee oma valik";
    }

    //vastus
    vastus2.innerHTML="Valik: " + valik;

    return valik;
}


//checkbox valik
function checkboxValik(){
    let vastus3=document.getElementById("vastus3");
    let system=document.getElementById("brosplit");
    let metall=document.getElementById("arnoldsplit");
    let rolling=document.getElementById("fullbody");

    let valik2="";

    if(system.checked){
        valik2+=system.value + ', <br>';
    }

    if(metall.checked){
        valik2+=metall.value + ', <br>';
    }

    if(rolling.checked){
        valik2+=rolling.value + ', <br>';
    }

    if(valik2==""){
        valik2="Tee oma valik!";
    }

    vastus3.innerHTML="Sinu lemmikud on : " + valik2;
    vastus3.style.backgroundColor="lightgreen";

    return valik2;
}


//range
function rangeValik(){
    let vastus4=document.getElementById("vastus4");
    let tund=document.getElementById("ajakava");

    vastus4.innerHTML="Sa treenid: " + tund.value + " korda nädalas";

    return tund.value;
}


//select valik
function selectValik(){
    let vastus5=document.getElementById("vastus5");
    let stiil=document.getElementById("stiil");

    //0--1.rida loetelus
    if(stiil.selectedIndex!==0){
        vastus5.innerHTML="Sa valisid "+stiil.options[stiil.selectedIndex].text;
    } else{
        vastus5.innerHTML="palun tee oma valik";
    }

    return stiil.options[stiil.selectedIndex].text;
}


//kasutab teisi funktsioone
function naitaKoike(){
    let vastusKoik=document.getElementById("vastusKoik");

    let nimi=nimiLugemineKastist();
    let perenimi=perenimiLugemineKastist();
    let valik=radioValik();
    let valik2=checkboxValik();
    let tund=rangeValik();
    let stiil=selectValik();

    vastusKoik.innerHTML="Sinu nimi on: " +nimi+'<br>'+
        'Sinu perenimi on: '+perenimi+'<br>'+
        'Sinu lemmikud on : ' + valik2 + '<br>'+
        'Sa kasutad '+valik +'<br>' +
        'Sa treenid '+tund+' korda nädalas<br>'+
        'Sa valisid '+stiil;
}


function puhasta(){
    document.getElementById("vastus1").innerHTML="";
    document.getElementById("vastus2").innerHTML="";
    document.getElementById("vastus3").innerHTML="";
    document.getElementById("vastus4").innerHTML="";
    document.getElementById("vastus5").innerHTML="";
    document.getElementById("vastus6").innerHTML="";
    document.getElementById("vastusKoik").innerHTML="";
}
