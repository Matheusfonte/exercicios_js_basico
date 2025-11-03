function verPromocao() {
    // Obtém os valores dos campos de entrada
    const produto = document.getElementById('inProduto').value;
    const preco = Number(document.getElementById('inPreco').value);

    // Validação básica
    if (produto === "" || preco <= 0 || isNaN(preco)) {
        alert("Informe o produto e o preço corretamente.");
        return;
    }

    // Calcula a promoção: Leve 3, pague 2.5 (50% de desconto no 3º item)
    const precoTerceiro = preco * 0.50;
    const precoTotal = (preco * 2) + precoTerceiro;

    // Exibe a resposta
    document.getElementById('outPromocao').textContent = produto + " - Promoção: Leve 3 por R$: " + precoTotal.toFixed(2);
    document.getElementById('outPrecoPromocao').textContent = "O 3º produto custa apenas R$: " + precoTerceiro.toFixed(2);
}
