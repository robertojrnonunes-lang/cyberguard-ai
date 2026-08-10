const botaoAnalisar = document.getElementById("analisar");
const campoMensagem = document.getElementById("mensagem");

const resultado = document.getElementById("resultado");
const nivelRisco = document.getElementById("nivelRisco");
const listaIndicadores = document.getElementById("indicadores");

const pontuacao = document.getElementById("pontuacao");
const barraRisco = document.getElementById("barraRisco");
const areaMotivos = document.getElementById("motivos");
const secaoLinks =
  document.getElementById("secaoLinks");

const areaLinks =
  document.getElementById("linksAnalisados");

botaoAnalisar.addEventListener("click", async () => {

  const texto = campoMensagem.value.trim();

  // Impede análise de campo vazio
  if (!texto) {
    alert("Digite ou cole uma mensagem para analisar.");
    return;
  }

  // Muda o botão enquanto o servidor analisa
  botaoAnalisar.textContent = "Analisando...";
  botaoAnalisar.disabled = true;

  try {

    // Envia a mensagem para nossa API
    const resposta = await fetch("/analisar", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        texto: texto
      })

    });


    // Converte a resposta da API para JavaScript
    const dados = await resposta.json();


    // Caso a API retorne algum erro
    if (!resposta.ok) {
      throw new Error(dados.erro || "Erro ao analisar a mensagem.");
    }


    // Mostra a área de resultado
    resultado.classList.remove("escondido");


    // -----------------------------
    // NÍVEL DE RISCO
    // -----------------------------

    nivelRisco.textContent =
      dados.nivelDeRisco.toUpperCase();

    nivelRisco.className = "";


    if (dados.nivelDeRisco === "alto") {

      nivelRisco.classList.add("risco-alto");

      barraRisco.style.background = "#ff5c5c";

    } else if (dados.nivelDeRisco === "médio") {

      nivelRisco.classList.add("risco-medio");

      barraRisco.style.background = "#ffd166";

    } else {

      nivelRisco.classList.add("risco-baixo");

      barraRisco.style.background = "#45df81";

    }


    // -----------------------------
    // PONTUAÇÃO
    // -----------------------------

    pontuacao.textContent =
      `${dados.pontuacao}/100`;

    barraRisco.style.width =
      `${dados.pontuacao}%`;


    // -----------------------------
    // INDICADORES
    // -----------------------------

    listaIndicadores.innerHTML = "";


    if (dados.indicadoresEncontrados.length === 0) {

      const item = document.createElement("li");

      item.textContent =
        "Nenhum indicador suspeito identificado.";

      listaIndicadores.appendChild(item);

    } else {

      dados.indicadoresEncontrados.forEach((indicador) => {

        const item = document.createElement("li");

        item.textContent = indicador;

        listaIndicadores.appendChild(item);

      });

    }


    // -----------------------------
    // MOTIVOS
    // -----------------------------

    areaMotivos.innerHTML = "";


    if (dados.motivos.length === 0) {

      const mensagemSegura = document.createElement("div");

      mensagemSegura.classList.add("motivo");

      const titulo = document.createElement("strong");

      titulo.textContent =
        "Nenhum comportamento suspeito relevante";

      const descricao = document.createElement("p");

      descricao.textContent =
        "A análise não encontrou sinais suficientes para considerar esta mensagem suspeita.";

      mensagemSegura.appendChild(titulo);
      mensagemSegura.appendChild(descricao);

      areaMotivos.appendChild(mensagemSegura);

    } else {

      dados.motivos.forEach((motivo) => {

        const card = document.createElement("div");

        card.classList.add("motivo");


        const titulo = document.createElement("strong");

        titulo.textContent =
          motivo.indicador;


        const descricao = document.createElement("p");

        descricao.textContent =
          motivo.explicacao;


        const pontos = document.createElement("span");

        pontos.classList.add("pontos");

        pontos.textContent =
          `+${motivo.pontos} pontos de risco`;


        card.appendChild(titulo);

        card.appendChild(descricao);

        card.appendChild(pontos);


        areaMotivos.appendChild(card);

      });

    }
// -----------------------------
// LINKS
// -----------------------------

areaLinks.innerHTML = "";


if (
  dados.linksAnalisados &&
  dados.linksAnalisados.length > 0
) {

  secaoLinks.classList.remove("escondido");


  dados.linksAnalisados.forEach((link) => {

    const card =
      document.createElement("div");

    card.classList.add("link-card");


    const endereco =
      document.createElement("div");

    endereco.classList.add("link-url");

    endereco.textContent =
      link.link;


    const dominio =
      document.createElement("p");

    dominio.textContent =
      `Domínio: ${link.dominio}`;


    const risco =
      document.createElement("strong");

    risco.textContent =
      `Risco do link: ${link.pontuacao}/50`;


    card.appendChild(endereco);
    card.appendChild(dominio);
    card.appendChild(risco);


    if (link.alertas.length === 0) {

      const seguro =
        document.createElement("p");

      seguro.classList.add("link-seguro");

      seguro.textContent =
        "Nenhuma característica suspeita óbvia encontrada.";

      card.appendChild(seguro);

    } else {

      const lista =
        document.createElement("ul");


      link.alertas.forEach((alerta) => {

        const item =
          document.createElement("li");

        item.textContent = alerta;

        lista.appendChild(item);

      });


      card.appendChild(lista);

    }


    areaLinks.appendChild(card);

  });


} else {

  secaoLinks.classList.add("escondido");

}

    // Faz a página descer até o resultado
    resultado.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

} catch (erro) {

  alert(
    "Erro: " + erro.message
  );

  console.error("Erro completo:", erro);

}
});