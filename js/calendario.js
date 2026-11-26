
/* ============================================================
   🎄 CALENDARIO DELL'AVVENTO 2026
   Consulta Giovanile della Riserva Alto Molise
============================================================ */


/* ============================================================
   1. CONFIGURAZIONE
============================================================ */

const ANNO_CALENDARIO = 2026;

const FUSO_ORARIO = "Europe/Rome";


// ⚠️ Impostare false prima della pubblicazione.
const MODALITA_TEST = false;


// Giorno e ora simulati durante lo sviluppo.
const GIORNO_TEST = 3;

const ORA_TEST = 12;


// Aggiungere i giorni quando i relativi contenuti sono pronti.
// Esempio: [1, 2, 3]
const GIORNI_PRONTI = [];


// Aggiungere i giorni per cui è disponibile un'immagine PNG.
// Esempio: [1, 2, 3]
const IMMAGINI_PRONTE = [];


// Chiavi della memoria locale.
const CHIAVE_NOME = "nomeUtente2026";

const CHIAVE_ESPLORATI = "giorniEsplorati2026";


// Simboli utilizzati quando manca un'immagine.
const SIMBOLI_NATALIZI = [
    "🎄",
    "⭐",
    "🎁",
    "❄️",
    "🔔",
    "🦌",
    "🕯️",
    "⛄",
    "🎅",
    "🍪",
    "🧣",
    "🌟"
];


// Riferimenti temporali per la modalità test.
const AVVIO_REALE = Date.now();

const AVVIO_TEST = Date.parse(
    `${ANNO_CALENDARIO}-12-${String(GIORNO_TEST).padStart(2, "0")}T${String(ORA_TEST).padStart(2, "0")}:00:00+01:00`
);


let countdownInterval = null;

let ultimoStatoCalendario = null;


/* ============================================================
   2. MESSAGGI GIORNALIERI
============================================================ */

const MESSAGGI_GIORNALIERI = [

    // 1 dicembre
    "Ci siamo! Inizia oggi il nostro viaggio tra i sette borghi della Riserva. Quale sarà il primo tesoro da scoprire?",

    // 2 dicembre
    "Ogni borgo custodisce una storia. Apri la casella di oggi e lasciati sorprendere!",

    // 3 dicembre
    "Una nuova sorpresa ti aspetta! Quale segreto custodisce oggi il nostro territorio?",

    // 4 dicembre
    "La magia del Natale si nasconde anche nelle piccole cose. Scopriamole insieme!",

    // 5 dicembre
    "Quanto conosci davvero l’Alto Molise? È arrivato il momento di metterti alla prova!",

    // 6 dicembre
    "Un altro giorno, un altro piccolo tesoro. Continua il tuo viaggio con noi!",

    // 7 dicembre
    "È già trascorsa una settimana di Avvento! Quante nuove cose hai scoperto?",

    // 8 dicembre
    "Oggi la magia del Natale incontra la bellezza delle nostre tradizioni. Lasciati sorprendere!",

    // 9 dicembre
    "Tra boschi, borghi e antiche storie, c’è sempre qualcosa di nuovo da conoscere.",

    // 10 dicembre
    "La curiosità è il regalo più bello. Quale sorpresa si nasconde dietro la casella di oggi?",

    // 11 dicembre
    "Il nostro territorio è un libro ricco di storie. Apriamo insieme una nuova pagina!",

    // 12 dicembre
    "Siamo a metà del nostro viaggio! Quante meraviglie dell’Alto Molise hai già scoperto?",

    // 13 dicembre
    "Anche nelle giornate più fredde, le storie del nostro territorio sanno scaldare il cuore.",

    // 14 dicembre
    "Ogni scoperta ci avvicina un po’ di più alle nostre radici. Continua a esplorare!",

    // 15 dicembre
    "La natura, la cultura e le tradizioni ci uniscono. Scopri cosa abbiamo preparato per te!",

    // 16 dicembre
    "Il Natale si avvicina, ma il nostro viaggio è ancora ricco di sorprese!",

    // 17 dicembre
    "Dietro ogni casella si nasconde un pezzetto del patrimonio che ci unisce.",

    // 18 dicembre
    "I nostri borghi hanno tanto da raccontare. Hai voglia di ascoltare una nuova storia?",

    // 19 dicembre
    "La magia più grande è riscoprire ciò che abbiamo vicino. Apri la sorpresa di oggi!",

    // 20 dicembre
    "Mancano pochi giorni a Natale! Continua a collezionare ricordi e nuove scoperte.",

    // 21 dicembre
    "L’inverno avvolge il nostro territorio. Una nuova sorpresa ti aspetta!",

    // 22 dicembre
    "Il nostro viaggio sta per concludersi, ma la voglia di conoscere non finisce mai.",

    // 23 dicembre
    "Ci siamo quasi! Apri la penultima casella e porta con te un altro pezzetto di Alto Molise.",

    // 24 dicembre
    "Siamo arrivati all’ultima sorpresa! Celebriamo insieme la magia del Natale e la bellezza del territorio che ci unisce."

];


