function show(secao) {
  document.querySelectorAll(".secao").forEach((s) => {
    s.style.display = "none";
  });

  document.getElementById(secao).style.display = "block";
}

function enviar() {
  let nome = document.getElementById("nome").value;
  let msg = document.getElementById("mensagem").value;

  if (nome == "" || msg == "") return;

  let comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

  comentarios.push({ nome, msg });

  localStorage.setItem("comentarios", JSON.stringify(comentarios));

  carregar();
}

function carregar() {
  let comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

  let lista = document.getElementById("listaComentarios");

  lista.innerHTML = "";

  comentarios.forEach((c) => {
    lista.innerHTML += `

<div class="comentario">

<b>${c.nome}</b>

<p>${c.msg}</p>

</div>

`;
  });
}

carregar();

let seguidores = localStorage.getItem("seguidores") || 150;

document.getElementById("contador").innerText = seguidores;
