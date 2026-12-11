"use strict";

// Os scripts com defer registram os capítulos na ordem declarada no index.html.
function capitulo(id, rotulo, html) {
  const sumario = document.querySelector(".sidebar nav");
  const numero = String(sumario.childElementCount).padStart(2, "0");
  const secao = document.createElement("section");
  secao.id = id;
  secao.className = "chapter";
  secao.innerHTML = html;

  const titulo = secao.querySelector("h2");
  titulo.id = "heading-" + id;
  titulo.className = "chapter-title";
  secao.setAttribute("aria-labelledby", titulo.id);
  document.querySelector(".content footer").before(secao);

  const link = document.createElement("a");
  link.className = "navlink";
  link.href = "#" + id;
  const indice = document.createElement("span");
  indice.textContent = numero;
  link.append(indice, rotulo);
  sumario.append(link);
  document.getElementById("total").textContent = String(sumario.childElementCount).padStart(2, "0");
}