/* ============================================================
   3. MEMORIA LOCALE
============================================================ */

function leggiMemoria(chiave) {

    try {
        return localStorage.getItem(chiave);
    } catch (errore) {
        console.warn("Memoria locale non disponibile.");
        return null;
    }

}


function salvaMemoria(chiave, valore) {

    try {
        localStorage.setItem(chiave, valore);
        return true;
    } catch (errore) {
        console.warn("Impossibile salvare nella memoria locale.");
        return false;
    }

}


function getNomeUtente() {

    return (leggiMemoria(CHIAVE_NOME) || "")
        .trim()
        .slice(0, 40);

}


/* ============================================================
   4. DATA E FUSO ORARIO ITALIANO
============================================================ */

function getOraCorrente() {

    if (MODALITA_TEST) {

        const tempoTrascorso = Date.now() - AVVIO_REALE;

        return new Date(AVVIO_TEST + tempoTrascorso);

    }

    return new Date();

}


function getDataItaliana() {

    const parti = new Intl.DateTimeFormat("it-IT", {

        timeZone: FUSO_ORARIO,

        year: "numeric",

        month: "numeric",

        day: "numeric"

    }).formatToParts(getOraCorrente());


    return {

        anno: Number(
            parti.find(p => p.type === "year").value
        ),

        mese: Number(
            parti.find(p => p.type === "month").value
        ),

        giorno: Number(
            parti.find(p => p.type === "day").value
        )

    };

}


/*
   A dicembre l'Italia utilizza UTC+1.
   Le caselle si aprono alle 00:00 italiane.
*/

function getDataApertura(giorno) {

    const giornoFormattato = String(giorno).padStart(2, "0");

    return new Date(
        `${ANNO_CALENDARIO}-12-${giornoFormattato}T00:00:00+01:00`
    );

}


function getGiornoDisponibile() {

    const data = getDataItaliana();

    if (data.anno < ANNO_CALENDARIO) {
        return 0;
    }

    if (data.anno > ANNO_CALENDARIO) {
        return 24;
    }

    if (data.mese < 12) {
        return 0;
    }

    return Math.min(data.giorno, 24);

}


function getGiornoOggi() {

    const data = getDataItaliana();

    if (
        data.anno === ANNO_CALENDARIO &&
        data.mese === 12 &&
        data.giorno <= 24
    ) {

        return data.giorno;

    }

    return 0;

}


/* ============================================================
   5. SALUTO PERSONALIZZATO
============================================================ */

function mostraSaluto() {

    const nome = getNomeUtente();

    const saluto = document.getElementById("saluto");

    const messaggio = document.getElementById(
        "messaggio-giornaliero"
    );

    const giorno = getGiornoDisponibile();

    const oggi = getGiornoOggi();


    if (nome) {

        saluto.textContent = `Ho Ho Ho, ${nome}! 🎅`;

    } else {

        saluto.textContent = "Ho Ho Ho! Benvenuti! 🎅";

    }


    if (giorno === 0) {

        messaggio.textContent =
            "La magia sta per iniziare! Preparati a un viaggio di 24 giorni tra i sette borghi della nostra Riserva.";

    } else if (oggi === 0 && giorno === 24) {

        messaggio.textContent =
            "Il Natale ci ha regalato 24 piccole meraviglie. Puoi continuare a esplorare tutte le sorprese del nostro territorio!";

    } else {

        messaggio.textContent =
            MESSAGGI_GIORNALIERI[giorno - 1];

    }

}


/* ============================================================
   6. CASELLE ESPLORATE
============================================================ */

