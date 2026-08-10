require("dotenv").config();
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  maxRetries: 0,
  timeout: 10000
});

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));


// ========================================
// STATUS DA API
// ========================================

app.get("/api/status", (req, res) => {
  res.json({
    mensagem: "CyberGuard AI está funcionando!"
  });
});


// ========================================
// ANALISAR LINKS
// ========================================

function analisarLink(link) {

  let pontuacao = 0;
  const alertas = [];

  try {

    const url = new URL(link);
    const dominio = url.hostname.toLowerCase();


    // HTTP sem criptografia
    if (url.protocol === "http:") {

      pontuacao += 10;

      alertas.push(
        "O link utiliza HTTP em vez de HTTPS."
      );
    }


    // IP no lugar do domínio
   const regexIP =
  /^\d{1,3}(\.\d{1,3}){3}$/;

   const dominioEhIP = regexIP.test(dominio);

 if (dominioEhIP) {

  pontuacao += 20;

  alertas.push(
    "O endereço utiliza um IP diretamente no lugar de um domínio."
  );
}


    // Encurtadores
    const encurtadores = [
      "bit.ly",
      "tinyurl.com",
      "t.co",
      "cutt.ly",
      "is.gd",
      "ow.ly"
    ];

    const linkEncurtado =
      encurtadores.some(encurtador =>
        dominio === encurtador ||
        dominio.endsWith("." + encurtador)
      );


    if (linkEncurtado) {

      pontuacao += 15;

      alertas.push(
        "O link utiliza um serviço de encurtamento que oculta o endereço final."
      );
    }


    // Muitos subdomínios
    const partesDominio =
  dominio.split(".");

if (!dominioEhIP && partesDominio.length >= 4) {

  pontuacao += 10;

  alertas.push(
    "O endereço possui muitos subdomínios."
  );
}


    // Palavras que podem tentar passar confiança
    const palavrasSuspeitasDominio = [
      "login",
      "verify",
      "verification",
      "secure",
      "security",
      "account",
      "update",
      "confirm",
      "support",
      "suporte",
      "conta",
      "seguranca"
    ];


    const possuiPalavraSuspeita =
      palavrasSuspeitasDominio.some(palavra =>
        dominio.includes(palavra)
      );


    if (possuiPalavraSuspeita) {

      pontuacao += 10;

      alertas.push(
        "O domínio contém palavras frequentemente utilizadas para simular páginas de login ou segurança."
      );
    }


    // Domínio muito longo
    if (dominio.length > 40) {

      pontuacao += 5;

      alertas.push(
        "O domínio é incomumente longo."
      );
    }


    // Punycode
    if (dominio.includes("xn--")) {

      pontuacao += 15;

      alertas.push(
        "O domínio utiliza Punycode, que pode ser usado para criar endereços visualmente semelhantes a sites legítimos."
      );
    }


    // @ dentro da URL
    if (link.includes("@")) {

      pontuacao += 15;

      alertas.push(
        "O endereço contém o caractere @, que pode esconder o destino real do link."
      );
    }


    pontuacao = Math.min(
      pontuacao,
      50
    );


    return {
      link,
      dominio,
      pontuacao,
      alertas
    };


  } catch (erro) {

    return {
      link,
      dominio: "Inválido",
      pontuacao: 20,
      alertas: [
        "O endereço não pôde ser interpretado como uma URL válida."
      ]
    };

  }

}


// ========================================
// ANALISAR MENSAGEM
// ========================================

