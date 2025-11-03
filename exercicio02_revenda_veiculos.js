function verPromocao() {
    // Obtém os valores dos campos de entrada
    const veiculo = document.getElementById('inVeiculo').value;
    const preco = Number(document.getElementById('inPreco').value);

    // Validação básica
    if (veiculo === "" || preco <= 0 || isNaN(preco)) {
        alert("Informe o veículo e o preço corretamente.");
        return;
    }

    // Calcula a promoção
    const entrada = preco * 0.50; // 50% de entrada
    const parcela = (preco - entrada) / 12; // Saldo em 12x

    // Exibe a resposta
    document.getElementById('outVeiculo').textContent = "Promoção: " + veiculo;
    document.getElementById('outEntrada').textContent = "Entrada de R$: " + entrada.toFixed(2);
    document.getElementById('outParcelas').textContent = "+12x de R$: " + parcela.toFixed(2);
}
