function calculo () {
    let valor = parseFloat (document.getElementById("venda").value);
    let pagamento = document.getElementById("pagamento").value;

    if (pagamento == "anvista") {
        valor = valor * 0.95;
    }

    document.getElementById("resultado_venda").innerHTML = valor;
    confirm("O valor total da compra foi " + valor + " deseja confirmar a compra?");
    if (confirm) {
        alert("Compra realizada!")
    } else {
        alert("Compra recusada")
    }
}