app.post("/analisar", async (req, res) => {

  const { texto } = req.body;


  if (!texto) {

    return res.status(400).json({
      erro: "Envie um texto para análise."
    });

  }


  const textoMinusculo =
    texto.toLowerCase();


  let pontuacao = 0;

  const indicadoresEncontrados = [];
  const motivos = [];


  function adicionarIndicador(
    nome,
    pontos,
    explicacao
  ) {

    indicadoresEncontrados.push(nome);

    pontuacao += pontos;

    motivos.push({
      indicador: nome,
      explicacao,
      pontos
    });

  }


  // ========================================
  // 1. URGÊNCIA
  // ========================================

  const palavrasUrgencia = [
    "urgente",
    "imediatamente",
    "agora",
    "última chance",
    "ultima chance",
    "último aviso",
    "ultimo aviso"
  ];


  if (
    palavrasUrgencia.some(palavra =>
      textoMinusculo.includes(palavra)
    )
  ) {

    adicionarIndicador(
      "Linguagem de urgência",
      15,
      "A mensagem tenta fazer você agir rapidamente, uma técnica comum de engenharia social."
    );

  }


  // ========================================
  // 2. DADOS SENSÍVEIS
  // ========================================

  const dadosSensiveis = [
    "senha",
    "código",
    "codigo",
    "token",
    "cvv",
    "pin"
  ];


  if (
    dadosSensiveis.some(palavra =>
      textoMinusculo.includes(palavra)
    )
  ) {

    adicionarIndicador(
      "Solicitação de informação sensível",
      25,
      "A mensagem menciona senhas, códigos ou outros dados que não devem ser compartilhados."
    );

  }


  // ========================================
  // 3. BLOQUEIO DE CONTA
  // ========================================

  const bloqueioConta = [
    "conta bloqueada",
    "conta foi bloqueada",
    "conta suspensa",
    "conta será bloqueada",
    "conta sera bloqueada",
    "acesso bloqueado"
  ];


  if (
    bloqueioConta.some(frase =>
      textoMinusculo.includes(frase)
    )
  ) {

    adicionarIndicador(
      "Ameaça de bloqueio",
      20,
      "Golpes frequentemente afirmam que uma conta será bloqueada para pressionar a vítima."
    );

  }


  // ========================================
  // 4. INCENTIVO PARA CLICAR
  // ========================================

  const chamadaClique = [
    "clique aqui",
    "acesse o link",
    "acesse agora",
    "confirme sua conta",
    "confirmar sua conta"
  ];


  if (
    chamadaClique.some(frase =>
      textoMinusculo.includes(frase)
    )
  ) {

    adicionarIndicador(
      "Incentivo para acessar link",
      15,
      "A mensagem tenta direcionar você para outra página, algo comum em ataques de phishing."
    );

  }


  // ========================================
  // 5. DINHEIRO
  // ========================================

  const termosFinanceiros = [
    "pix",
    "transferência",
    "transferencia",
    "pagamento",
    "boleto",
    "depósito",
    "deposito"
  ];


  if (
    termosFinanceiros.some(palavra =>
      textoMinusculo.includes(palavra)
    )
  ) {

    adicionarIndicador(
      "Solicitação financeira",
      20,
      "A mensagem contém termos relacionados a pagamentos ou transferências de dinheiro."
    );

  }


  // ========================================
  // 6. PRÊMIOS
  // ========================================

  const premios = [
    "prêmio",
    "premio",
    "premiação",
    "premiacao",
    "você ganhou",
    "voce ganhou",
    "sorteado"
  ];


  if (
    premios.some(palavra =>
      textoMinusculo.includes(palavra)
    )
  ) {

    adicionarIndicador(
      "Promessa de prêmio",
      15,
      "Promessas inesperadas de prêmios são frequentemente utilizadas para atrair vítimas."
    );

  }


  // ========================================
  // 7. LINKS
  // ========================================

  const regexLinks =
    /https?:\/\/[^\s<>"']+/gi;


  const linksEncontrados =
    texto.match(regexLinks) || [];


  const linksAnalisados =
    linksEncontrados.map(analisarLink);


  if (linksEncontrados.length > 0) {

    adicionarIndicador(
      "Link encontrado",
      5,
      "A mensagem contém um endereço de internet que deve ser verificado antes de ser acessado."
    );

  }


  // Soma o risco dos links
  const riscoLinks =
    linksAnalisados.reduce(
      (total, link) =>
        total + link.pontuacao,
      0
    );


  if (riscoLinks > 0) {

    const pontosLinks =
      Math.min(riscoLinks, 35);

    adicionarIndicador(
      "Características suspeitas no link",
      pontosLinks,
      "Um ou mais links apresentam características que merecem atenção."
    );

  }


  // ========================================
  // RESULTADO
  // ========================================

  pontuacao =
    Math.min(pontuacao, 100);


  let nivelDeRisco;


  if (pontuacao >= 60) {

    nivelDeRisco = "alto";

  } else if (pontuacao >= 25) {

    nivelDeRisco = "médio";

  } else {

    nivelDeRisco = "baixo";

  }

  let analiseIA =
  "A análise por Inteligência Artificial está temporariamente indisponível. " +
  "A análise heurística acima continua válida.";

res.json({
  textoAnalisado: texto,
  pontuacao,
  nivelDeRisco,
  indicadoresEncontrados,
  motivos,
  linksEncontrados,
  linksAnalisados,
  analiseIA
});

});


// ========================================
// INICIAR SERVIDOR
// ========================================
app.get("/api/ia/teste", async (req, res) => {
  try {
    const resposta = await openai.responses.create({
    model: "gpt-5-mini",
      input: "Responda apenas: CyberGuard AI conectado com sucesso."
    });

    res.json({
      mensagem: resposta.output_text
    });
  } catch (erro) {
    console.error("Erro ao conectar com a OpenAI:", erro);

    res.status(500).json({
      erro: "Não foi possível conectar com a IA.",
      detalhes: erro.message
    });
  }
});

app.listen(PORT, () => {

  console.log(
    `CyberGuard AI rodando em http://localhost:${PORT}`
  );

});