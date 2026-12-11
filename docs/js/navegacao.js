(() => {
  "use strict";

  const tema = document.getElementById("theme");
  const progresso = document.getElementById("progress");
  const capitulos = document.querySelectorAll(".chapter");
  const links = document.querySelectorAll(".navlink");

  tema.addEventListener("click", () => {
    const claro = document.documentElement.classList.toggle("light");
    tema.textContent = claro ? "Tema escuro" : "Tema claro";
  });
  document.getElementById("print").addEventListener("click", () => window.print());

  function atualizarLeitura() {
    const altura = document.documentElement.scrollHeight - window.innerHeight;
    const fracao = altura > 0 ? window.scrollY / altura : 0;
    progresso.style.width = Math.min(100, Math.max(0, fracao * 100)) + "%";

    // O último capítulo pode ser curto demais para alcançar o topo da janela.
    let atual = capitulos[0];
    for (const capitulo of capitulos) {
      if (capitulo.getBoundingClientRect().top > 150 && fracao < 1) break;
      atual = capitulo;
    }

    for (const link of links) {
      const ativo = link.hash === "#" + atual.id;
      link.classList.toggle("active", ativo);
      if (ativo) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  window.addEventListener("scroll", atualizarLeitura, { passive: true });
  window.addEventListener("resize", atualizarLeitura);
  window.addEventListener("load", atualizarLeitura);
  atualizarLeitura();
})();