function getGiorniEsplorati() {

    try {

        const dati = JSON.parse(
            leggiMemoria(CHIAVE_ESPLORATI) || "[]"
        );

        if (!Array.isArray(dati)) {
            return [];
        }

        return [...new Set(

            dati.filter(giorno =>
                Number.isInteger(giorno) &&
                giorno >= 1 &&
                giorno <= getGiornoDisponibile() &&
                GIORNI_PRONTI.includes(giorno)
            )

        )];

    } catch (errore) {

        return [];

    }

}


function registraGiornoEsplorato(giorno) {

    if (
        giorno > getGiornoDisponibile() ||
        !GIORNI_PRONTI.includes(giorno)
    ) {
        return;
    }

    const esplorati = getGiorniEsplorati();

    if (!esplorati.includes(giorno)) {

        esplorati.push(giorno);

        salvaMemoria(
            CHIAVE_ESPLORATI,
            JSON.stringify(esplorati)
        );

    }

    aggiornaProgresso();

}


/* ============================================================
   7. BARRA DI AVANZAMENTO
============================================================ */

function aggiornaProgresso() {

    const totale = getGiorniEsplorati().length;

    const barra = document.getElementById("progress-bar");

    const contatore = document.getElementById("progress-count");

    const testo = document.getElementById("progress-text");


    barra.value = totale;

    contatore.textContent = `${totale}/24`;


    if (totale === 0) {

        testo.textContent =
            "La tua avventura sta per iniziare!";

    } else if (totale === 1) {

        testo.textContent =
            "Hai esplorato la tua prima sorpresa! 🎉";

    } else if (totale === 24) {

        testo.textContent =
            "Complimenti! Hai esplorato tutte le 24 sorprese! 🏆";

    } else {

        testo.textContent =
            `Hai esplorato ${totale} sorprese su 24. Continua il tuo viaggio!`;

    }

}


/* ============================================================
   8. MESSAGGIO DELLA DATA
============================================================ */

function mostraMessaggioData() {

    const elemento = document.getElementById("messaggio-data");

    const giorno = getGiornoDisponibile();

    const oggi = getGiornoOggi();

    let messaggio;


    if (giorno === 0) {

        messaggio =
            "⏳ Il nostro viaggio inizierà il 1° dicembre 2026!";

    } else if (oggi === 0) {

        messaggio =
            "🎄 L’Avvento è terminato. Continua a esplorare il calendario!";

    } else {

        messaggio =
            `✨ Oggi è il ${oggi} dicembre. Scopri la sorpresa del giorno!`;

    }


    if (MODALITA_TEST) {

        messaggio += " · Modalità test";

    }


    elemento.textContent = messaggio;

}


/* ============================================================
   9. GENERAZIONE DELLE 24 CASELLE
============================================================ */

