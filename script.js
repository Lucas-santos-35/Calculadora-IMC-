document.getElementById('imc-form').addEventListener('submit', function(e) {
    e.preventDefault(); 

    // 1. Captura os valores e elementos
    const nome = document.getElementById('nome').value.trim();
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultadoDiv = document.getElementById('resultado');

    // 2. Validação dos dados
    if (nome === '' || isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoDiv.style.backgroundColor = '#ffe3e3'; 
        resultadoDiv.style.borderColor = '#ff9999';
        resultadoDiv.innerHTML = '<strong>Atenção:</strong> Por favor, preencha todos os campos com valores válidos.';
        return;
    }

    // 3. Calcula o IMC
    const imc = peso / (altura * altura);

    // 4. Classifica o IMC e define a sugestão
    let classificacao = '';
    let cor = '';
    let sugestaoDieta = '';

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
        cor = '#ffc107'; // Amarelo
        sugestaoDieta = "Procure um nutricionista para um plano de **ganho de peso saudável**. O foco deve ser em calorias nutritivas e proteínas.";

    } else if (imc <= 24.9) {
        classificacao = 'Peso normal';
        cor = '#28a745'; // Verde
        sugestaoDieta = "Seu peso está na faixa normal. Mantenha uma dieta de **manutenção** com foco na **Dieta Mediterrânea** (alimentos integrais e azeite) para saúde a longo prazo.";

    } else if (imc <= 29.9) {
        classificacao = 'Sobrepeso';
        cor = '#fd7e14'; // Laranja
        sugestaoDieta = "Recomendamos foco em um **déficit calórico moderado**. A **Dieta Flexitariana** é excelente para reduzir calorias e aumentar fibras de forma sustentável.";

    } else { // IMC >= 30 (Todas as obesidades)
        classificacao = (imc <= 34.9) ? 'Obesidade Grau I' : 
                        (imc <= 39.9) ? 'Obesidade Grau II (Severa)' : 
                                        'Obesidade Grau III (Mórbida)';
        cor = '#dc3545'; // Vermelho
        
        sugestaoDieta = "É fundamental buscar **orientação médica e nutricional**. O **Jejum Intermitente (sob supervisão)** ou uma reeducação alimentar rigorosa são opções para iniciar a perda de peso, combinada com atividade física.";
    }

    // 5. Formata a mensagem de resultado
    const mensagem = `
        <p>Olá, <strong>${nome}</strong>!</p>
        <p>Seu Índice de Massa Corporal (IMC) é <strong>${imc.toFixed(2)}</strong>.</p>
        <p>Sua Classificação: <span class="classificacao" style="color: ${cor}; border-color: ${cor};">${classificacao}</span></p>
        
        <hr style="border-top: 1px solid #e0e0e0; margin: 15px 0;">
        
        <p style="font-size: 0.9em; font-style: italic;">**Sugestão para seu objetivo de saúde:**</p>
        <p style="margin-top: 10px;">${sugestaoDieta}</p>
        <p style="font-size: 0.8em; margin-top: 15px;">**Lembrete:** Esta é uma sugestão. Consulte um nutricionista para um plano alimentar personalizado.</p>
    `;

    // 6. Exibe o resultado e aplica os estilos
    resultadoDiv.style.backgroundColor = '#f7f9fc'; 
    resultadoDiv.style.borderColor = '#e0e0e0';
    resultadoDiv.innerHTML = mensagem;
});