let numeroSecreto = Math.floor(Math.random() * 5) + 1;

function verificar() {
    let valor = document.getElementById("numero").value;
    let resposta = document.getElementById("resposta");

    if (valor == numeroSecreto) {
        resposta.innerText = "Acertou!";
    } else {
        resposta.innerText = "Errou!";
    }
}