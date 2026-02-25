function nagyitKep(melyikKep) {
    let nagykep = document.getElementById("nagykep");
    nagykep.src=melyikKep.src;
}

function visszaKep() {
    let nagykep = document.getElementById("nagykep");
    nagykep.src = "ures.jpg";
}

function kivalaszt(melyikTermek) {
    let db = window.prompt("Hány darabot szeretne?");
    let kosar = document.getElementById("kosar");
    let kiir = document.createElement("p");
    kiir.textContent=`${db} db ${melyikTermek.textContent}`;
    kosar.appendChild(kiir);
}