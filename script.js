const produtos = [
  { id: 1, nome: "Irish", selo: "Destaque", classe: "destaque", imagem: "cafe-irish.webp", descricao: "O clássico irlandês que combina a energia do café com o calor do uísque e creme." },
  { id: 2, nome: "Macchiato", selo: "Destaque", classe: "destaque", imagem: "cafe-macchiato.webp", descricao: "Espresso marcante cortado com um toque cremoso de espuma de leite." },
  { id: 3, nome: "Moka", selo: "Destaque", classe: "destaque", imagem: "cafe-moka.webp", descricao: "Espresso com leite vaporizado e uma calda artesanal de chocolate cremoso." },
  { id: 4, nome: "Salgados", selo: "Cardápio", classe: "cardapio", imagem: "foto_cardapio.jpg", descricao: "Quentinhos, crocantes por fora e macios por dentro." },
  { id: 5, nome: "Doces e Tortas", selo: "Cardápio", classe: "cardapio", imagem: "doces-tortas.jpg", descricao: "Fatias generosas, cremosas e irresistíveis." },
  { id: 6, nome: "Cafés", selo: "Cardápio", classe: "cardapio", imagem: "cafeterias-coffee-shop.webp", descricao: "Bebidas com o sabor puro e marcante do grão selecionado." },
  { id: 7, nome: "Croissant", selo: "Mais pedido", classe: "mais-pedido", imagem: "croissant-recheado.webp", descricao: "Massa folhada francesa, dourada, crocante e que derrete na boca." },
  { id: 8, nome: "Cheesecake de Morango", selo: "Mais pedido", classe: "mais-pedido", imagem: "cheesecake-morango.jpg", descricao: "Base crocante com creme aveludado e calda artesanal de morango." },
  { id: 9, nome: "Expresso", selo: "Mais pedido", classe: "mais-pedido", imagem: "cafe-espresso.jpg", descricao: "Café puro, denso e encorpado, extraído sob alta pressão com sabor e aroma intensos." }
];

const lista = document.querySelector("#lista-produtos");
const campoBusca = document.querySelector("#campo-busca");
const mensagem = document.querySelector("#mensagem-busca");

function mostrarProdutos(itens) {
  lista.innerHTML = "";

  itens.forEach(function (produto) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="badge badge--${produto.classe}">${produto.selo}</span>
      <img src="${produto.imagem}" alt="${produto.nome}">
      <h3>${produto.nome}</h3>
      <p>${produto.descricao}</p>
      <button type="button" class="btn">Comprar</button>
    `;

    const botao = card.querySelector("button");
    atualizarCard(card, botao, produto);

    botao.addEventListener("click", function () {
      produto.marcado = !produto.marcado;
      atualizarCard(card, botao, produto);
    });

    lista.appendChild(card);
  });
}

function atualizarCard(card, botao, produto) {
  card.classList.toggle("card--marcado", produto.marcado);
  botao.textContent = produto.marcado ? "Remover" : "Comprar";
}

function pesquisar(evento) {
  evento.preventDefault(); 
  const termo = campoBusca.value.trim().toLowerCase();

  if (termo === "") {
    mensagem.textContent = "Digite algo para pesquisar.";
    return;
  }

  const encontrados = produtos.filter(function (produto) {
    return produto.nome.toLowerCase().includes(termo);
  });

  mostrarProdutos(encontrados);
  mensagem.textContent = encontrados.length === 0 ? "Nenhum produto encontrado." : "";
}

function mostrarTodos() {
  campoBusca.value = "";
  mensagem.textContent = "";
  mostrarProdutos(produtos);
}

document.querySelector("#form-busca").addEventListener("submit", pesquisar);
document.querySelector("#limpar-busca").addEventListener("click", mostrarTodos);

mostrarProdutos(produtos);