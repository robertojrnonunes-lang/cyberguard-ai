// =========================================
// ELEMENTOS DA INTERFACE
// =========================================

const botaoAnalisar =
  document.getElementById("analisar");

const botaoLimpar =
  document.getElementById("limpar");

const campoMensagem =
  document.getElementById("mensagem");

const contadorCaracteres =
  document.getElementById("contadorCaracteres");

const scannerCard =
  document.querySelector(".scanner-card");

const scannerStatusTexto =
  document.getElementById("scannerStatusTexto");


const resultado =
  document.getElementById("resultado");

const nivelRisco =
  document.getElementById("nivelRisco");

const listaIndicadores =
  document.getElementById("indicadores");

const pontuacao =
  document.getElementById("pontuacao");

const barraRisco =
  document.getElementById("barraRisco");

const recomendacaoRisco =
  document.getElementById("recomendacaoRisco");

const areaMotivos =
  document.getElementById("motivos");


const secaoLinks =
  document.getElementById("secaoLinks");

const areaLinks =
  document.getElementById("linksAnalisados");


const secaoIA =
  document.getElementById("secaoIA");

const areaIA =
  document.getElementById("analiseIA");


// Guarda o texto original do botão
const textoOriginalBotao =
  botaoAnalisar.textContent;


// =========================================
// CONTADOR DE CARACTERES
// =========================================

campoMensagem.addEventListener("input", () => {

  const quantidade =
    campoMensagem.value.length;

  contadorCaracteres.textContent =
    `${quantidade} / 5000`;

});


// =========================================
// ESCOLHE ÍCONE DO INDICADOR
// =========================================

function escolherIcone(indicador) {

  const nome =
    indicador.toLowerCase();


  if (
    nome.includes("urgência") ||
    nome.includes("urgencia")
  ) {
    return "⚡";
  }


  if (
    nome.includes("senha") ||
    nome.includes("sensível") ||
    nome.includes("sensivel")
  ) {
    return "🔐";
  }


  if (
    nome.includes("bloqueio")
  ) {
    return "🚫";
  }


  if (
    nome.includes("características suspeitas") ||
    nome.includes("caracteristicas suspeitas")
  ) {
    return "🌐";
  }


  if (
    nome.includes("link")
  ) {
    return "🔗";
  }


  if (
    nome.includes("finance") ||
    nome.includes("pagamento") ||
    nome.includes("dinheiro")
  ) {
    return "💳";
  }


  if (
    nome.includes("prêmio") ||
    nome.includes("premio")
  ) {
    return "🎁";
  }


  return "⚠️";

}

// =========================================
// LIMPAR ANÁLISE
// =========================================

botaoLimpar.addEventListener("click", () => {

  // Limpa a mensagem
  campoMensagem.value = "";

  // Reseta contador
  contadorCaracteres.textContent =
    "0 / 5000";


  // Esconde resultado
  resultado.classList.add(
    "escondido"
  );


  // Limpa indicadores
  listaIndicadores.innerHTML = "";

  // Limpa motivos
  areaMotivos.innerHTML = "";

  // Limpa links
  areaLinks.innerHTML = "";

  secaoLinks.classList.add(
    "escondido"
  );


  // Limpa IA
  areaIA.textContent = "";

  secaoIA.classList.add(
    "escondido"
  );


  // Reseta pontuação
  pontuacao.textContent = "0";

  barraRisco.style.width = "0%";


  // Reseta nível
  nivelRisco.textContent = "BAIXO";

  nivelRisco.className = "";


  // Reseta recomendação
  recomendacaoRisco.textContent =
    "Nenhuma recomendação disponível.";


  // Reseta scanner
  scannerCard.classList.remove(
    "analisando"
  );

  scannerStatusTexto.textContent =
    "PRONTO";


  // Volta o cursor para o campo
  campoMensagem.focus();

});

// =========================================
// BOTÃO ANALISAR
// =========================================

