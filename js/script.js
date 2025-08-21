// === Configuração dos(as) professores(as) ===
// Coloque as fotos na pasta /img/professores/ com estes nomes
const PROFESSORES = [
  { nome: "Bruna", slug: "bruna.jpeg" },
  { nome: "Gabriel", slug: "gabriel.jpeg" },
  { nome: "Magda", slug: "magda.jpg" },
  { nome: "Otonio", slug: "otonio.jpg" }
];

const select = document.getElementById('profSelect');
const preview = document.getElementById('profPreview');
const nomeBox = document.getElementById('profNome');
const foto = document.getElementById('profFoto');
const perguntaBox = document.getElementById('perguntaBox');
const perguntaTexto = document.getElementById('perguntaTexto');
const btnSim = document.getElementById('btnSim');
const btnNao = document.getElementById('btnNao');
const msgNao = document.getElementById('msgNao');

// popula o <select>
PROFESSORES.forEach(p => {
  const opt = document.createElement('option');
  opt.value = p.slug;
  opt.textContent = p.nome;
  select.appendChild(opt);
});

select.addEventListener('change', () => {
  if(!select.value){
    preview.classList.add('hidden');
    perguntaBox.classList.add('hidden');
    return;
  }
  const prof = PROFESSORES.find(p => p.slug === select.value);
  nomeBox.textContent = prof.nome;
  foto.src = `img/professores/${prof.slug}`;
  foto.alt = `Foto de ${prof.nome}`;
  preview.classList.remove('hidden');

  // mostra a pergunta personalizada
  perguntaTexto.innerHTML = `${prof.nome}, aceita ser um(a) de nossos homenageados(as)?`;
  perguntaBox.classList.remove('hidden');

  // links com query string para as páginas de resultado
  const q = new URLSearchParams({ nome: prof.nome, foto: prof.slug }).toString();
  btnSim.href = `homenagem.html?${q}`;

  // comportamento especial do "Não"
  btnNao.removeAttribute('href');
  btnNao.style.display = 'inline-block';
  msgNao.classList.add('hidden');

  btnNao.onclick = (e) => {
    e.preventDefault();
    btnNao.style.display = 'none';
    msgNao.classList.remove('hidden');
  };
});
