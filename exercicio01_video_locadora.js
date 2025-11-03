function converterDuracao() {
    // Obtém os valores dos campos de entrada
    const titulo = document.getElementById('inTitulo').value;
    const duracao = Number(document.getElementById('inDuracao').value);

    // Validação básica
    if (titulo === "" || duracao <= 0 || isNaN(duracao)) {
        alert("Informe o título e a duração corretamente.");
        return;
    }

    // Calcula horas e minutos
    const horas = Math.floor(duracao / 60);
    const minutos = duracao % 60;

    // Exibe a resposta
    document.getElementById('outTitulo').textContent = titulo;
    document.getElementById('outDuracao').textContent = horas + " hora(s) e " + minutos + " minuto(s)";
}