function generaCalendario() {

    const griglia = document.getElementById("calendar-grid");

    const giornoDisponibile = getGiornoDisponibile();

    const giornoOggi = getGiornoOggi();

    const esplorati = getGiorniEsplorati();


    griglia.replaceChildren();


    for (let giorno = 1; giorno <= 24; giorno++) {

        const disponibile = giorno <= giornoDisponibile;

        const pronta = GIORNI_PRONTI.includes(giorno);

        const oggi = giorno === giornoOggi;

        const esplorata = esplorati.includes(giorno);


        // Link per contenuti pronti, pulsante negli altri casi.
        const casella = document.createElement(
            disponibile && pronta ? "a" : "button"
        );

        casella.classList.add("casella");


        if (casella.tagName === "BUTTON") {

            casella.type = "button";

        }


        // Decorazione alternativa.
        const decorazione = document.createElement("span");

        decorazione.className = "casella-decorazione";

        decorazione.textContent =
            SIMBOLI_NATALIZI[
                (giorno - 1) % SIMBOLI_NATALIZI.length
            ];

        decorazione.setAttribute("aria-hidden", "true");


        // Numero del giorno.
        const numero = document.createElement("span");

        numero.className = "numero";

        numero.textContent = giorno;


        // Indicatore dello stato.
        const stato = document.createElement("span");

        stato.className = "casella-stato";

        stato.setAttribute("aria-hidden", "true");


        /* ----------------------------------------------------
           CASELLA DISPONIBILE
        ---------------------------------------------------- */

        if (disponibile) {

            casella.classList.add("disponibile");

            stato.textContent = "🎁";


            if (pronta) {

                casella.href = `giorni/${giorno}.html`;

                casella.addEventListener("click", () => {

                    registraGiornoEsplorato(giorno);

                });

                casella.setAttribute(
                    "aria-label",
                    `${giorno} dicembre – Disponibile`
                );

            } else {

                casella.addEventListener("click", () => {

                    document
                        .getElementById("preparation-popup")
                        .showModal();

                });

                casella.setAttribute(
                    "aria-label",
                    `${giorno} dicembre – In preparazione`
                );

            }

        }


        /* ----------------------------------------------------
           CASELLA FUTURA
        ---------------------------------------------------- */

        else {

            casella.classList.add("bloccata");

            stato.textContent = "🔒";

            casella.setAttribute(
                "aria-label",
                `${giorno} dicembre – Non ancora disponibile. Mostra countdown`
            );

            casella.addEventListener("click", () => {

                mostraCountdown(giorno);

            });

        }


        /* ----------------------------------------------------
           CASELLA DEL GIORNO
        ---------------------------------------------------- */

        if (oggi) {

            casella.classList.add("oggi");

            casella.setAttribute("aria-current", "date");

            stato.textContent = "✨";

        }


        /* ----------------------------------------------------
           CASELLA GIÀ ESPLORATA
        ---------------------------------------------------- */

        if (esplorata) {

            casella.classList.add("esplorata");

            stato.textContent = "✓";

            casella.setAttribute(
                "aria-label",
                `${giorno} dicembre – Già esplorata`
            );

        }


        casella.append(decorazione, numero, stato);


        /* ----------------------------------------------------
           IMMAGINE PERSONALIZZATA
        ---------------------------------------------------- */

        if (IMMAGINI_PRONTE.includes(giorno)) {

            const immagine = document.createElement("img");

            immagine.className = "casella-immagine";

            immagine.alt = "";

            immagine.loading = "lazy";


            immagine.addEventListener("load", () => {

                casella.classList.add("con-immagine");

            });


            // Se manca il file, rimane la grafica alternativa.
            immagine.addEventListener("error", () => {

                immagine.remove();

                casella.classList.remove("con-immagine");

            });


            immagine.src = `immagini/giorni/${giorno}.png`;

            casella.appendChild(immagine);

        }


        griglia.appendChild(casella);

    }

}


/* ============================================================
   10. APERTURA POPUP COUNTDOWN
============================================================ */

function mostraCountdown(giorno) {

    clearInterval(countdownInterval);


    const popup = document.getElementById("countdown-popup");

    const dataApertura = getDataApertura(giorno);


    document.getElementById("countdown-title").textContent =
        "Non sbirciare!";

    document.getElementById("countdown-message").textContent =
        "Un nuovo tesoro dell’Alto Molise ti aspetta dietro questa casella...";

    document.getElementById("countdown-date").textContent =
        `Casella del ${giorno} dicembre`;

    document.getElementById("countdown-note").textContent =
        "La magia richiede un pizzico di pazienza! ✨";

    document.getElementById("countdown-grid").hidden = false;


    if (!popup.open) {

        popup.showModal();

    }


    if (aggiornaCountdown(dataApertura)) {

        countdownInterval = setInterval(() => {

            aggiornaCountdown(dataApertura);

        }, 1000);

    }

}


/* ============================================================
   11. AGGIORNAMENTO COUNTDOWN
============================================================ */

function aggiornaCountdown(dataApertura) {

    const differenza = dataApertura - getOraCorrente();


    if (differenza <= 0) {

        clearInterval(countdownInterval);

        document.getElementById("countdown-title").textContent =
            "È arrivato il momento! 🎉";

        document.getElementById("countdown-message").textContent =
            "È giunto il giorno di questa sorpresa!";

        document.getElementById("countdown-note").textContent =
            "Torna al calendario per scoprire la casella.";

        document.getElementById("countdown-grid").hidden = true;

        aggiornaCalendario(true);

        return false;

    }


    const totaleSecondi = Math.ceil(differenza / 1000);

    const giorni = Math.floor(totaleSecondi / 86400);

    const ore = Math.floor((totaleSecondi % 86400) / 3600);

    const minuti = Math.floor((totaleSecondi % 3600) / 60);

    const secondi = totaleSecondi % 60;


    document.getElementById("countdown-days").textContent =
        String(giorni).padStart(2, "0");

    document.getElementById("countdown-hours").textContent =
        String(ore).padStart(2, "0");

    document.getElementById("countdown-minutes").textContent =
        String(minuti).padStart(2, "0");

    document.getElementById("countdown-seconds").textContent =
        String(secondi).padStart(2, "0");


    return true;

}


