---
name: curriculo
description: Loop de refinamento do currículo entre a pessoa, o agente curriculo-interview e o agente curriculo-qa (pessoa → interview → qa → interview → pessoa) até a pessoa mandar parar ou o QA aprovar. Com o argumento "site", roda o QA na homologação dos textos do portfólio.
---

# /curriculo

Você (sessão principal) é o **orquestrador**. Os agentes não falam com a pessoa: você repassa as perguntas e grava as respostas.

Pasta de trabalho, fora do projeto: `C:\Users\gusta\Projects\curriculo\` (crie se não existir, com `entrevista.md` vazio contendo `# Entrevista`).
Manual: `refs/manual-curriculo.md`.

## Loop

```
pessoa ──respostas──▶ interview(montar) ──HTML──▶ qa(curriculo) ──parecer──▶ interview(revisar) ──pontos + perguntas──▶ pessoa
```

1. **Início.** Se `entrevista.md` não tiver nenhuma rodada, chame `curriculo-interview` no modo `perguntas` e mostre a resposta dele à pessoa, sem resumir. Pare e espere.
2. **Pessoa respondeu.** Anexe a `entrevista.md`, sob `## Rodada N`, cada pergunta seguida da resposta com as palavras da pessoa (não reescreva). Depois:
   - Se o último STATUS do interview foi `CONTINUAR` vindo do modo `perguntas` e ainda faltar o básico, chame `perguntas` de novo e volte à pessoa.
   - Senão, chame `curriculo-interview` no modo `montar`, depois `curriculo-qa` no modo `curriculo`, depois `curriculo-interview` no modo `revisar`.
3. **Volta para a pessoa.** Mostre a saída do `revisar` sem resumir, mais o caminho `C:\Users\gusta\Projects\curriculo\curriculo.html` para ela abrir. Pare e espere.
4. **Fim.** O loop termina quando:
   - o `revisar` devolver `STATUS: APROVADO` (o QA aprovou e não há perguntas), ou
   - a pessoa disser para parar.
   Ao terminar, diga a nota final, o caminho do HTML e sugira `/curriculo site` para homologar o portfólio.

Chame os agentes em sequência (cada um depende do anterior), com prompts curtos: o modo, o número da rodada e "leia os arquivos da pasta de trabalho". Eles não guardam memória entre chamadas.

Se a pessoa pedir um ajuste direto ("troca o título para X"), registre em `entrevista.md` como resposta e siga o passo 2.

## `/curriculo site`

Chame `curriculo-qa` no modo `site`. Mostre o parecer à pessoa e pergunte se deve aplicar os ajustes nos JSON de `public/data/`. Só edite os JSON com o sim dela; depois rode o QA `site` de novo, até aprovar ou ela mandar parar.
