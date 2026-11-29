# AGENTS.md

## Sobre o projeto

Implementação experimental do TabNews (https://tabnews.com.br) feita como exercício para o curso curso.dev/ia (https://curso.dev/ia), utilizando agentes de IA.

## Tecnologias

- Next.js
- React
- JavaScript
- CSS

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a build de produção.
- `npm start`: inicia o servidor com a build existente.
- `npm run format`: formata os arquivos suportados pelo Prettier.
- `npm run format:check`: verifica a formatação sem alterar arquivos.

## Guardrails

- Antes de concluir alterações, execute `npm run lint` e `npm run format:check`.
- Corrija os problemas de ESLint e Prettier introduzidos pelas alterações. Se alguma verificação não puder ser executada ou falhar por problemas preexistentes, informe isso.

## Commits e push

- Sempre use `bash scripts/semantic-commit.sh` para criar commits e enviar alterações ao remoto.
- Não use `git commit` nem `git push` diretamente; o script permite escolher o tipo de commit e confirma se deve fazer push.
- Antes de executar o script, adicione ao stage os arquivos novos que devem entrar no commit, pois ele inclui automaticamente apenas arquivos já rastreados.
