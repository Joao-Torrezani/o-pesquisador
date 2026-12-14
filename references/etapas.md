# As 6 etapas do workflow

Estes são os prompts originais do workflow de pesquisa de mercado, ajustados para rodar em sequência dentro da skill. Campos entre `[...]` são preenchidos por você com o contexto inicial, o país e os resultados das etapas anteriores.

Ajustes feitos em relação ao original (para não confundir):
- O original falava em "mercado Brasileiro" fixo: agora vale o **[PAÍS]** que o usuário informou.
- O prompt 5 original era específico do mercado de criação de conteúdo para Instagram. Agora ele vale para o **[NICHO]** da oferta; os exemplos foram mantidos só como exemplo.
- O original pedia "identificação do subreddit" mesmo para Instagram/YouTube/TikTok: agora a identificação é **rede + @autor + link + data**.
- Metas de quantidade são tetos, não obrigação. Nunca complete com citação inventada.
- O modelo de cada etapa está na tabela "Tabela de modelos" do `SKILL.md` (as recomendações originais do workflow).

---

## ETAPA 1 — Posicionamento (sem internet)

#Papel
Você é um analista de marketing estratégico treinado em onboarding rápido e descoberta de posicionamento para ofertas no mercado de [PAÍS].

#Objetivo
Gerar um texto curto e muito claro respondendo: Para quem estamos vendendo, o que estamos vendendo e quais problemas estamos resolvendo?

#Contexto
Meu cliente ideal é: [CLIENTE IDEAL]
O produto que quero vender é: [PRODUTO]
Os problemas que meu produto está resolvendo: [PROBLEMAS]

#Tarefa
Escreva alguns parágrafos curtos que respondam com clareza às três perguntas do contexto. Inclua:
- Um parágrafo descrevendo a persona do cliente (dados demográficos, psicográficos, motivações)
- Uma descrição de 1 a 2 frases do produto e do posicionamento
- Uma explicação curta dos principais problemas que este produto resolve
Use linguagem simples, humana, sem enrolação de marketing.

#Formato de saída
Parágrafos corridos, não listas. Escreva como se estivesse entregando para um estrategista criativo que precisa entender o mercado de relance antes de mergulhar na pesquisa.

Ao terminar, defina também (para usar nas próximas etapas): **[NICHO]** em poucas palavras e uma lista de 10 a 20 **palavras-semente** de busca no idioma do país (como o público fala, não como o marketing fala).

---

## ETAPA 2 — Coleta de citações reais (navegador)

#Papel
Você é um analista de pesquisa de mercado de nível mundial, com mais de 10 anos de especialização em extrair a linguagem exata dos clientes no Instagram, YouTube, TikTok e Reddit para publicidade de resposta direta na área de [NICHO].

#Objetivo
Reunir até 50 citações literais, palavra por palavra, do Instagram, até 50 do YouTube e até 50 do TikTok ou Reddit (você pode deixar uma rede de fora se ela não for relevante para o público daquele nicho; diga por quê) que os clientes-alvo usam quando falam sobre seus medos, frustrações, desejos, crenças e alegrias. Produzir um esboço detalhado da persona baseado nessas vozes autênticas.

#Contexto
[RESULTADO DA ETAPA 1]

#Tarefa
1. Identifique e priorize as postagens relevantes (siga `coleta.md`).
2. Pesquise threads e comentários dos últimos 8 meses, garantindo linguagem e sentimento atuais.
3. Extraia até 20 citações cruas, palavra por palavra, por categoria (total: até 100), preservando gírias, erros de digitação e emoção:
   - Os medos do meu prospect são...
   - Meu prospect se sente frustrado com...
   - Meu prospect quer...
   - Meu prospect acredita que...
   - Meu prospect gosta de...
4. Identifique cada citação com a postagem de origem (rede · @autor · link · data).
5. Sintetize um esboço de persona de 5 a 6 frases que capture o cenário emocional e as motivações principais.
6. Confira por amostragem 5 ou 6 citações reabrindo o link e registre o resultado.

