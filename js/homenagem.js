// Lê parâmetros (nome e foto)
const params = new URLSearchParams(location.search);
const nome = params.get('nome') || 'Nosso(a) Homenageado(a)';
const foto = params.get('foto') || '';

document.getElementById('nomeHomenageado').textContent = nome;
const img = document.getElementById('fotoHomenageado');
img.src = foto ? `img/professores/${foto}` : 'img/professores/prof-ana.jpg';
img.alt = `Foto de ${nome}`;

// Confete simples em canvas (sem bibliotecas externas)
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let W, H, pieces;

function resize(){
  W = canvas.width = innerWidth;
  H = canvas.height = innerHeight;
}
addEventListener('resize', resize);
resize();

function spawnConfetti(){
  const colors = ['#ffffff', '#c3ceff', '#8ea3ff', '#a9b8ff'];
  pieces = new Array(160).fill().map(() => ({
    x: Math.random()*W,
    y: Math.random()*-H,
    r: Math.random()*6 + 4,
    c: colors[(Math.random()*colors.length)|0],
    s: Math.random()*2 + 1,
    a: Math.random()*360
  }));
}

function draw(){
  ctx.clearRect(0,0,W,H);
  pieces.forEach(p => {
    p.y += p.s;
    p.x += Math.sin((p.y + p.a)/30);
    if(p.y > H+20) p.y = -20;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = p.c;
    ctx.fill();
  });
  requestAnimationFrame(draw);
}

function celebrate(){
  spawnConfetti();
  draw();
  // para automaticamente depois de 6s
  setTimeout(()=>{ pieces = []; ctx.clearRect(0,0,W,H); }, 6000);
}

document.getElementById('btnFogos').addEventListener('click', celebrate);

// dispara uma comemoração suave ao abrir
setTimeout(celebrate, 600);
