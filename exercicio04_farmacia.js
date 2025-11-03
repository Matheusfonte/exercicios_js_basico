function verPromocao() {
    // Obtém os valores dos campos de entrada
    const medicamento = document.getElementById('inMedicamento').value;
    const preco = Number(document.getElementById('inPreco').value);

    // Validação básica
    if (medicamento === "" || preco <= 0 || isNaN(preco)) {
        alert("Informe o medicamento e o preço corretamente.");
        return;
    }

    // Calcula a promoção: 2 unidades com desconto dos centavos
    const precoTotal = preco * 2;
    const centavos = precoTotal % 1; // Pega a parte decimal
    const precoPromocao = precoTotal - centavos;

    // Exibe a resposta
    document.getElementById('outPromocao').textContent = "Promoção de " + medicamento;
    document.getElementById('outPrecoPromocao').textContent = "Leve 2 por apenas R$: " + precoPromocao.toFixed(2);
}
