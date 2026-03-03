const avisos = documen.getElementByClassName("aviso");

const informacoes = document.getElementsByTagName("span");

const botaoEstilo = documnet.querySelector("#btn-mudar-estilo");
const botaoReset = document.querySelector("#btn-reset");

botaoEstilo.addEventListener("click",() => {
    titulo.innerText = "DOM em ação";
    avisos.forEach(aviso => {
        aviso.classList.toggle("destaque-aviso");
    });

    informacoes.forEach(span => {
        span.classList.toggle("span-estilizado");
    });

    document.body.classList.toggle("modo-noturno");
});
