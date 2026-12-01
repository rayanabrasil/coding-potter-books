# Catálogo Harry Potter — React

## Descrição
Aplicação React que consulta a PotterAPI, lista os livros e mostra os detalhes do livro selecionado. O objetivo é praticar consumo de API, estado, eventos, listas e renderização condicional.

## Funcionalidades
- Botão "Buscar Livros"
- Lista com título e ano de publicação
- Card com capa, título, ano, sinopse e número de páginas
- Fechar o card sem refazer a busca
- Aviso de carregamento
- Mensagem de erro com opção "Tentar novamente"
- Layout responsivo

## Tecnologias utilizadas
React, JavaScript, CSS, Vite, Git e GitHub.

## API
- Repositório: https://github.com/fedeperin/potterapi
- Endpoint consumido: `GET https://potterapi-fedeperin.vercel.app/pt/books`

## Pré-requisitos
Node.js 20.19+ ou 22.12+ e Git.

## Como instalar
```bash
git clone https://github.com/rayanabrasil/coding-potter-books.git
cd coding-potter-books
npm install
```

## Como executar
```bash
npm run dev
```
Abra no navegador o endereço mostrado no terminal (normalmente http://localhost:5173).

## Equipe
Trabalho realizado individualmente.

| Integrante | Papel | Contribuições |
|---|---|---|
| Rayana Brasil | Scrum Master, Desenvolvedora e Testadora | Organização das tarefas, publicação do código, testes e documentação |

## Processo de desenvolvimento com Git
- Tarefas registradas nas Issues do repositório.
- A configuração inicial foi enviada para a `main`.
- Branch `buscar-livros`: código do catálogo, integrado por Pull Request.
- Branch `documentacao`: README com a documentação do projeto, integrado por Pull Request.

## Testes realizados
| Teste | Resultado | Observações |
|---|---|---|
| T01 Abrir a aplicação | Passou | |
| T02 Clicar em Buscar Livros | Passou | |
| T03 Item da listagem | Passou | |
| T04 Selecionar um livro | Passou | |
| T05 Verificar detalhes | Passou | |
| T06 Fechar card | Passou | |
| T07 Carregamento | Passou | Simulado com rede lenta |
| T08 Falha da API | Passou | Simulado com modo Offline |
| T09 Buscar novamente | Passou | |
| T10 Tela estreita | Passou | Modo celular do navegador |

## Capturas de tela
![Lista de livros](imagens/lista.png)

![Card de detalhes](imagens/card.png)
