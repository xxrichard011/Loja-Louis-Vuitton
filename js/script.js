document.addEventListener("DOMContentLoaded", function () {
  console.log("Projeto iniciado com Bootstrap 5!");

  // Formulário de contato
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const mensagem = document.getElementById("mensagem-sucesso");
      if (mensagem) {
        mensagem.classList.remove("d-none");
      }
    });
  }

  // Filtros da loja
  const categoriaSelect = document.getElementById("filtro-categoria");
  const generoSelect = document.getElementById("filtro-genero");
  const produtos = document.querySelectorAll(".produto");

function filtrarProdutos() {
  const categoria = categoriaSelect.value;
  const genero = generoSelect.value;

  produtos.forEach(produto => {
    const cat = produto.getAttribute("data-categoria");
    const gen = produto.getAttribute("data-genero");

    const generoArray = gen.split(",").map(g => g.trim()); // transforma em array

    const categoriaOk = !categoria || cat === categoria;
    const generoOk = !genero || generoArray.includes(genero);

    if (categoriaOk && generoOk) {
      produto.style.display = "block";
    } else {
      produto.style.display = "none";
    }
  });
}


  categoriaSelect.addEventListener("change", filtrarProdutos);
  generoSelect.addEventListener("change", filtrarProdutos);
});
