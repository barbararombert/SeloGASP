document.addEventListener("DOMContentLoaded", function () {
    /* Vou buscar ao HTML as partes que vao mudar com o rato. */
    var partes = document.querySelectorAll(".segment");
    var icones = document.querySelectorAll(".segment-icon");
    var centro = document.querySelector(".seal-center");
    var textoCentro = document.querySelector("[data-center-label]");
    var valorCentro = document.querySelector("[data-center-value]");

    /* Texto normal do centro. */
    function mostrarTextoNormal() {
        centro.classList.remove("is-detail");
        textoCentro.textContent = "3,5";
        valorCentro.textContent = "N\u00edvel:\nModerado-Alto";
    }

    /* Texto que aparece quando o rato passa por cima de uma parte. */
    function mostrarTextoDaParte(parte) {
        centro.classList.add("is-detail");
        textoCentro.textContent = parte.dataset.label;
        valorCentro.textContent = parte.dataset.value;
    }

    /* Limpa os destaques e volta ao normal. */
    function limparTudo() {
        for (var i = 0; i < partes.length; i++) {
            partes[i].classList.remove("is-active");
            partes[i].classList.remove("is-dimmed");
        }

        for (var j = 0; j < icones.length; j++) {
            icones[j].classList.remove("is-active");
            icones[j].classList.remove("is-dimmed");
        }

        mostrarTextoNormal();
    }

    /* Destaca uma parte e deixa as outras mais apagadas. */
    function destacarParte(parte) {
        for (var i = 0; i < partes.length; i++) {
            if (partes[i] === parte) {
                partes[i].classList.add("is-active");
                partes[i].classList.remove("is-dimmed");
            } else {
                partes[i].classList.remove("is-active");
                partes[i].classList.add("is-dimmed");
            }
        }

        for (var j = 0; j < icones.length; j++) {
            if (icones[j].dataset.key === parte.dataset.key) {
                icones[j].classList.add("is-active");
                icones[j].classList.remove("is-dimmed");
            } else {
                icones[j].classList.remove("is-active");
                icones[j].classList.add("is-dimmed");
            }
        }

        mostrarTextoDaParte(parte);
    }

    /* Eventos de cada parte colorida. */
    for (var i = 0; i < partes.length; i++) {
        var parte = partes[i];

        /* Rato por cima: mostra detalhes. */
        parte.addEventListener("mouseenter", function () {
            destacarParte(this);
        });

        /* Rato fora: volta ao normal. */
        parte.addEventListener("mouseleave", limparTudo);

    }
});
