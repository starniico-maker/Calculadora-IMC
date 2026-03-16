// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Pegar elementos do HTML
    const alturaInput = document.getElementById('altura');
    const pesoInput = document.getElementById('peso');
    const botao = document.getElementById('calcularBtn');
    const imcEl = document.getElementById('imcValor');
    const classifEl = document.getElementById('classificacao');
    const msgEl = document.getElementById('mensagem');

    // Função principal para calcular IMC
    function atualizarIMC() {
        // Pegar valores e substituir vírgula por ponto
        let alt = alturaInput.value.trim().replace(',', '.');
        let pes = pesoInput.value.trim().replace(',', '.');
        
        // Converter para números
        let altura = parseFloat(alt);
        let peso = parseFloat(pes);

        // VALIDAÇÕES
        if (isNaN(altura) || isNaN(peso) || altura <= 0 || peso <= 0) {
            imcEl.textContent = '?';
            classifEl.textContent = 'inválido';
            msgEl.textContent = 'preencha corretamente';
            return;
        }
        
        if (altura < 0.4 || altura > 2.5) {
            imcEl.textContent = '?';
            classifEl.textContent = 'altura inválida';
            msgEl.textContent = 'use valores entre 0,4m e 2,5m';
            return;
        }
        
        if (peso < 10 || peso > 300) {
            imcEl.textContent = '?';
            classifEl.textContent = 'peso inválido';
            msgEl.textContent = 'use valores entre 10kg e 300kg';
            return;
        }

        // Cálculo do IMC
        let imc = peso / (altura * altura);
        imc = Math.round(imc * 10) / 10; // 1 casa decimal

        // Exibir IMC 
        imcEl.textContent = imc.toString().replace('.', ',');

        // CLASSIFICAÇÃO 
        if (imc < 18.5) {
            classifEl.textContent = 'Abaixo do peso';
            classifEl.style.color = '#b97f2b';
            msgEl.textContent = 'Procure orientação nutricional';
        } 
        else if (imc >= 18.5 && imc <= 24.9) {
            classifEl.textContent = 'Peso normal';
            classifEl.style.color = '#1d8563';
            msgEl.textContent = 'Mantenha hábitos saudáveis';
        } 
        else if (imc >= 25 && imc <= 29.9) {
            classifEl.textContent = 'Sobrepeso';
            classifEl.style.color = '#c96f41';
            msgEl.textContent = 'Cuidado com alimentação';
        } 
        else {
            classifEl.textContent = 'Obesidade';
            classifEl.style.color = '#b14545';
            msgEl.textContent = 'Procure um profissional';
        }
    }

    // EVENTOS
    botao.addEventListener('click', atualizarIMC);
    
    alturaInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') atualizarIMC();
    });
    
    pesoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') atualizarIMC();
    });


    atualizarIMC();
});