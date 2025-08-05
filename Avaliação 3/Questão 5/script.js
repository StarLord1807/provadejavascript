const limite = 10;
let convidados = [];

function cadastre() {
    let nome = document.getElementById ("convidado").value.trim();

    if (convidados.length >= limite) {
        alert("Limite de convidados foi atingido")
    } else {
        convidados.push(nome);
        document.getElementById("convidado").value = "";
    }
}

function remova() {
    let nomeRemovido = prompt ("Qual nome você quer remover?");
    let index = convidados.indexOf(nomeRemovido);

    if (index !== -1) {
        convidados.splice(index, 1);
        alert("convidado " + nomeRemovido + " removido.");
    } else {
        alert("O nome " + nomeRemovido + " Não está na lista.");
    }
}

function mostre() {
    let lista = "";
    for (let i = 0; i < convidados.length; i++) {
        lista += "<li>" + convidados[i] + "</li>";
    }
    document.getElementById("lista_convidados").innerHTML = lista;
}