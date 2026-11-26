
/* =====================================================================
   CALENDARIO DELL'AVVENTO 2026
   Consulta Giovanile della Riserva Alto Molise
===================================================================== */

/* ==================== CHIAVI LOCALSTORAGE ==================== */

const CONSENT_KEY = "consentAccepted2026";
const NAME_KEY = "nomeUtente2026";


/* ==================== INIZIALIZZAZIONE ==================== */

document.addEventListener("DOMContentLoaded", () => {

    const consentPopup = document.getElementById("consent-popup");
    const acceptBtn = document.getElementById("accept-btn");

    const namePopup = document.getElementById("name-popup");
    const inputNome = document.getElementById("input-nome");
    const salvaNomeBtn = document.getElementById("btn-salva-nome");


    /* ==================== POPUP INFORMATIVA ==================== */

    if (consentPopup && acceptBtn) {

        if (!localStorage.getItem(CONSENT_KEY)) {
            consentPopup.classList.remove("hidden");
        } else {
            verificaNome();
        }

        acceptBtn.addEventListener("click", () => {

            localStorage.setItem(CONSENT_KEY, "yes");

            consentPopup.classList.add("hidden");

            verificaNome();

        });
    }


    /* ==================== SALVATAGGIO NOME ==================== */

    if (salvaNomeBtn && inputNome && namePopup) {

        salvaNomeBtn.addEventListener("click", salvaNome);

        inputNome.addEventListener("keydown", (event) => {

            if (event.key === "Enter") {
                salvaNome();
            }

        });
    }

});


/* ==================== VERIFICA NOME ==================== */

function verificaNome() {

    const nome = localStorage.getItem(NAME_KEY);

    if (!nome) {
        apriPopupNome();
    }

}


/* ==================== APERTURA POPUP NOME ==================== */

function apriPopupNome() {

    const popup = document.getElementById("name-popup");
    const input = document.getElementById("input-nome");

    if (!popup || !input) return;

    input.value = localStorage.getItem(NAME_KEY) || "";

    popup.classList.remove("hidden");

    input.focus();

}


/* ==================== SALVATAGGIO NOME ==================== */

function salvaNome() {

    const input = document.getElementById("input-nome");
    const popup = document.getElementById("name-popup");

    if (!input || !popup) return;

    const nome = input.value.trim();

    if (nome === "") {

        alert("Inserisci il tuo nome per continuare.");

        input.focus();

        return;
    }

    localStorage.setItem(NAME_KEY, nome);

    popup.classList.add("hidden");

}


/* ==================== RECUPERO NOME ==================== */

function getNomeUtente() {

    return localStorage.getItem(NAME_KEY) || "";

}
