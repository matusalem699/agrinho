function calcularSustentabilidade() {
    const prod = parseFloat(document.getElementById('producao').value);
    const agua = parseFloat(document.getElementById('agua').value);
    const res = parseFloat(document.getElementById('reserva').value);
    const resultDiv = document.getElementById('resultado');

    if (isNaN(prod) || isNaN(agua) || isNaN(res)) {
        resultDiv.style.display = 'block';
        resultDiv.className = 'result-box alerta';
        resultDiv.innerHTML = 'Por favor, preencha todos os campos corretamente.';
        return;
    }

    const eficienciaAgua = prod / agua;
    let pontos = 0;

    if (res >= 20) pontos += 40;
    else pontos += 10;

    if (eficienciaAgua >= 0.05) pontos += 40;
    else points += 15;

    if (prod > 0) pontos += 20;

    resultDiv.style.display = 'block';
    
    if (pontos >= 80) {
        resultDiv.className = 'result-box sucesso';
        resultDiv.innerHTML = `Sua fazenda atingiu ${pontos}/100 pontos.<br>🏆 Excelente! Produção forte em perfeito equilíbrio ecológico.`;
    } else {
        resultDiv.className = 'result-box alerta';
        resultDiv.innerHTML = `Sua fazenda atingiu ${pontos}/100 pontos.<br>⚠️ Atenção: Ajuste o uso de recursos para garantir a sustentabilidade futura.`;
    }
}

