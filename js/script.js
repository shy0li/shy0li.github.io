// Faz os blocos aparecerem suavemente quando a pessoa rola a página
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((itens) => {
    itens.forEach((item) => {
      if (item.isIntersecting) {
        item.target.classList.remove("escondido");
        observador.unobserve(item.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".bloco").forEach((bloco) => {
    bloco.classList.add("escondido");
    observador.observe(bloco);
  });
}
