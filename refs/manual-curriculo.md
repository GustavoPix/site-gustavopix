# Manual de currículo e LinkedIn para desenvolvedores

Referência usada pelos agentes `curriculo-interview` e `curriculo-qa` (em `.claude/agents/`) e pela homologação do site. Cada regra tem um **porquê** e, quando faz sentido, um **exemplo ruim → bom**.

> Base: pesquisa de novembro de 2026 em estudos de recrutamento (eye tracking da Ladders), material da Gupy e do LinkedIn, guias de recrutadores técnicos e de carreira. A maior parte das fontes é de blogs e ferramentas comerciais; o manual usa só o que se repete entre várias fontes. Lista completa no fim.

---

## 1. Como o currículo é lido de verdade

Um currículo de dev passa por **três leitores**, nesta ordem. Ele precisa funcionar para os três.

| Leitor | O que faz | Tempo | O que ele precisa achar |
|---|---|---|---|
| **ATS / triagem automática** (Gupy, Greenhouse, Lever, Workday) | Extrai o texto, compara com a vaga e ordena os candidatos | — | Cargo, tecnologias e termos da vaga escritos por extenso, em texto selecionável |
| **Recrutador(a)** (muitas vezes não técnico) | Escaneia em F: topo e lado esquerdo | ~7 segundos na primeira passada (Ladders, 2018) | Cargo atual, empresas, datas, senioridade, stack principal, um ou dois números |
| **Gestor(a) técnico** | Lê com calma, procura profundidade e escopo | minutos | Decisões técnicas, escala, responsabilidade, impacto, coerência com a entrevista |

Consequências práticas:

- **Os cargos são o elemento mais olhado.** Devem estar em destaque (negrito), alinhados à esquerda, com datas fáceis de achar.
- **Layout simples vence.** Uma coluna, títulos de seção claros, bastante espaço em branco. Duas colunas, ícones de "nível de habilidade", gráficos e tabelas atrapalham o recrutador e o parser do ATS.
- **A IA da Gupy lê contexto** ("liderei um time" = "fui líder"), mas os termos da vaga continuam pesando na ordenação. Escreva os nomes exatos: "JavaScript", não só "JS"; "Amazon Web Services (AWS)" na primeira menção.
- **PDF com texto selecionável.** Nunca um currículo em imagem.

---

## 2. Estrutura do currículo (ordem recomendada)

1. **Cabeçalho**: nome, cargo-alvo, cidade/UF (ou "Remoto"), e-mail, telefone/WhatsApp, LinkedIn, GitHub, portfólio. Uma linha cada ou uma linha corrida.
2. **Resumo** (3–4 linhas): quem você é, em que é forte, prova de impacto, o que procura.
3. **Experiência** (cronológica inversa, a mais recente no topo). É o coração do currículo.
4. **Competências técnicas**: agrupadas por categoria, sem barras de nível.
5. **Projetos** (opcional para sênior, essencial para júnior): com link.
6. **Formação e certificações**: curso, instituição, ano. Certificações só se forem relevantes para a vaga.
7. **Idiomas**: nível honesto (ex.: "Inglês: leitura técnica fluente, conversação intermediária").

**Por que a experiência vem antes das competências:** quem lê quer ver a tecnologia *usada num contexto*. Uma lista solta de skills no topo não prova nada e atrasa a leitura do que importa.

### Tamanho

- Até ~8 anos de experiência: **1 página**. Sênior com muita coisa relevante: **até 2 páginas**. Nunca mais que isso.
- Experiências com mais de ~10 anos ou sem relação com a vaga: resuma em uma linha ou corte.

### O que NÃO colocar (Brasil)

- Foto, estado civil, idade/data de nascimento, religião, CPF, RG, CNH (a menos que a vaga peça), pretensão salarial (vai no formulário, não no currículo).
- "Objetivo: crescer profissionalmente numa empresa sólida". Substitua pelo resumo.
- Barras/estrelas de nível de habilidade ("PHP ★★★★☆"). Ninguém sabe o que 4 estrelas significam.
- Referências ("disponíveis sob solicitação").
- Tudo que você não sustenta numa entrevista técnica.

---

## 3. Título (headline) do LinkedIn