/* ============================================================
   12. CAMBIA NOME
============================================================ */

function apriPopupNome() {

    const popup = document.getElementById("name-popup");

    const input = document.getElementById("input-nome");

    input.value = getNomeUtente();

    input.setCustomValidity("");

    popup.showModal();

    input.focus();

}


function salvaNome(evento) {

    evento.preventDefault();


    const input = document.getElementById("input-nome");

    const nome = input.value.trim().slice(0, 40);


    if (!nome) {

        input.setCustomValidity("Inserisci un nome o pseudonimo.");

        input.reportValidity();

        return;

    }


    input.setCustomValidity("");


    if (!salvaMemoria(CHIAVE_NOME, nome)) {

        input.setCustomValidity(
            "La memoria locale non è disponibile."
        );

        input.reportValidity();

        return;

    }


    mostraSaluto();

    document.getElementById("name-popup").close();

}


/* ============================================================
   13. NEVE ANIMATA
============================================================ */

function creaNeve() {

    const container = document.getElementById("snow-container");


    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        return;

    }


    const numeroFiocchi =
        window.innerWidth <= 600 ? 18 : 35;


    container.replaceChildren();


    for (let i = 0; i < numeroFiocchi; i++) {

        const fiocco = document.createElement("span");

        fiocco.className = "snowflake";

        fiocco.textContent = i % 3 === 0 ? "❄" : "•";

        fiocco.style.left = `${Math.random() * 100}%`;

        fiocco.style.fontSize = `${8 + Math.random() * 12}px`;

        fiocco.style.opacity = 0.15 + Math.random() * 0.35;

        fiocco.style.animationDuration =
            `${10 + Math.random() * 15}s`;

        fiocco.style.animationDelay =
            `-${Math.random() * 20}s`;

        fiocco.style.setProperty(
            "--drift",
            `${Math.random() * 100 - 50}px`
        );


        container.appendChild(fiocco);

    }

}


/* ============================================================
   14. AGGIORNAMENTO AUTOMATICO DEL CALENDARIO
============================================================ */

function aggiornaCalendario(forza = false) {

    const statoAttuale = [
        getGiornoDisponibile(),
        getGiornoOggi(),
        getGiorniEsplorati().join(",")
    ].join("-");


    if (!forza && statoAttuale === ultimoStatoCalendario) {

        return;

    }


    ultimoStatoCalendario = statoAttuale;


    mostraSaluto();

    mostraMessaggioData();

    aggiornaProgresso();

    generaCalendario();

}


/* ============================================================
   15. INIZIALIZZAZIONE
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    const countdownPopup = document.getElementById(
        "countdown-popup"
    );

    const namePopup = document.getElementById(
        "name-popup"
    );

    const preparationPopup = document.getElementById(
        "preparation-popup"
    );


    // Apertura popup nome.
    document
        .getElementById("btn-cambia-nome")
        .addEventListener("click", apriPopupNome);


    // Salvataggio nome.
    document
        .getElementById("name-form")
        .addEventListener("submit", salvaNome);


    document
        .getElementById("input-nome")
        .addEventListener("input", evento => {

            evento.target.setCustomValidity("");

        });


    // Chiusura popup nome.
    document
        .getElementById("close-name")
        .addEventListener("click", () => {

            namePopup.close();

        });


    // Chiusura popup countdown.
    document
        .getElementById("close-countdown")
        .addEventListener("click", () => {

            countdownPopup.close();

        });


    // Interrompe il countdown anche con il tasto ESC.
    countdownPopup.addEventListener("close", () => {

        clearInterval(countdownInterval);

    });


    // Chiusura popup contenuto in preparazione.
    document
        .getElementById("close-preparation")
        .addEventListener("click", () => {

            preparationPopup.close();

        });


    // Avvio del calendario.
    creaNeve();

    aggiornaCalendario(true);


    // Controllo automatico del cambio di giornata.
    setInterval(() => {

        aggiornaCalendario();

    }, 1000);


    // Aggiornamento quando si torna da una pagina giornaliera.
    window.addEventListener("pageshow", () => {

        aggiornaCalendario(true);

    });


    // Aggiornamento quando si ritorna alla scheda.
    document.addEventListener("visibilitychange", () => {

        if (!document.hidden) {

            aggiornaCalendario(true);

        }

    });

});