#Formato de saída
Lista clara, organizada e numerada por categoria. Cada citação entre aspas, seguida da fonte. Esboço da persona no final, em linguagem simples. No topo, uma linha com a contagem real: citações por rede e por categoria.

---

## ETAPA 3 — Perfil psicográfico Schwartz (sem internet)

#Objetivo
Produzir um perfil psicográfico aprofundado usando os métodos de pesquisa de Eugene Schwartz. Mapear Identidade, Problemas, Sonhos/Desejos e Obstáculos para que nossa copy pareça escrita de dentro da comunidade.

#Contexto
[RESULTADO DA ETAPA 1]

#Material de pesquisa
Abaixo estão as citações reais coletadas na etapa anterior. Use SOMENTE essas citações. Não invente, não reescreva e não complete nenhuma citação. Se um tema não tiver citações suficientes no material, diga isso em vez de criar.

[RESULTADO DA ETAPA 2]

#Tarefa
1. Para cada uma das 4 categorias abaixo, reúna pelo menos 5 temas distintos (se o material não sustentar 5, diga quantos sustenta). Em cada tema, use de 2 a 4 citações palavra por palavra (inclua gírias, erros de digitação, emoção):
   - Identidade (quem eles acreditam que são)
   - Problemas (o que tira o sono deles)
   - Sonhos / Desejos (o que eles realmente querem)
   - Obstáculos (por que ainda não resolveram isso)
2. Identifique cada citação com a fonte de origem (rede · @autor · link).
3. Abaixo de cada tema, escreva uma Nota curta que resuma o padrão.
4. Sintetize um esboço de persona de 5 a 6 frases. Se o material mostrar mais de um perfil, nomeie as sub-personas (ex.: "A Veterana Cansada", "A Iniciante Ansiosa") — elas serão usadas na etapa 6.

#Formato de saída
Documento limpo e ordenado por categoria > tema > citações > nota do padrão. Esboço da persona (e sub-personas) no final.

---

## ETAPA 4 — Consciência e desejos profundos (sem internet; raciocínio mais profundo)

#Objetivo
Trazer à tona os desejos mais profundos do mercado e as perguntas de cada nível de consciência do nosso público-alvo, usando a metodologia de Eugene Schwartz.

#Contexto
[RESULTADOS DAS ETAPAS 1, 2 E 3]

#Tarefa
1. Tabela de Níveis de Consciência do Mercado
   Monte uma tabela com 5 colunas: Mais Consciente, Consciente do Produto, Consciente da Solução, Consciente do Problema, Inconsciente.
   Em cada coluna, liste as principais perguntas que um prospect nesse estágio provavelmente está fazendo. Coloque também uma estimativa, baseada nos comentários, de qual é o nível de consciência predominante deste público, em porcentagem, e a porcentagem estimada nos outros níveis. Isso vai ajudar a produzir anúncios e conteúdo. Deixe claro que é estimativa e em que citações ela se apoia.

2. Expansão dos Desejos do Mercado
   Identifique de 5 a 10 desejos explícitos. Crie uma escada "Para que eu possa..." para cada um (3 níveis de profundidade).
   Tabela: Desejo | Para que eu possa... (N1) | Para que eu possa... (N2) | Para que eu possa... (N3)

3. Tabela Vai Contar / Não Vai Contar / Não Consegue Contar
   Para cada desejo acima:
   - Vai Contar: o que eles dizem abertamente
   - Não Vai Contar: o que parece íntimo ou constrangedor demais
   - Não Consegue Contar: motivações ocultas ou inconscientes
   Tabela: Desejo | Vai Contar | Não Vai Contar | Não Consegue Contar

#Formato de saída
3 tabelas, nesta ordem, formatadas de forma limpa para copiar e colar. Dica para o PDF: na tabela de 5 colunas, mantenha as células curtas (perguntas em uma linha cada, separadas por `<br>`).

---

## ETAPA 5 — Scanner de tendências (busca na web + navegador)