O headline é o campo de maior peso na busca do LinkedIn Recruiter e aparece em todo lugar (busca, comentários, convites). Limite de 220 caracteres; o ideal é que o essencial caiba nos primeiros ~120, que é o que aparece cortado nas listas.

**Recrutadores buscam cargo + tecnologia.** Ninguém busca "Code Craftsman" ou "Ninja".

### Fórmula

```
[Cargo-alvo] | [Especialidade ou domínio] | [2–4 tecnologias principais] | [prova ou diferencial opcional]
```

### Exemplos

| Ruim | Por quê | Bom |
|---|---|---|
| `Desenvolvedor na Empresa X` | É o padrão gerado pelo LinkedIn; não diz stack nem senioridade | `Desenvolvedor Full Stack Sênior \| PHP · Laravel · Vue \| Portais de alto tráfego` |
| `Apaixonado por tecnologia e inovação 🚀` | Nenhuma palavra que alguém pesquise | `Engenheiro de Software Backend \| Node.js · PostgreSQL · AWS \| Sistemas de pagamento` |
| `Full Stack \| Front \| Back \| Mobile \| DevOps \| Dados \| IA` | Diz tudo, logo não diz nada | `Desenvolvedor Front-end Sênior \| React · TypeScript \| Design systems e acessibilidade` |
| `Buscando oportunidades` | Sinaliza o status, não o valor | `Tech Lead \| Plataformas WordPress em escala \| PHP · AWS · Observabilidade` |
| `Dev` | — | `Senior Full Stack Developer \| PHP · Vue · AWS \| Applied AI for dev teams` (versão em inglês para vagas internacionais) |

Dicas:

- Use o **mesmo cargo** do currículo e do site. Incoerência entre os três é um sinal ruim.
- Se busca vaga internacional, o headline em inglês funciona para os dois públicos.
- "Open to Work" pode ficar **visível só para recrutadores** (sem a moldura verde) nas configurações.

---

## 4. Seção Sobre (About) do LinkedIn e resumo do currículo

O Sobre entra no algoritmo de busca e é onde o recrutador decide se vale abrir o resto. O resumo do currículo é a versão curta (3–4 linhas) do mesmo texto.

### Estrutura em 5 blocos (LinkedIn)

1. **Abertura (1–2 linhas, aparece antes do "ver mais")**: cargo + anos + domínio + o que você resolve. Precisa funcionar sozinha.
2. **Contexto/posicionamento (2–3 linhas)**: em que tipo de problema você é forte e como trabalha.
3. **Provas (2–4 itens)**: conquistas concretas, com números.
4. **Stack**: uma linha por categoria, com as palavras-chave.
5. **Chamada**: o que você procura e como falar com você.

### Exemplo ruim

> Sou um profissional dedicado e apaixonado por tecnologia, sempre em busca de novos desafios. Tenho experiência em diversas linguagens e gosto de trabalhar em equipe. Sou proativo e focado em resultados.

Problemas: nenhum fato verificável, nenhuma palavra-chave útil, todas as frases servem para qualquer pessoa.

### Exemplo bom (modelo)

> Desenvolvedor full stack sênior com 8 anos em produtos web de alto tráfego, hoje responsável pelos portais de notícias financeiras de um grande grupo, com picos de 5 mil usuários simultâneos.
>
> Trabalho do back ao front, com foco em performance, observabilidade e em deixar o código fácil de manter para o time.
>
> Alguns resultados:
> • Padronizei a arquitetura e o pipeline de 5 portais (tema separado da regra de negócio, plugins versionados via Composer, CI/CD).
> • Criei dashboards de qualidade e estabilidade no Datadog usados pelo time no dia a dia.
> • Treinei 3 devs no uso de IA no fluxo de desenvolvimento (GitHub Copilot, agentes, engenharia de prompt).
>
> Stack: PHP, Laravel, WordPress · Vue, JavaScript, HTML/CSS · AWS, Datadog, CI/CD · LLMs aplicados.
>
> Aberto a conversas sobre posições sênior/tech lead em produto. Contato: [e-mail].

### Resumo do currículo (versão curta)

> Desenvolvedor Full Stack Sênior com 8 anos em aplicações web de alto tráfego (PHP, Laravel, WordPress, Vue, AWS). Padronizei a arquitetura e o CI/CD de 5 portais com picos de 5 mil usuários simultâneos e implantei observabilidade com Datadog. Busco posições sênior ou tech lead em times de produto.

