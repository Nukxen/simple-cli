# Simple CLI

Estava estudando como fazer essa integração tão simples onde é possivel utilizar um modelo de IA dentro de um prompt de comandos e apliquei esse conceito neste projeto, criando a estrutura basica pra utilização de qualquer api apartir de uma CLI unificada.

## Implementações

- [x] Implementação basica da conexão em perguntas e respostas com contexto de conversa basica.
  - [x] Criação do conector flexisivel;
  - [x] Implementação da conexão com a IA;
  - [x] Contexto localizado a conversas;
  - [ ] Manejamento das chaves de acordo com disponibilidade;
  - [ ] Tratamento basico de erros;
- [ ] Implementação da visualização de arquivos e navegação pelos diretorios pra incrementação de contexto.

## Como rodar?

Ao clonar o repositorio, adicione suas chaves criando um arquivo .env seguindo esse modelo

```ts
OPENROUTER_KEY = '[SUA-CHAVE]';
OPENROUTER_KEY = '[SUA-CHAVE]'
```

Então rode os seguintes comandos

```bash
pnpm i
pnpm add -g .
```

Agora em quando quiser acessar basta no terminal

```bash
pnpm nuk-cli
```

E então basta conversar com o modelo e ele irá te responder, por enquanto tendo a memoria limitada ao contexto do Chat.
