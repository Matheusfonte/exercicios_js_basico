function calcularPreco() {
    // Obtém os valores dos campos de entrada
    const precoQuilo = Number(document.getElementById('inPrecoQuilo').value);
    const consumoGramas = Number(document.getElementById('inConsumoGramas').value);

    // Validação básica
    if (precoQuilo <= 0 || isNaN(precoQuilo) || consumoGramas <= 0 || isNaN(consumoGramas)) {
        alert("Informe o preço por quilo e o consumo corretamente.");
        return;
    }

    // Calcula o valor a pagar
    const valorPagar = (precoQuilo / 1000) * consumoGramas;

    // Exibe a resposta
    document.getElementById('outValorPagar').textContent = "Valor a pagar R$: " + valorPagar.toFixed(2);
}
