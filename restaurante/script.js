function calcularTotal() {
    let precoPrato = parseInt(document.getElementById('prato').value);
    let quantidade = parseInt(document.getElementById('quantidade').value);

    if (precoPrato === 0) {
        document.getElementById('resultado').textContent = 'Selecione um prato, por favor.'
    }
    else if (quantidade < 0) {
        document.getElementById('resultado').textContent = 'quantidade invalida, informe uma quantidade maior que 0.';
    } else {
        let total = precoPrato * quantidade;
        document.getElementById('resultado').textContent = 'Total a pagar é ' + total.toFixed(2);
    }
}