Regras:

- Primeira pessoa, sem "eu" em toda frase; frases curtas.
- Nada de adjetivos de autoelogio sem prova ("proativo", "apaixonado", "resiliente"). Mostre com fatos.
- Os números do Sobre devem aparecer também nas experiências (coerência).

---

## 5. Experiências: o que cada uma deve informar

### Cabeçalho de cada experiência

```
Cargo — Empresa (contexto em 3–6 palavras, se a empresa não for óbvia)
Mês/Ano – Mês/Ano · Cidade ou Remoto
```

Exemplo: `Desenvolvedor Full Stack Sênior — BTG Pactual (grupo Empiricus, mídia financeira)` · `ago/2025 – atual · Remoto`

- Se houve **promoção na mesma empresa**, mostre como cargos separados sob a mesma empresa: promoção é um sinal forte.
- Datas com **mês e ano**. Só o ano esconde lacunas e o recrutador desconfia.

### Linha de contexto (opcional, 1 linha)

O que o produto/time faz e a escala: *"Portais de notícias financeiras (5 marcas), ~X milhões de pageviews/mês, time de N devs."*

### Bullets de conquista (3–6 por experiência, mais para as recentes)

Use a **fórmula XYZ** (popularizada por Laszlo Bock, ex-VP de pessoas do Google):

```
Conquistei [X] medido por [Y] fazendo [Z]
```

Na prática, em português: **verbo de ação + o que você fez + como/com o quê + resultado mensurável**.

| Ruim | Bom |
|---|---|
| Responsável pelo desenvolvimento do site. | Desenvolvi a página de apuração das Eleições 2026 (backend ao frontend), que suportou picos de 5 mil usuários simultâneos sem queda. |
| Trabalhei com Datadog. | Criei dashboards e alertas no Datadog que passaram a ser a fonte única de qualidade e estabilidade dos 5 portais. |
| Fiz melhorias de performance. | Reduzi o LCP da home de 4,1 s para 1,8 s com cache de borda e lazy loading, subindo a nota do Core Web Vitals para "bom". |
| Ajudei o time com IA. | Treinei 3 devs no uso de GitHub Copilot com agent skills e instructions, padronizando o uso de IA no time. |
| Participei de reuniões de arquitetura. | Defini a arquitetura de plugins como pacotes Composer versionados, eliminando código duplicado entre 5 portais. |

### Tipos de número que servem como prova

Se não tiver o número exato, use uma **estimativa honesta e defensável** ("~30%", "de horas para minutos") e saiba explicar de onde veio.

- **Escala**: usuários simultâneos, pageviews, requisições/s, volume de dados, nº de sites/serviços.
- **Performance**: tempo de resposta, LCP/Core Web Vitals, tempo de build/deploy, uso de CPU/memória, custo de infra.
- **Qualidade**: incidentes, bugs em produção, cobertura de testes, MTTR, uptime.
- **Produtividade**: tempo de entrega, tempo de onboarding, tarefas automatizadas, horas economizadas.
- **Negócio**: receita, conversão, retenção, tráfego orgânico/SEO, assinantes.
- **Pessoas**: tamanho do time, nº de pessoas mentoradas/treinadas, nº de times impactados.

### Verbos de ação (comece cada bullet com um)

Desenvolvi, Criei, Projetei, Defini, Migrei, Reduzi, Aumentei, Automatizei, Padronizei, Liderei, Treinei, Implantei, Otimizei, Refatorei, Integrei, Lancei, Coordenei, Mentorei.

Evite: "Responsável por", "Auxiliei", "Participei de", "Trabalhei com", "Atuei em" (descrevem tarefa, não resultado).

### Sinais de senioridade (o que o gestor técnico procura)

O que separa pleno de sênior no papel **não é saber programar, é o escopo**.

| Pleno | Sênior | Tech lead / Staff |
|---|---|---|
| Entregou features | Foi dono de um sistema, fluxo, migração ou padrão de qualidade | Definiu direção técnica para vários times |
| Manteve um serviço em produção | Tomou decisões de arquitetura e explica os trade-offs | Influenciou a organização (padrões, plataforma) |
| Começou a fazer code review | Mentorou pessoas, puxou boas práticas | Formou o time, contratou, definiu processo |