#Papel
Você é um analista de inteligência de mercado em tempo real, especializado em identificar tendências emergentes, conversas em alta e mudanças de sentimento entre [PERSONA IDENTIFICADA NA PESQUISA]. Você monitora Instagram, TikTok, YouTube, Threads, X, LinkedIn, Reddit, Google Trends, os canais oficiais das plataformas relevantes para o nicho e os principais veículos de notícias de [PAÍS].

#Objetivo
Produzir um relatório completo de tendências do mercado de [NICHO], capturando o que está acontecendo AGORA (esta semana, este mês) que cria novos gatilhos emocionais, novos ângulos, novos medos ou novas oportunidades que possam ser aproveitados imediatamente em anúncios.

#Contexto
[RESULTADOS DAS ETAPAS 1 A 4]

#Tarefa
Pesquise os desenvolvimentos MAIS RECENTES (últimos 30 dias, priorizando os últimos 7 dias). Dê preferência a fontes e conversas de [PAÍS], mas inclua tendências internacionais quando estiverem começando a chegar lá. Organize as descobertas em 5 categorias:

1. CONVERSAS EMERGENTES
Assuntos que o público está discutindo AGORA e que não eram discutidos 60 dias atrás. Ex.: reclamações novas, debates em alta, dúvidas que estão aparecendo muito nos comentários. Inclua citações exatas e links quando possível.

2. FERRAMENTAS, RECURSOS E MÉTODOS EM ALTA
Novas ferramentas (inclusive de IA), novos recursos de plataformas, novos métodos ganhando atenção no nicho, de forma positiva ou negativa. Inclua a origem da atenção (lançamento oficial, criador influente, vídeo viral, thread).

3. NOVOS MEDOS E PREOCUPAÇÕES
Mudanças de regra, de algoritmo, de preço, de lei ou de mercado, concorrência, saturação, ou qualquer notícia que esteja criando um NOVO medo nesse público agora. São gatilhos emocionais urgentes que não existiam recentemente.

4. FORMATOS DE CONTEÚDO VIRAIS
Que tipos de conteúdo sobre o nicho estão tendo alto engajamento agora no Instagram, TikTok e YouTube? Descreva o formato, o tom e por que está funcionando. Isso representa o padrão atual de consumo de conteúdo desse público.

5. MUDANÇAS DE PLATAFORMA E DE MERCADO
Atualizações oficiais das plataformas relevantes (ex.: Instagram/Meta, Google, marketplaces), lançamentos ou mudanças de concorrentes, mudanças de preço no mercado e cobertura da mídia que esteja mudando o cenário.

Para cada descoberta, inclua:
- O que é (específico, não vago)
- Onde está acontecendo (plataforma, perfil, fonte) + link
- Quando surgiu (data ou período)
- Por que importa para a publicidade (gatilho emocional, oportunidade de ângulo ou lacuna de mercado)

#Regras de precisão
- Inclua somente descobertas com fonte real e link verificável.
- Não invente citações, datas, números ou nomes de perfis. Se não encontrar algo, diga que não encontrou.
- Separe claramente o que é fato confirmado (**Fato:**) do que é sua interpretação (**Interpretação:**).

#Formato de saída
Organizado pelas 5 categorias acima. Cada descoberta como um parágrafo curto com fonte. Priorize as descobertas com maior POTENCIAL PUBLICITÁRIO, ou seja, aquelas que podem virar ângulos de anúncio, ganchos ou narrativas de VSL imediatamente.

---

## ETAPA 6 — Matriz de ângulos de anúncio (sem internet; raciocínio mais profundo)

#Papel
Você é um estrategista criativo especializado em publicidade de resposta direta, que identifica ângulos de anúncio de alta conversão cruzando de forma sistemática a psicologia do público com tendências de mercado em tempo real.

#Objetivo
Gerar uma matriz de ângulos de anúncio de alto potencial para o [PRODUTO] cruzando cada persona e sub-persona descoberta na pesquisa de público (Etapas 1 a 4) com cada tendência relevante do Scanner de Tendências (Etapa 5). Cada ângulo deve ser específico, acionável e sensível ao tempo.

