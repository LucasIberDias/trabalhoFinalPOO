### Categorias

**GET /categorias** — lista as categorias
![GET categorias](docs/prints/01-get-categorias.png)

**GET /categorias/:id** — busca a categoria 1
![GET categoria por id](docs/prints/02-get-categoria-id.png)

**POST /categorias** — cadastra a categoria "Higiene"
![POST categoria](docs/prints/03-post-categoria.png)

**DELETE /categorias/:id** — remove a categoria recém-criada
![DELETE categoria](docs/prints/04-delete-categoria.png)

#### Erros

**404 — categoria inexistente**
![Erro 404 categoria](docs/prints/05-erro-get-categoria-404.png)

**409 — nome de categoria já cadastrado**
![Erro 409 categoria repetida](docs/prints/06-erro-post-categoria-409.png)

**400 — validação (nome com menos de 2 letras)**
![Erro 400 validação categoria](docs/prints/07-erro-post-categoria-400.png)

**409 — remover categoria que possui produtos**
![Erro 409 remover categoria](docs/prints/08-erro-delete-categoria-409.png)

### Produtos

**GET /produtos** — lista os produtos com a categoria
![GET produtos](docs/prints/09-get-produtos.png)

**GET /produtos/:id** — busca o produto 1
![GET produto por id](docs/prints/10-get-produto-id.png)

**POST /produtos** — cadastra o produto "Suco de Uva"
![POST produto](docs/prints/11-post-produto.png)

**DELETE /produtos/:id** — remove o produto recém-criado
![DELETE produto](docs/prints/12-delete-produto.png)

#### Erros

**404 — produto inexistente**
![Erro 404 produto](docs/prints/13-erro-get-produto-404.png)

**400 — validação (nome vazio, preço negativo, quantidade fracionada e campo não permitido)**
![Erro 400 validação produto](docs/prints/14-erro-post-produto-400.png)

**404 — categoria informada não existe**
![Erro 404 categoria do produto](docs/prints/15-erro-post-produto-404.png)

**409 — remover produto que possui movimentações**
![Erro 409 remover produto](docs/prints/16-erro-delete-produto-409.png)

### Movimentações

**POST /movimentacoes (ENTRADA)** — entrada de 10 unidades do Refrigerante 2L
![POST movimentação entrada](docs/prints/17-post-movimentacao-entrada.png)

**POST /movimentacoes (SAIDA)** — saída de 2 unidades do Detergente
![POST movimentação saída](docs/prints/18-post-movimentacao-saida.png)

**GET /movimentacoes** — histórico, da mais recente para a mais antiga
![GET movimentações](docs/prints/19-get-movimentacoes.png)

#### Erros

**400 — estoque insuficiente para a saída**
![Erro estoque insuficiente](docs/prints/20-erro-estoque-insuficiente.png)

**400 — validação (tipo inválido e quantidade zero)**
![Erro tipo inválido](docs/prints/21-erro-tipo-invalido.png)

**404 — produto inexistente**
![Erro produto inexistente](docs/prints/22-erro-movimentacao-produto-404.png)