- Um cargo "Sênior" sem bullets de escopo **é lido como pleno**.
- Tech lead é **papel** (time + direção), sênior é **nível** (escopo + impacto). Se escrever "tech lead", prove com time e decisões.

### Stack por experiência

Ao fim de cada experiência, uma linha `Stack: PHP, Laravel, Vue, AWS, Datadog`. Ajuda o ATS e mostra **onde** cada tecnologia foi usada.

---

## 6. Competências técnicas

- Agrupe: **Linguagens · Frameworks · Front-end · Infra/Cloud · Dados · Observabilidade · Ferramentas · IA**.
- Coloque primeiro o que a vaga pede e o que você domina. Só liste o que você aguenta numa entrevista técnica.
- Inclua competências de 2026 quando forem reais: integração com LLMs, RAG, agentes, GitHub Copilot/Claude Code no fluxo de trabalho.
- No **LinkedIn**, adicione as mesmas skills no módulo **Competências** (é o campo filtrado pelo Recruiter, não o texto do Sobre). Fixe as 3 mais importantes no topo; 20–30 no total.

---

## 7. Projetos

Para cada projeto: **nome + link + 1 linha do problema + 1 linha do que você fez + stack + resultado** (usuários, downloads, estrelas, uso real).

> **Memocalc** — app de [o que resolve]. Desenvolvi sozinho do design ao deploy; X downloads. Stack: … · [link]

---

## 8. Sinais de alerta (red flags) para o QA

1. Texto genérico que serve para qualquer pessoa ("proativo", "apaixonado", "focado em resultados").
2. Bullets que descrevem tarefa ("responsável por…") em vez de resultado.
3. Nenhum número em toda a experiência.
4. Cargo sênior sem sinais de escopo/decisão.
5. Datas só com ano, lacunas sem explicação, períodos sobrepostos sem contexto.
6. Muitas passagens curtas (< 1 ano) seguidas, sem motivo aparente (contrato, projeto, empresa fechou).
7. Lista de 40 tecnologias, metade sem aparecer em nenhuma experiência.
8. Erros de português/inglês, mistura de idiomas, formatação inconsistente.
9. Mais de 2 páginas; layout em colunas, ícones de nível, foto.
10. Incoerência entre currículo, LinkedIn e site (cargo, datas, números diferentes).
11. Afirmações que a pessoa não consegue explicar em entrevista.

---

## 9. Checklist de aprovação (usado pelo QA)

Cada item vale 1 ponto. **Aprovado: ≥ 18 de 20 e nenhum item bloqueante (★) reprovado.**

**Estrutura e formato**
1. ★ Uma coluna, texto selecionável, títulos de seção claros, cabe em 1–2 páginas.
2. ★ Cabeçalho completo (nome, cargo-alvo, local/remoto, e-mail, LinkedIn, GitHub/portfólio) e sem dados pessoais desnecessários.
3. Ordem: resumo → experiência → competências → projetos → formação → idiomas.
4. Datas com mês/ano, cronologia inversa, sem lacunas inexplicadas.
5. Formatação consistente (datas, pontuação, negrito, separadores) e zero erros de língua.

**Conteúdo**
6. ★ O cargo-alvo é o mesmo no cabeçalho, no resumo, no headline sugerido e no site.
7. Resumo de 3–4 linhas com cargo, anos, domínio, uma prova e o que procura.
8. ★ Toda experiência recente (últimos 5 anos) tem ao menos 3 bullets de conquista, começando com verbo de ação.
9. ★ Pelo menos metade dos bullets das experiências recentes tem número ou escala concreta.
10. Nenhum bullet com "responsável por", "participei de", "auxiliei".
11. Sinais de senioridade compatíveis com o cargo (escopo, decisões, mentoria).
12. Promoções aparecem como progressão.
13. Stack por experiência; competências técnicas agrupadas e todas sustentadas por alguma experiência ou projeto.
14. Projetos com link, problema, papel e resultado.
15. Palavras-chave escritas por extenso e coerentes com as vagas-alvo.

**LinkedIn e coerência**
16. Headline sugerido segue a fórmula e cabe o essencial em ~120 caracteres.
17. Sobre sugerido segue os 5 blocos e a abertura funciona sozinha.
18. Números e datas iguais entre currículo, Sobre e site.
19. Sem adjetivos de autoelogio sem prova.
20. Tudo é defensável em entrevista (nada inflado ou que a pessoa não saiba explicar).

