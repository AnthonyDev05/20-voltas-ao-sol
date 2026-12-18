
// BOTÃO COMEÇAR

const btnComecar = document.getElementById("btnComecar");

btnComecar.addEventListener("click", function () {
    document.getElementById("contador").scrollIntoView({
        behavior: "smooth"
    });
});


// CONFIGURAÇÕES DE DATA

const aniversario = new Date(2026, 11, 18, 0, 0, 1);

// CONTADOR

function atualizarContador() {

    const agora = new Date();

    let diferenca;

    if (agora < aniversario) {

        // CONTAGEM REGRESSIVA
        diferenca = aniversario - agora;

    } else {

        // CONTAGEM PROGRESSIVA
        diferenca = agora - aniversario;

    }

    const totalSegundos = Math.floor(diferenca / 1000);

    const dias = Math.floor(totalSegundos / 86400);
    const horas = Math.floor((totalSegundos % 86400) / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    document.getElementById("dias").textContent =
        String(dias).padStart(2, "0");

    document.getElementById("horas").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutos").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("segundos").textContent =
        String(segundos).padStart(2, "0");
}


// EXECUÇÃO

atualizarContador();
controlarGaleria();

setInterval(() => {
    atualizarContador();
    controlarGaleria();
}, 1000);




function controlarGaleria() {

    const convite = document.getElementById("conviteMusical");
    const galeria = document.getElementById("galeria");
    const carta = document.getElementById("carta");
    const agora = new Date();

    if (agora >= aniversario && convite.hidden) {

        // LIBERA SOMENTE O CONVITE MUSICAL
        convite.hidden = false;

        // ANIMAÇÃO DE ENTRADA
        convite.classList.add("revelar-galeria");

        // LIBERA A CARTA

    }
}



  

 // ABRIR A CARTA DE ANIVERSÁRIO

const btnAbrirCarta = document.getElementById("btnAbrirCarta");
const envelope = document.getElementById("envelope");
const mensagemCarta = document.getElementById("mensagemCarta");

if (btnAbrirCarta && envelope && mensagemCarta) {
    btnAbrirCarta.addEventListener("click", function () {
        envelope.hidden = true;
        mensagemCarta.hidden = false;
        mensagemCarta.classList.add("carta-revelada");
        mensagemCarta.scrollIntoView({ behavior: "smooth" });
    });
}

// CONTINUAR PARA A SEGUNDA GALERIA

const btnContinuarGaleria = document.getElementById("btnContinuarGaleria");
const galeriaDela = document.getElementById("galeriaDela");

if (btnContinuarGaleria && galeriaDela) {
    btnContinuarGaleria.addEventListener("click", function () {
        galeriaDela.hidden = false;
        galeriaDela.classList.add("revelar-galeria");
        galeriaDela.scrollIntoView({ behavior: "smooth" });
    });
}

// ANIMAÇÃO DA CARTA AO ENTRAR NA TELA

const carta = document.getElementById("carta");

const observadorCarta = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            carta.classList.add("revelar-carta");

            // Para de observar depois da primeira animação
            observadorCarta.unobserve(carta);

        }

    });

});

observadorCarta.observe(carta);


// BOTÃO DO CONVITE MUSICAL

const btnOuvirMusica = document.getElementById("btnOuvirMusica");
const conviteMusical = document.getElementById("conviteMusical");
const galeria = document.getElementById("galeria");

btnOuvirMusica.addEventListener("click", function () {

    // ESCONDE O CONVITE
conviteMusical.hidden = true;
conviteMusical.style.display = "none";

// MOSTRA O CARREGAMENTO
const carregamento = document.getElementById("carregamentoGaleria");
carregamento.hidden = false;

carregamento.scrollIntoView({ behavior: "smooth" });

// AGUARDA 4 SEGUNDOS
setTimeout(function () {

    // ESCONDE O CARREGAMENTO
    carregamento.hidden = true;

    // REVELA A PRIMEIRA GALERIA
    galeria.hidden = false;
    galeria.classList.add("revelar-galeria");
    
    // LIBERA A CARTA
    const carta = document.getElementById("carta");
    carta.hidden = false;

    // LEVA ATÉ A GALERIA
    galeria.scrollIntoView({ behavior: "smooth" });

}, 4000);

    // INICIA A MÚSICA
    const playerMusica = document.getElementById("playerMusica");

    playerMusica.hidden = false;

    playerMusica.innerHTML = `
        <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/njggQjaDXc8?playsinline=1"
            allow="autoplay; encrypted-media"
            referrerpolicy="strict-origin-when-cross-origin">
        </iframe>
    `;


});


// ABERTURA DA CARTA FINAL

const btnAbrirCartaFinal = document.getElementById("btnAbrirCartaFinal");
const envelopeFinal = document.getElementById("envelopeFinal");
const mensagemCartaFinal = document.getElementById("mensagemCartaFinal");

if (btnAbrirCartaFinal && envelopeFinal && mensagemCartaFinal) {
    btnAbrirCartaFinal.addEventListener("click", function () {

        envelopeFinal.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        envelopeFinal.style.opacity = "0";
        envelopeFinal.style.transform = "translateY(-20px)";

        setTimeout(() => {
            envelopeFinal.hidden = true;
            mensagemCartaFinal.hidden = false;
            mensagemCartaFinal.classList.add("carta-revelada");
        }, 800);

    });
}

// LIBERAR A CARTA FINAL

const btnCartaFinal = document.getElementById("btnCartaFinal");
const cartaFinal = document.getElementById("cartaFinal");

if (btnCartaFinal && cartaFinal) {
    btnCartaFinal.addEventListener("click", function () {

        cartaFinal.hidden = false;
        cartaFinal.classList.add("revelar-carta");

        cartaFinal.scrollIntoView({
            behavior: "smooth"
        });

    });
}
