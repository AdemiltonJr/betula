// Quebra de frase (04/12/2026, Claude Code, pedido do Ademilton).
// Regra: o começo de uma frase não fica pendurado no fim da linha ("…de serviços. Atua na / condução…").
// Se o pedaço da frase nova que sobra no fim da linha é curto, a frase inteira desce para a linha de baixo.
// Mede no navegador, então vale para qualquer largura de tela; refaz ao redimensionar. Não muda nenhum texto.
const ALVO = 'main p, main blockquote';
const LIMITE = 0.45; // pedaço menor que 45% da largura do bloco desce

function marcar(el) {
  if (el.dataset.frases) return;
  el.dataset.frases = '1';
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nos = [];
  let n;
  while ((n = tw.nextNode())) nos.push(n);
  for (const no of nos) {
    // Nome da marca nunca se separa em duas linhas ("Bétula / RH").
    if (no.data.includes('Bétula RH')) no.data = no.data.replaceAll('Bétula RH', 'Bétula RH');
    // Última palavra de cada frase presa à anterior: nunca fica sozinha numa linha ("…identificação / de potencial.").
    no.data = no.data.replace(/ +(\S+[.!?])(?=\s|$)/g, ' $1');
    const re = /[.!?]\s+(?=[A-ZÀ-ÖØ-Þ])/g;
    const cortes = [];
    let m;
    while ((m = re.exec(no.data))) cortes.push(m.index + m[0].length);
    const partes = [];
    for (let i = cortes.length - 1; i >= 0; i--) partes.unshift(no.splitText(cortes[i]));
    for (const t of partes) {
      const s = document.createElement('span');
      s.className = 'frase';
      t.parentNode.insertBefore(s, t);
      s.appendChild(t);
    }
  }
}

function ajustar(el) {
  el.querySelectorAll('br.quebra-frase').forEach((b) => b.remove());
  const largura = el.clientWidth;
  if (!largura) return;
  for (const s of el.querySelectorAll('span.frase')) {
    const r = s.getClientRects();
    if (r.length < 2) continue;
    const antes = document.createRange();
    antes.setStart(el, 0);
    antes.setEndBefore(s);
    const ra = [...antes.getClientRects()].filter((x) => x.width > 1);
    const ultimo = ra[ra.length - 1];
    if (!ultimo || Math.abs(ultimo.top - r[0].top) > 4) continue; // a frase já começa no início da linha
    if (r[0].width < largura * LIMITE) {
      const br = document.createElement('br');
      br.className = 'quebra-frase';
      s.before(br);
    }
  }
}

function tudo() {
  document.querySelectorAll(ALVO).forEach((el) => {
    if (el.querySelector('p') || !el.offsetParent) return;
    marcar(el);
    ajustar(el);
  });
}

let espera;
(document.fonts ? document.fonts.ready : Promise.resolve()).then(tudo);
window.addEventListener('resize', () => {
  clearTimeout(espera);
  espera = setTimeout(tudo, 150);
});
// Depoimentos trocam de texto ao clicar (abas e setas): refaz depois da troca.
document.addEventListener('click', () => setTimeout(tudo, 60));
