const storyNodes = {
    start: {
        text: "Você é um oceanógrafo que dedicou a vida a rastrear Atlântida. Seus sensores detectaram uma anomalia magnética massiva no fundo do Oceano Atlântico. Você tem duas opções para iniciar o financiamento da busca:",
        choices: [
            { text: "Aceitar o patrocínio de uma megacorporação militar secreta", target: "corporacao" },
            { text: "Vender seus bens e liderar uma expedição independente com acadêmicos", target: "independente" }
        ]
    },

    // --- ROTA CORPORAÇÃO ---
    corporacao: {
        text: "A corporação fornece um submarino nuclear de última geração. No entanto, eles enviam mercenários armados junto com você. Ao chegar à fossa submarina, o sonar detecta uma estrutura colossal e um enxame de criaturas desconhecidas bloqueando o caminho.",
        choices: [
            { text: "Ordenar os mercenários a dispararem torpedos contra as criaturas", target: "disparar_torpedos" },
            { text: "Desligar os motores e tentar passar camuflado pelo calor", target: "passar_camuflado" }
        ]
    },
    disparar_torpedos: {
        text: "FIM: Os disparos enfureceram as criaturas e causaram um desmoronamento na fossa. O submarino foi esmagado pela pressão e pelos destroços. A expedição falhou.",
        choices: [{ text: "Tentar Novamente", target: "start" }]
    },
    passar_camuflado: {
        text: "A estratégia funciona. O submarino desliza silenciosamente pela fenda e emerge em uma gigantesca bolha de ar subterrânea. Diante de você, erguem-se as torres de Oricalco de Atlântida! Os soldados da corporação assumem o controle das armas e ameaçam você.",
        choices: [
            { text: "Sabotar os sistemas do submarino para prender todos lá dentro", target: "sabotagem" },
            { text: "Cooperar com eles temporariamente para explorar a cidade", target: "cooperar_soldados" }
        ]
    },
    sabotagem: {
        text: "Você sabota os reatores. As portas de segurança se trancam, mas um curto-circuito destrói o oxigênio de emergência. FIM: Você salvou o segredo de Atlântida, mas ficou preso para sempre nas profundezas.",
        choices: [{ text: "Tentar Novamente", target: "start" }]
    },

    // --- ROTA INDEPENDENTE ---
    independente: {
        text: "Com um barco de pesquisa antigo, mas bem equipado, sua equipe localiza uma entrada através de cavernas subaquáticas na costa de uma ilha vulcânica isolada. O mergulho de alta profundidade revela três túneis.",
        choices: [
            { text: "Entrar no túnel com correntes de água forte", target: "tunel_corrente" },
            { text: "Entrar no túnel adornado com estátuas de tritões", target: "tunel_estatuas" },
            { text: "Seguir pelo túnel escuro e silencioso", target: "tunel_escuro" }
        ]
    },
    tunel_corrente: {
        text: "FIM: A força da água arrebentou os cabos de oxigênio dos trajes de mergulho. A equipe teve que recuar às pressas e abortar a missão sem recursos.",
        choices: [{ text: "Tentar Novamente", target: "start" }]
    },
    tunel_escuro: {
        text: "FIM: O túnel na verdade era a rota de dissipação de um vulcão ativo submarino. Uma súbita ejeção de gases tóxicos superaquecidos inviabilizou a sobrevivência da equipe.",
        choices: [{ text: "Tentar Novamente", target: "start" }]
    },
    tunel_estatuas: {
        text: "As estátuas indicavam o caminho correto! Vocês passam por uma antiga eclusa funcional que drena a água, revelando os portões principais da cidade lendária. O oxigênio aqui é respirável graças a árvores bioluminescentes antigas.",
        choices: [{ text: "Avançar para o Templo Central", target: "templo_central" }]
    },

    // --- ROTA CONVERGENTE (COOPERAR OU TEMPLO) ---
    cooperar_soldados: {
        text: "Os soldados usam você para decifrar as inscrições na entrada do palácio real. Você descobre que o núcleo de energia da cidade está instável e pode explodir se for removido incorretamente.",
        choices: [
            { text: "Dar instruções falsas para os soldados ativarem a armadilha", target: "armadilha_soldados" },
            { text: "Remover o núcleo com cuidado para salvar a tecnologia", target: "remover_nucleo" }
        ]
    },
    armadilha_soldados: {
        text: "FIM: A armadilha funcionou, desmoronando o palácio sobre os soldados. Infelizmente, a reação em cadeia inundou toda a bolha de ar instantaneamente. Você não conseguiu escapar.",
        choices: [{ text: "Tentar Novamente", target: "start" }]
    },
    templo_central: {
        text: "No coração do templo de Poseidon, sua equipe encontra o Grande Cristal de Atlântida. Ele projeta um mapa holográfico do planeta mostrando outras dez cidades ocultas. De repente, guardiões autômatos de pedra começam a despertar.",
        choices: [
            { text: "Retirar o cristal rapidamente e correr para a eclusa", target: "roubar_cristal" },
            { text: "Deixar o cristal no lugar e registrar tudo com câmeras digitais", target: "registrar_dados" }
        ]
    },

    // --- FINAIS ---
    remover_nucleo: {
        text: "FIM VITORIOSO (Cientista Corporativo): Você desativa o núcleo com precisão cirúrgica. Os militares cumprem o acordo e dividem os lucros com você. A humanidade agora entra em uma nova era tecnológica alimentada pela energia limpa de Atlântida, com você no comando da pesquisa!",
        choices: [{ text: "Jogar Novamente", target: "start" }]
    },
    roubar_cristal: {
        text: "FIM NEUTRO: Os guardiões atacam e destroem metade dos seus equipamentos, mas sua equipe consegue fugir com o cristal! O preço foi alto e as ruínas desmoronaram, mas você tem em mãos a maior descoberta arqueológica da história.",
        choices: [{ text: "Jogar Novamente", target: "start" }]
    },
    registrar_dados: {
        text: "FIM VITORIOSO (Arqueólogo Lendário): Ao ver que você respeitou o santuário, os guardiões cessam o ataque. Seus registros revelam a localização de civilizações perdidas por todo o globo. Você preservou a história intocada e garantiu fama mundial eterna!",
        choices: [{ text: "Jogar Novamente", target: "start" }]
    }
};

function updateScreen(nodeKey) {
    const currentNode = storyNodes[nodeKey];
    document.getElementById("story-text").innerText = currentNode.text;
    
    const choicesContainer = document.getElementById("choices-container");
    choicesContainer.innerHTML = "";
    
    currentNode.choices.forEach(choice => {
        const button = document.createElement("button");
        button.innerText = choice.text;
        button.classList.add("choice-btn");
        button.addEventListener("click", () => updateScreen(choice.target));
        choicesContainer.appendChild(button);
    });
}

window.onload = () => {
    updateScreen("start");
};