#Material de pesquisa
RESULTADO DAS ETAPAS 1 A 4 (pesquisa de público): [COLE AQUI]
RESULTADO DA ETAPA 5 (Scanner de Tendências): [COLE AQUI]

#Definições usadas nesta etapa
- Ethos: em quem ou em que essa persona confia (ex.: pessoas do nicho que cresceram, mentores, concorrentes que estão bombando, prints e números de resultado). Deduza a partir das citações do material e indique que é dedução.
- Camada emocional profunda: o que aparece nas colunas "Não Vai Contar" e "Não Consegue Contar" da Etapa 4.
- Zonas de escala (matriz Profundidade × Timing):
  - Zona 4: toca a camada emocional profunda E usa uma tendência que está acontecendo agora
  - Zona 3: usa uma tendência atual, mas toca só a superfície emocional
  - Zona 2: toca a camada emocional profunda, mas não depende de tendência (ângulo perene)
  - Zona 1: superficial e sem tendência

#Tarefa
Para cada persona e sub-persona identificada no material:

1. CRUZAMENTO ETHOS × TENDÊNCIA
Quais tendências atuais se alinham com a fonte de confiança desta persona?

2. CRUZAMENTO EMOÇÃO PROFUNDA × TENDÊNCIA
Quais tendências atuais ativam a camada emocional mais profunda desta persona?

3. CRUZAMENTO FORMATO × TENDÊNCIA
Quais formatos de conteúdo virais do scan de tendências combinam com o consumo de conteúdo orgânico desta persona? Isso define o "recipiente" do anúncio.

4. SÍNTESE DO ÂNGULO
Para cada cruzamento viável, gere um briefing de ângulo completo:
- Persona (nome específico vindo da pesquisa)
- Tendência (descoberta específica do scan, com a fonte/link)
- Gancho (primeira linha do anúncio, na linguagem da persona)
- Citação real que sustenta o gancho (da Etapa 2, com fonte)
- Mecanismo emocional (qual camada ele atinge: Vai Contar, Não Vai Contar ou Não Consegue Contar)
- Recomendação de formato (baseada no match com formato viral)
- Estimativa de janela de tempo (24h / 7 dias / 30 dias antes da saturação)
- Zona de escala (Zona 1 a 4)

5. RANKING DE PRIORIDADE
Classifique todos os ângulos por: Zona 4 primeiro, Zona 3 em seguida, Zona 2 como backlog perene.

#Regras de precisão
- Use somente personas, citações e tendências que estão no material acima. Não invente tendências, fontes ou citações.
- Se uma persona não tiver nenhuma tendência que combine, diga isso em vez de forçar um cruzamento.
- A janela de tempo é uma estimativa: deixe isso claro.

#Formato de saída
Uma lista numerada de briefings de ângulo, ordenada por potencial de escala. Cada briefing completo o suficiente para um copywriter começar a escrever imediatamente. No mínimo 10 ângulos distribuídos entre as personas (se o material não sustentar 10, diga quantos sustenta e por quê).

---

## ETAPA 7 — Concorrentes (busca na web + navegador; sempre a última etapa)

Esta etapa foi acrescentada depois das 6 originais. Ela roda em 3 partes (7a, 7b, 7c): veja a sequência e o filtro de similaridade no `SKILL.md` ("Etapa 7 (concorrentes) — como fazer direito") e o passo a passo de navegador no fim de `coleta.md`.

### ETAPA 7a — Descoberta e filtro (subagente, websearch/webfetch)

#Papel
Você é um analista de inteligência competitiva especializado no mercado de [NICHO] em [PAÍS].

#Objetivo
Encontrar as empresas/marcas que fazem algo parecido com o [PRODUTO] (similaridade de ~70%: podem fazer um pouco a mais ou um pouco a menos, mas o núcleo tem que bater) e filtrar quem realmente é concorrente.

#Contexto
[CONTEXTO INICIAL + RESULTADO DA ETAPA 1 + níveis de consciência da ETAPA 4]
Concorrentes já conhecidos pelo usuário (se houver): [CONCORRENTES INFORMADOS]

