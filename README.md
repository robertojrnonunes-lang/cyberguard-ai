# 🛡️ CyberGuard AI

Aplicação web desenvolvida para realizar análise heurística de mensagens e URLs potencialmente suspeitas, com foco na identificação de sinais relacionados a phishing e engenharia social.

O projeto foi desenvolvido como forma de aplicar conhecimentos de desenvolvimento web, APIs REST e segurança da informação.

---

## 🚀 Funcionalidades

- 🔎 Análise de mensagens suspeitas
- 🛡️ Identificação de possíveis sinais de phishing
- ⚠️ Detecção de linguagem de urgência
- 🔐 Identificação de solicitações de informações sensíveis
- 💰 Detecção de solicitações financeiras
- 🎁 Identificação de falsas premiações
- 🔗 Detecção de URLs presentes nas mensagens
- 🌐 Análise estrutural de URLs
- 🚨 Detecção de links HTTP sem HTTPS
- 📍 Identificação de endereços IP utilizados como domínio
- 🔗 Identificação de links encurtados
- 🌍 Análise de subdomínios
- 📊 Sistema de pontuação de risco de 0 a 100
- 🟢 Classificação de risco baixo
- 🟡 Classificação de risco médio
- 🔴 Classificação de risco alto
- 📝 Explicação dos indicadores encontrados

---

## 🧠 Como funciona

O CyberGuard AI utiliza um sistema de análise baseado em regras heurísticas.

Ao receber uma mensagem, a aplicação procura padrões frequentemente encontrados em tentativas de phishing e engenharia social.

Cada indicador possui uma pontuação de risco.

Exemplo:

```text
Linguagem de urgência             +15
Solicitação de senha              +25
Ameaça de bloqueio                +20
Incentivo para acessar link       +15

A pontuação final é utilizada para classificar a mensagem como:

```text
0 - 24   → Risco baixo
25 - 59  → Risco médio
60 - 100 → Risco alto

🔗 Análise de URLs

Quando uma mensagem contém uma URL, o CyberGuard também analisa algumas características do endereço.

Atualmente são verificados fatores como:

Uso de HTTP em vez de HTTPS
Uso de endereço IP no lugar de domínio
Serviços de encurtamento de URL
Quantidade incomum de subdomínios
Palavras suspeitas no domínio
Domínios excessivamente longos
Uso de Punycode
Presença do caractere @
💻 Tecnologias utilizadas
Back-end
Node.js
Express.js
JavaScript
API REST
Front-end
HTML5
CSS3
JavaScript
Ferramentas
Git
GitHub
Visual Studio Code
npm

⚙️ Como executar o projeto

Clone o repositório:

git clone https://github.com/robertojrnonunes-lang/cyberguard-ai.git

Entre na pasta:

cd cyberguard-ai

Instale as dependências:

npm install

Inicie o servidor:

node server.js

Depois acesse:

http://localhost:3000
⚠️ Aviso

O CyberGuard utiliza análise heurística.

A pontuação apresentada pela aplicação não comprova que determinado conteúdo seja malicioso ou seguro.

O sistema deve ser utilizado como ferramenta educacional e auxiliar de análise.

🗺️ Próximas melhorias
Integração com Inteligência Artificial
Análise mais avançada de URLs
Melhorias no sistema de pontuação
Histórico de análises
Interface responsiva aprimorada
Deploy público da aplicação
Testes automatizados
🎓 Objetivo do projeto

Este projeto foi desenvolvido com foco no aprendizado e aplicação prática de conceitos relacionados a desenvolvimento de software, APIs REST, JavaScript, Node.js, segurança da informação, phishing, engenharia social, Git e GitHub.

👨‍💻 Autor

Desenvolvido por Jhuan Roberto.