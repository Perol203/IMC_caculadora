document.getElementById('calcular').addEventListener('click', function () {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = document.getElementById('resultado');
    const classificacao = document.getElementById('classificacao');

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultado.textContent = 'Informe valores válidos.';
        classificacao.textContent = '';
        return;
    }

    const imc = peso / (altura * altura);
    resultado.textContent = `Seu IMC é ${imc.toFixed(2)}.`;

    if (imc < 18.5) {
        classificacao.textContent = 'Classificação: Abaixo do peso.';
    } else if (imc < 25) {
        classificacao.textContent = 'Classificação: Peso normal.';
    } else if (imc < 30) {
        classificacao.textContent = 'Classificação: Sobrepeso.';
    } else if (imc < 35) {
        classificacao.textContent = 'Classificação: Obesidade grau I.';
    } else if (imc < 40) {
        classificacao.textContent = 'Classificação: Obesidade grau II.';
    } else {
        classificacao.textContent = 'Classificação: Obesidade grau III.';
    }
});
    