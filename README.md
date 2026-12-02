# DIMASFUT v4 — agenda de futebol e pesquisa de fontes

## Incluído
- Interface responsiva para celular e computador.
- Agenda dos próximos 7 dias via football-data.org.
- Busca na web por opções de transmissão via Tavily.
- Resultados organizados como Opção 1, Opção 2 etc., em links externos.
- O site não hospeda nem retransmite vídeos.

## Configuração
Configure no painel da hospedagem estas variáveis privadas:
- `FOOTBALL_DATA_TOKEN`
- `TAVILY_API_KEY`

Opcional: `FOOTBALL_COMPETITIONS` (padrão: `PL,PD,SA,BL1,FL1,CL,BSA`).

Nunca publique um arquivo `.env` com chaves reais. `.env.example` contém apenas espaços reservados.

## Executar localmente
Requer Node.js 18 ou superior:
```bash
npm install
cp .env.example .env
# preencha as chaves no .env
npm start
```
Acesse http://localhost:3000.

## Publicar no Render
O repositório inclui `render.yaml`. No Render, escolha New > Blueprint e conecte este repositório. Depois configure `FOOTBALL_DATA_TOKEN` e `TAVILY_API_KEY` nas variáveis de ambiente.

## Limitações
- A agenda depende das competições disponíveis no plano da API de futebol.
- A busca não garante encontrar todas as transmissões.
- Resultados de busca não comprovam autorização para transmitir. Verifique direitos, região e confiabilidade.
- Só incorpore conteúdo quando o provedor autorizar expressamente.
- O DIMASFUT não grava, hospeda, baixa, copia ou retransmite transmissões.

## Google
Depois de publicar o domínio, verifique-o no Google Search Console e solicite indexação. A indexação pode levar tempo e não é garantida.
