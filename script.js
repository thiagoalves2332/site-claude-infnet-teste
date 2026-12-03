// Objetivos: acordeão (um aberto por vez)
document.querySelectorAll('.goal').forEach(goal => {
  goal.querySelector('.goal-head').addEventListener('click', () => {
    document.querySelectorAll('.goal').forEach(g => {
      const open = g === goal;
      g.classList.toggle('is-open', open);
      g.querySelector('.goal-head').setAttribute('aria-expanded', open);
    });
  });
});

// Perfis: carrossel com card central em foco
(() => {
  const cards = [...document.querySelectorAll('.p-card')];
  let i = 0;
  const render = () => cards.forEach((c, k) => {
    let d = (k - i + cards.length) % cards.length;
    if (d === cards.length - 1) d = -1;
    c.className = 'p-card pos-' + d;
    c.setAttribute('aria-hidden', d !== 0);
    c.querySelectorAll('a').forEach(a => a.tabIndex = d === 0 ? 0 : -1);
  });
  document.querySelectorAll('.car-nav .round').forEach(b =>
    b.addEventListener('click', () => { i = (i + Number(b.dataset.dir) + cards.length) % cards.length; render(); }));
  cards.forEach((c, k) => c.addEventListener('click', e => {
    if (!c.classList.contains('pos-0')) { e.preventDefault(); i = k; render(); }
  }));
  render();
})();

// Prato: troca de receitas
(() => {
  const plates = [
    { title: 'Frango grelhado com quinoa<br>e legumes salteados', on: [0, 1, 2, 4],
      items: [['frango', 22, 18, 46, -10], ['grao', 8, 52, 34, 0], ['brocolis', 58, 46, 34, 0], ['cenoura', 50, 8, 26, 40], ['folha', 64, 20, 22, 20]] },
    { title: 'Bowl de grão-de-bico, abacate<br>e tomate com limão', on: [0, 2, 3, 5],
      items: [['abacate', 14, 14, 34, -20], ['tomate', 54, 12, 28, 0], ['grao', 18, 54, 36, 0], ['limao', 58, 52, 26, 0], ['folha', 42, 34, 24, 60]] },
    { title: 'Salada colorida com<br>folhas, cenoura e ervas', on: [0, 3, 4, 5],
      items: [['folha', 10, 16, 38, -30], ['folha', 50, 10, 36, 50], ['cenoura', 24, 50, 30, -60], ['tomate', 56, 52, 26, 0], ['limao', 38, 32, 22, 0]] }
  ];
  const inner = document.querySelector('.dish-inner');
  const title = document.querySelector('.plate-title');
  const labels = [...document.querySelectorAll('.ing li')];
  let i = 0;
  const draw = () => {
    const p = plates[i];
    inner.innerHTML = p.items.map(([s, x, y, w, r]) =>
      `<svg aria-hidden="true" style="left:${x}%;top:${y}%;width:${w}%;height:${w}%;transform:rotate(${r}deg)"><use href="#${s}"/></svg>`).join('');
    title.innerHTML = p.title;
    labels.forEach(l => l.classList.toggle('on', p.on.includes(Number(l.dataset.k))));
  };
  document.querySelectorAll('.plate-stage .round').forEach(b => b.addEventListener('click', () => {
    i = (i + Number(b.dataset.step) + plates.length) % plates.length;
    inner.classList.add('swap');
    setTimeout(() => { draw(); inner.classList.remove('swap'); }, 300);
  }));
  draw();
})();

// Índice lateral: destaca a seção visível
(() => {
  const links = [...document.querySelectorAll('.index a')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.remove('active'));
        map.get(e.target.id)?.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
})();
