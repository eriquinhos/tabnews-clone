# tabnews-clone

Implementação do https://tabnews.com.br para o https://curso.dev/ia utilizando agentes de IA

Site: https://tabnews-clone-jet-six.vercel.app

A página inicial consulta a API pública do TabNews para mostrar o total de
publicações e revalida o resultado a cada 60 segundos. Se a API estiver
indisponível, a página informa o erro.

Para executar os testes da consulta, use `npm test`.
