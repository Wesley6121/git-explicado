const root = document.getElementById("lessons");

function el(tag, text, cls) {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

function render(lessons) {
  root.textContent = "";
  if (!lessons.length) {
    root.textContent = "Aún no hay lecciones.";
    return;
  }
  lessons
    .slice()
    .sort((a, b) => a.order - b.order)
    .forEach((l) => {
      const card = document.createElement("article");
      card.append(el("h2", l.title), el("p", l.author, "author"), el("p", l.summary));
      const dl = document.createElement("dl");
      l.commands.forEach((c) => dl.append(el("dt", c.cmd), el("dd", c.desc)));
      card.append(dl);
      root.append(card);
    });
}

render(window.LESSONS || []);