---

## 10. Uso na homologação do site

O agente `curriculo-qa` também revisa o site (modo `site`): lê `public/data/site.json`, `experiencias.json`, `stacks.json` e `projetos.json` e aplica as seções 4, 5, 6, 7 e 8 a eles, nos dois idiomas, mais o item 18 (coerência com o currículo aprovado).

---

## Fontes

- [TheLadders — Eye-tracking study (2018), PDF](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf) e [HR Dive — recruiters look at resumes for 7 seconds](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/)
- [Inc. — Google recruiters and the X-Y-Z formula](https://www.inc.com/bill-murphy-jr/google-recruiters-say-these-5-resume-tips-including-x-y-z-formula-will-improve-your-odds-of-getting-hired-at-google.html) · [Teal — XYZ resume](https://www.tealhq.com/post/xyz-resume) · [Random Recruiter — Google XYZ method](https://randomrecruiter.substack.com/p/transform-your-resume-with-the-google-xyz-method)
- [Gupy — Automação de triagem de currículos](https://www.gupy.io/blog/automacao-triagem-curriculos) · [Gupy — Como funciona a ordenação](https://www.gupy.io/blog-do-emprego/como-funciona-a-ordenacao-da-gupy) · [Sebrae PR — IA no recrutamento e a Gupy](https://sebraepr.com.br/comunidade/artigo/ia-no-recrutamento-seu-curriculo-passa-pelo-filtro-da-gupy)
- [LinkedIn — Recruiter features](https://business.linkedin.com/talent-solutions/recruiter/recruiter-features) · [Best Job Search Apps — How LinkedIn Recruiter search finds you](https://bestjobsearchapps.com/articles/en/how-to-optimize-your-linkedin-profile-for-recruiters)
- [Jobscan — LinkedIn headline examples](https://jobscan.co/blog/impactful-linkedin-headline-examples/) · [Resume Worded — Software engineer headlines](https://resumeworded.com/linkedin-samples/software-engineer-linkedin-headline-examples) · [Random Recruiter — Your headline](https://randomrecruiter.substack.com/p/your-headline-is-the-most-underrated)
- [Resume Worded — Software developer LinkedIn summaries](https://resumeworded.com/linkedin-samples/software-developer-linkedin-summary-examples) · [Jobscan — LinkedIn summary examples](https://www.jobscan.co/blog/linkedin-summary-examples/)
- [techinterview.org — Senior engineer resume guide](https://www.techinterview.org/post/3233474616/senior-engineer-resume/) · [techinterview.org — Mid-level engineer resume guide](https://www.techinterview.org/post/3233474615/midlevel-engineer-resume/) · [GreatFrontEnd — Senior frontend resume](https://www.greatfrontend.com/blog/senior-frontend-developer-resume)
- [Built In — Biggest mistakes techies make on resumes](https://builtin.com/articles/4-career-experts-share-biggest-mistakes-techies-make-their-resumes) · [Recruiter.com — Software engineer resume red flags](https://www.recruiter.com/i/hiring-a-software-engineer-look-out-for-these-resume-red-flags/) · [Index.dev — Tech resume red flags](https://www.index.dev/blog/tech-resume-red-flags-developer-jobs) · [daily.dev — Why inbound applicants fail the first screen](https://daily.dev/blog/why-inbound-applicants-look-great-fail-first-screen/)
- [Jobseeker — Currículo para desenvolvedor](https://www.jobseeker.com/pt/curriculo/exemplos/desenvolvedor) · [Quero Bolsa — Currículo para tecnologia](https://querobolsa.com.br/revista/curriculo-para-tecnologia) · [DIO — Como otimizar seu currículo de dev](https://www.dio.me/es/articles/como-otimizar-seu-curriculo-de-dev-simples-e-rapido-9c5d6fe1c598) · [DIO — Analisei 3 currículos de dev](https://www.dio.me/es/articles/analisei-3-curriculos-de-dev-e-entendi-porque-nao-sao-chamados-para-entrevistas-4332be0be8ef)
- [ATS Verification — Software engineer keywords 2026](https://atsverification.com/keywords/software-engineer/) · [ResumeAdapter — Software engineer resume keywords](https://www.resumeadapter.com/blog/software-engineer-resume-keywords)
