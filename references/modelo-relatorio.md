# Modelo do relatório final

O arquivo `Pesquisa de mercado - <Produto>.md` segue esta estrutura. O PDF é gerado a partir dele, então use Markdown simples: títulos `#`/`##`/`###`, parágrafos, listas, tabelas e citações com `>`.

O gerador de PDF:
- Usa o primeiro `# Título` como título da capa e o bloco de metadados logo abaixo (linhas começando com `**Campo:**`) como subtítulo da capa.
- Cria o sumário a partir dos títulos `##`.
- Destaca em caixa colorida qualquer linha que começa com `>` (use para citações literais em destaque e para o resumo executivo).
- Mostra blocos marcados com `**Fato:**` e `**Interpretação:**` / `**Dedução:**` / `**Estimativa:**` com cores diferentes.

---

```markdown
# Pesquisa de mercado — <Produto>

**Cliente ideal:** ...
**País da oferta:** ...
**Data:** AAAA-MM-DD
**Fontes:** Instagram (N citações) · YouTube (N) · TikTok/Reddit (N) · N fontes de tendência
**Conferência:** N citações reabertas · N conferem

## Resumo executivo

> Persona em uma frase.

- **Nível de consciência predominante:** ... (estimativa)
- **Dor nº 1 (nas palavras deles):** "citação literal" — fonte
- **Desejo nº 1:** ...
- **Tendência mais quente agora:** ... (link)
- **3 ângulos para testar primeiro (Zona 4):**
  1. Gancho — persona — formato
  2. ...
  3. ...
- **5 maiores concorrentes:** Nome (ângulo · nível de consciência) · ... — ou "Encontrei apenas X concorrentes com similaridade suficiente."

## 1. Posicionamento
(resultado da etapa 1: parágrafos corridos)

## 2. A voz do cliente: citações reais
Contagem: ...

### 2.1 Medos
1. "citação literal" — Instagram · @autor · [link](https://...) · ~2026-09
...
### 2.2 Frustrações
### 2.3 Desejos
### 2.4 Crenças
### 2.5 O que gostam
### 2.6 Esboço da persona

## 3. Perfil psicográfico (Schwartz)
### 3.1 Identidade
#### Tema: ...
> "citação" — fonte

**Nota do padrão:** ...
### 3.2 Problemas
### 3.3 Sonhos e desejos
### 3.4 Obstáculos
### 3.5 Personas e sub-personas

## 4. Consciência e desejos profundos
### 4.1 Níveis de consciência
(tabela 5 colunas + distribuição estimada em %)
### 4.2 Escada de desejos
(tabela)
### 4.3 Vai Contar / Não Vai Contar / Não Consegue Contar
(tabela)

## 5. Tendências agora (últimos 30 dias)
### 5.1 Conversas emergentes
**Descoberta** — o que é. Onde: ... Quando: ... [fonte](link)
**Fato:** ...
**Interpretação:** ...
### 5.2 Ferramentas, recursos e métodos em alta
### 5.3 Novos medos e preocupações
### 5.4 Formatos de conteúdo virais
### 5.5 Mudanças de plataforma e de mercado
### O que não foi encontrado

## 6. Ângulos de anúncio
### Ranking
(tabela curta: # | Gancho | Persona | Zona | Janela)
### Briefings
#### Ângulo 1 — Zona 4 — <nome curto>
- **Persona:** ...
- **Tendência:** ... ([fonte](link))
- **Gancho:** "..."
- **Citação que sustenta:** "..." — fonte
- **Mecanismo emocional:** ...
- **Formato:** ...
- **Janela (estimativa):** ...
- **Zona:** 4

## 7. Fontes e conferência
- Posts/vídeos/threads analisados: lista com links
- Citações por rede e por categoria
- Conferência por amostragem: resultado
- O que faltou e por quê (rede bloqueada, pouco material, etc.)

## 8. Concorrentes
**Régua de similaridade usada:** ~70% (7/10 no filtro) — ou a régua ajustada e por quê.
(Se forem menos de 5: > Encontrei apenas X concorrentes com similaridade suficiente. + motivo)

### 8.1 Comparativo
(tabela curta: Concorrente | Ângulo principal | Consciência | Rede principal (seguidores) | Tempo de mercado | Anúncios ativos)

### 8.2 Fichas
#### 1. <Nome> — similaridade N/10
- **Site:** [link](https://...)
- **Instagram:** [@perfil](https://www.instagram.com/perfil/)
- **O que fazem:** ... **A mais que nós:** ... **A menos:** ...
- **Promessa principal (site):** "headline literal"
- **Oferta:** preço/garantia/CTA (se público)
- **Ângulo de comunicação:** ...
  **Interpretação:** ... (evidência: "trecho literal" — [fonte](link))
- **Nível de consciência:** site → ...; anúncios → ...
  **Interpretação:** ... (evidência)
- **Redes sociais:** Instagram N seguidores · TikTok ... · YouTube ... — frequência, formatos, tom, engajamento observado (visto em AAAA-MM-DD)
- **Tempo de mercado:** desde AAAA (fonte: CNPJ / site / Instagram / domínio)
- **Biblioteca de anúncios:** [link](https://www.facebook.com/ads/library/?...view_all_page_id=...) · N anúncios ativos · mais antigo ativo desde AAAA-MM-DD
  - Gancho: "primeira linha literal" — formato
#### 2. ...

### 8.3 Brechas
**Interpretação:** ângulos e níveis de consciência que ninguém ocupa + ligação com os ângulos da seção 6.

### 8.4 Citados mas descartados
- Nome — nota N/10 — motivo em uma linha
```