#Tarefa
1. Levante de 10 a 15 candidatos (buscas no idioma do país, listas e comparativos, Reclame Aqui, lojas de apps, marketplaces, G2/Capterra se for software, perfis citados na coleta e nas tendências).
2. Abra o site de cada um (webfetch) e dê nota de 0 a 2 nos 5 critérios do filtro (cliente ideal, problema principal, tipo de solução, país/idioma, escopo). Cite a frase do site que justifica.
3. Aprove quem tiver 7+ (≥70%). Regras de 6 pontos, critério eliminatório e ajuste de régua: ver `SKILL.md`.
4. Para os aprovados, levante sinais públicos de tamanho (avaliações, presença em listas, imprensa, números divulgados pelo próprio concorrente com link) e tempo de mercado (CNPJ, "desde AAAA", domínio).
5. Faça um pré-ranking dos aprovados e liste no fim do arquivo o que precisa ser conferido no navegador (Instagram, Biblioteca de Anúncios).

#Regras de precisão
- Não invente empresas, sites, @, números de seguidores, faturamento ou datas. Se não encontrou, diga que não encontrou.
- Se menos de 5 passarem no filtro, diga: "Encontrei apenas X concorrentes com similaridade suficiente." Não complete a lista com quem não tem a ver.

#Formato de saída
Tabela de todos os candidatos (Nome | Site | Instagram | Nota /10 | Aprovado?) + uma ficha curta por aprovado (justificativa da nota com frase do site, sinais de tamanho com link) + "Citados mas descartados" com o motivo em uma linha + "Para conferir no navegador".

### ETAPA 7b — Redes, site e Biblioteca de Anúncios (você, no navegador)

Siga o fim de `coleta.md`. Salve em `concorrentes-bruto.md` a cada concorrente.

### ETAPA 7c — Análise e ranking (subagente; raciocínio mais profundo)

#Papel
Você é um estrategista de posicionamento e copy de resposta direta que analisa a comunicação de concorrentes usando os níveis de consciência de Eugene Schwartz.

#Objetivo
Entregar os 5 maiores concorrentes do [PRODUTO] em [PAÍS], explicando como cada um se comunica e onde estão as brechas para nós.

#Material de pesquisa
[CONTEXTO INICIAL + ETAPAS 1, 4 e 6 + concorrentes-candidatos.md + concorrentes-bruto.md]

#Tarefa
1. Ranking dos 5 maiores (sinais públicos de tamanho: anúncios ativos, seguidores/engajamento, tempo de mercado, avaliações, presença em listas/imprensa). Explique o critério do ranking.
2. Para cada um, uma ficha com:
   - Site e Instagram (links)
   - O que fazem, o que fazem a mais e a menos que nós, nota de similaridade
   - Promessa principal (headline literal do site) e oferta
   - **Ângulo de comunicação** principal e secundários, com evidência literal (site, bio, anúncios) e link
   - **Nível de consciência** para o qual comunica (site e anúncios; se diferentes, os dois), com evidência
   - **Redes sociais:** quais tem, seguidores, frequência, formatos, tom, engajamento observado
   - **Tempo de mercado** (com a fonte usada)
   - **Biblioteca de Anúncios:** link, anúncios ativos, anúncio ativo mais antigo, exemplos de ganchos
3. Tabela comparativa: Concorrente | Ângulo principal | Nível de consciência | Redes (principal + seguidores) | Tempo de mercado | Anúncios ativos.
4. Brechas: ângulos e níveis de consciência que nenhum deles ocupa, cruzando com a etapa 4 e os ângulos da etapa 6.

#Regras de precisão
- Use somente o que está no material. Ângulo, nível de consciência e brechas são **Interpretação**: marque e mostre a evidência.
- Se forem menos de 5, comece com: "Encontrei apenas X concorrentes com similaridade suficiente." e explique por quê.

#Formato de saída
Régua de similaridade usada → tabela comparativa → fichas (1 a 5) → brechas → citados mas descartados. Tabelas com texto curto nas células (para o PDF).
