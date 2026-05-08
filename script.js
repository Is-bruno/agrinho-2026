function simular() {
    // 1. Captura os elementos do HTML
    const temp = document.getElementById('temp').value;
    const umidadeAr = document.getElementById('umidadeAr').value;
    const umidadeSolo = document.getElementById('umidadeSolo').value;
   
    const feedback = document.getElementById('feedback');

    // 2. Atualiza os valores exibidos nos labels (ex: 20°C, 60%, etc)
    document.getElementById('valTemp').innerText = temp;
    document.getElementById('valAr').innerText = umidadeAr;
    document.getElementById('valSolo').innerText = umidadeSolo;

    // 3. Lógica do Simulador (Parâmetros para o Morango)
    let mensagem = "";
    let statusClasse = "";

    // Regra de Ouro: O equilíbrio entre produção e meio ambiente
    if (temp < 10 || temp > 32) {
        // Situação de estresse térmico
        mensagem = "❌ Temperatura Crítica! O calor/frio extremo prejudica a fotossíntese e desperdiça energia.";
        statusClasse = "critico";
    }
    else if (umidadeSolo < 30) {
        // Falta de água (Produção em risco)
        mensagem = "💧 Solo muito seco! Aumente a irrigação para garantir o crescimento do fruto.";
        statusClasse = "alerta";
    }
    else if (umidadeSolo > 85) {
        // Desperdício de água (Falta de sustentabilidade)
        mensagem = "🌊 Excesso de água! Desperdício de recursos hídricos e risco de apodrecer as raízes.";
        statusClasse = "critico";
    }
    else if (umidadeAr > 80) {
        // Risco de doenças
        mensagem = "☁️ Umidade do ar elevada! Risco de pragas e fungos. Acione a ventilação.";
        statusClasse = "alerta";
    }
    else {
        // Ponto de Equilíbrio (Agroforte e Sustentável)
        mensagem = "🌱 Equilíbrio Perfeito! Produção máxima com o menor impacto ambiental possível.";
        statusClasse = "otimo";
    }

    // 4. Aplica o resultado na tela
    feedback.innerText = mensagem;
    feedback.className = "status " + statusClasse;
}

// Inicializa a simulação assim que a página carrega
window.onload = simular;