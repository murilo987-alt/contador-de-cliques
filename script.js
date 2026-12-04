
let contador = 0;

function adicionar() {
    contador++;

    document.getElementById("numero").innerHTML = contador;
}

function zerar() {
    contador = 0;

    document.getElementById("numero").innerHTML = contador;
}
