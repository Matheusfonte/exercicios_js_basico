function calcularValor() {
    // Obtém os valores dos campos de entrada
    const valor15Min = Number(document.getElementById('inValor15Min').value);
    const tempoUso = Number(document.getElementById('inTempoUso').value);

    // Validação básica
    if (valor15Min <= 0 || isNaN(valor15Min) || tempoUso <= 0 || isNaN(tempoUso)) {
        alert("Informe o valor e o tempo de uso corretamente.");
        return;
    }

    // Calcula o número de frações de 15 minutos (arredondando para cima)
    const fracoes = Math.ceil(tempoUso / 15);

    // Calcula o valor a pagar
    const valorPagar = fracoes * valor15Min;

    // Exibe a resposta
    document.getElementById('outValorPagar').textContent = "Valor a Pagar R$: " + valorPagar.toFixed(2);
}