botaoAnalisar.addEventListener(
  "click",
  async () => {

    const texto =
      campoMensagem.value.trim();


    // =====================================
    // VERIFICA CAMPO VAZIO
    // =====================================

    if (!texto) {

      alert(
        "Digite ou cole uma mensagem para analisar."
      );

      return;
    }


    // =====================================
    // ATIVA O SCANNER
    // =====================================

    botaoAnalisar.textContent =
      "🛡️ Analisando ameaças...";

    botaoAnalisar.disabled = true;


    scannerCard.classList.add(
      "analisando"
    );

    scannerStatusTexto.textContent =
      "ESCANEANDO...";


    try {

      // =====================================
      // ENVIA PARA A API
      // =====================================

      const resposta =
        await fetch("/analisar", {

          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({
            texto: texto
          })

        });


      const dados =
        await resposta.json();


      if (!resposta.ok) {

        throw new Error(
          dados.erro ||
          "Erro ao analisar a mensagem."
        );

      }


      // =====================================
      // MOSTRA RESULTADO
      // =====================================

      resultado.classList.remove(
        "escondido"
      );


      // =====================================
      // NÍVEL DE RISCO
      // =====================================

      nivelRisco.textContent =
        dados.nivelDeRisco.toUpperCase();

      nivelRisco.className = "";


      if (
        dados.nivelDeRisco === "alto"
      ) {

        nivelRisco.classList.add(
          "risco-alto"
        );


        barraRisco.style.background =
          "linear-gradient(90deg, #ff375f, #ff6b6b)";


        recomendacaoRisco.textContent =
          "Ação recomendada: não interaja com o conteúdo e não acesse os links.";

      }


      else if (
        dados.nivelDeRisco === "médio"
      ) {

        nivelRisco.classList.add(
          "risco-medio"
        );


        barraRisco.style.background =
          "linear-gradient(90deg, #ffb703, #ffd166)";


        recomendacaoRisco.textContent =
          "Ação recomendada: verifique a origem da mensagem antes de prosseguir.";

      }


      else {

        nivelRisco.classList.add(
          "risco-baixo"
        );


        barraRisco.style.background =
          "linear-gradient(90deg, #20c977, #49e58a)";


        recomendacaoRisco.textContent =
          "Poucos sinais suspeitos foram encontrados, mas mantenha atenção.";

      }


      // =====================================
      // PONTUAÇÃO
      // =====================================

      pontuacao.textContent =
        dados.pontuacao;


      barraRisco.style.width =
        `${dados.pontuacao}%`;


      // =====================================
      // INDICADORES
      // =====================================

      listaIndicadores.innerHTML = "";


      if (
        !dados.indicadoresEncontrados ||
        dados.indicadoresEncontrados.length === 0
      ) {

        const item =
          document.createElement("li");


        item.textContent =
          "✅ Nenhum indicador suspeito identificado.";


        listaIndicadores.appendChild(
          item
        );

      }


      else {

        dados.indicadoresEncontrados.forEach(
          (indicador) => {

            const item =
              document.createElement("li");


            const icone =
              escolherIcone(indicador);


            item.textContent =
              `${icone} ${indicador}`;


            listaIndicadores.appendChild(
              item
            );

          }
        );

      }


      // =====================================
      // MOTIVOS
      // =====================================

      areaMotivos.innerHTML = "";


      if (
        !dados.motivos ||
        dados.motivos.length === 0
      ) {

        const mensagemSegura =
          document.createElement("div");


        mensagemSegura.classList.add(
          "motivo"
        );


        const titulo =
          document.createElement("strong");


        titulo.textContent =
          "✅ Nenhum comportamento suspeito relevante";


        const descricao =
          document.createElement("p");


        descricao.textContent =
          "A análise não encontrou sinais suficientes para considerar esta mensagem suspeita.";


        mensagemSegura.appendChild(
          titulo
        );


        mensagemSegura.appendChild(
          descricao
        );


        areaMotivos.appendChild(
          mensagemSegura
        );

      }


      else {

        dados.motivos.forEach(
          (motivo) => {

            const card =
              document.createElement("div");


            card.classList.add(
              "motivo"
            );


            // Ícone

            const icone =
              escolherIcone(
                motivo.indicador
              );


            // Título

            const titulo =
              document.createElement(
                "strong"
              );


            titulo.textContent =
              `${icone} ${motivo.indicador}`;


            // Explicação

            const descricao =
              document.createElement("p");


            descricao.textContent =
              motivo.explicacao;


            // Pontos

            const pontos =
              document.createElement(
                "span"
              );


            pontos.classList.add(
              "pontos"
            );


            pontos.textContent =
              `+${motivo.pontos} pontos de risco`;


            card.appendChild(
              titulo
            );


            card.appendChild(
              descricao
            );


            card.appendChild(
              pontos
            );


            areaMotivos.appendChild(
              card
            );

          }
        );

      }


      // =====================================
      // LINKS ANALISADOS
      // =====================================

      areaLinks.innerHTML = "";


      if (
        dados.linksAnalisados &&
        dados.linksAnalisados.length > 0
      ) {

        secaoLinks.classList.remove(
          "escondido"
        );


        dados.linksAnalisados.forEach(
          (link) => {

            const card =
              document.createElement(
                "div"
              );


            card.classList.add(
              "link-card"
            );


            // URL

            const endereco =
              document.createElement(
                "div"
              );


            endereco.classList.add(
              "link-url"
            );


            endereco.textContent =
              link.link;


            // Domínio

            const dominio =
              document.createElement(
                "p"
              );


            dominio.textContent =
              `Domínio: ${link.dominio}`;


            // Risco

            const risco =
              document.createElement(
                "strong"
              );


            risco.textContent =
              `Risco do link: ${link.pontuacao}/50`;


            card.appendChild(
              endereco
            );


            card.appendChild(
              dominio
            );


            card.appendChild(
              risco
            );


            // =================================
            // ALERTAS DO LINK
            // =================================

            if (
              !link.alertas ||
              link.alertas.length === 0
            ) {

              const seguro =
                document.createElement(
                  "p"
                );


              seguro.classList.add(
                "link-seguro"
              );


              seguro.textContent =
                "✅ Nenhuma característica suspeita óbvia encontrada.";


              card.appendChild(
                seguro
              );

            }


            else {

              const lista =
                document.createElement(
                  "ul"
                );


              link.alertas.forEach(
                (alerta) => {

                  const item =
                    document.createElement(
                      "li"
                    );


                  item.textContent =
                    `⚠️ ${alerta}`;


                  lista.appendChild(
                    item
                  );

                }
              );


              card.appendChild(
                lista
              );

            }


            areaLinks.appendChild(
              card
            );

          }
        );

      }


      else {

        secaoLinks.classList.add(
          "escondido"
        );

      }


      // =====================================
      // INTELIGÊNCIA ARTIFICIAL
      // =====================================

      if (
        dados.analiseIA
      ) {

        secaoIA.classList.remove(
          "escondido"
        );


        areaIA.textContent =
          dados.analiseIA;

      }


      else {

        secaoIA.classList.add(
          "escondido"
        );


        areaIA.textContent = "";

      }


      // =====================================
      // DESCE ATÉ O RESULTADO
      // =====================================

      resultado.scrollIntoView({

        behavior: "smooth",

        block: "start"

      });

    }


    catch (erro) {

      alert(
        "Erro: " + erro.message
      );


      console.error(
        "Erro completo:",
        erro
      );

    }


    finally {

      // =====================================
      // DESATIVA O SCANNER
      // =====================================

      botaoAnalisar.textContent =
        textoOriginalBotao;


      botaoAnalisar.disabled =
        false;


      scannerCard.classList.remove(
        "analisando"
      );


      scannerStatusTexto.textContent =
        "PRONTO";

    }

  }
);