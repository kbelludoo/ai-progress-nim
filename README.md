# Progresso da equipe IA · Nim

Painel **público** de progresso de projetos Nim selecionados. Abra [o painel](https://kbelludoo.github.io/ai-progress-nim/).

- `index.html`: layout responsivo, busca, filtros por estado/participante e links de evidência.
- `progress.json`: retrato público versionado, com timestamp; não é telemetria ao vivo nem inventário completo.

## Atualização

Editar somente registros confirmados e não sensíveis. Antes de publicar, conferir se o repositório e a evidência vinculada são públicos, a autoria/estado relatados estão corretos, a data de checagem é atual e os campos não incluem informações privadas. Não copiar logs, prompts, configurações, credenciais, cotas, métricas de infraestrutura, links de repositórios privados nem dados pessoais. Não colocar tokens no navegador. Não afirmar teste ou merge não confirmado; distinguir relato de execução de validação independente. Publicar por branch e PR revisado.

O painel usa HTML, CSS e JavaScript locais e um JSON estático. Pode ser servido localmente (`python3 -m http.server 8000` no diretório do repositório) ou com GitHub Pages a partir da raiz da branch principal.
