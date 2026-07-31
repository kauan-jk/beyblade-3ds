let placarJogador = 0;
let placarRival = 0;

const listaBeys = [
  { id: "ataque", nome: "Victory Valkyrie", tipo: "Ataque", arquivo: "img/ataque.png" },
  { id: "defesa", nome: "Wild Wyvern", tipo: "Defesa", arquivo: "img/defesa.png" },
  { id: "resistencia", nome: "Rising Ragnaruk", tipo: "Resistência", arquivo: "img/resistencia.png" },
  { id: "equilibrio", nome: "Storm Spriggan", tipo: "Equilíbrio", arquivo: "img/equilibrio.png" },
  { id: "anti-horario", nome: "Luinor", tipo: "Anti-horário", arquivo: "img/anti-horario.png" }
];

function atualizarLadoJogador() {
  const idSelecionado = document.getElementById("seletor-bey").value;
  const bey = listaBeys.find(b => b.id === idSelecionado);

  document.getElementById("img-jogador").src = bey.arquivo;
  document.getElementById("nome-jogador").innerText = bey.nome;

  const rivaisPossiveis = listaBeys.filter(b => b.id !== bey.id);
  const rivalProvisorio = rivaisPossiveis[Math.floor(Math.random() * rivaisPossiveis.length)];

  document.getElementById("img-rival").src = rivalProvisorio.arquivo;
  document.getElementById("nome-rival").innerText = rivalProvisorio.nome;

  document.getElementById("img-jogador").classList.remove("battle-left");
  document.getElementById("img-rival").classList.remove("battle-right");
  document.querySelector(".arena-simulador").classList.remove("hit");
  document.getElementById("resultado").innerText = "Aguardando lançamento...";
}

function lutar() {
  const btn = document.getElementById("btn-action");
  const idJogador = document.getElementById("seletor-bey").value;
  const beyJogador = listaBeys.find(b => b.id === idJogador);

  const rivaisPossiveis = listaBeys.filter(b => b.id !== idJogador);
  const beyRival = rivaisPossiveis[Math.floor(Math.random() * rivaisPossiveis.length)];

  const imgJogador = document.getElementById("img-jogador");
  const imgRival = document.getElementById("img-rival");
  const textoResultado = document.getElementById("resultado");
  const arena = document.querySelector(".arena-simulador");

  imgRival.src = beyRival.arquivo;
  document.getElementById("nome-rival").innerText = beyRival.nome;

  btn.disabled = true;
  textoResultado.innerText = "🌀 3... 2... 1... LET IT RIP!";

  imgJogador.classList.remove("battle-left");
  imgRival.classList.remove("battle-right");
  arena.classList.remove("hit");

  void imgJogador.offsetWidth;

  imgJogador.style.animation = "spin 0.08s linear infinite";
  imgRival.style.animation = "spin 0.08s linear infinite";

  imgJogador.classList.add("battle-left");
  imgRival.classList.add("battle-right");

  let tremor = setInterval(() => {
    arena.classList.remove("hit");
    void arena.offsetWidth;
    arena.classList.add("hit");
  }, 350);

  setTimeout(() => {
    clearInterval(tremor);

    let chanceVitoria = 0.5;

    if (beyJogador.tipo === "Ataque" && beyRival.tipo === "Resistência") chanceVitoria = 0.7;
    if (beyJogador.tipo === "Resistência" && beyRival.tipo === "Defesa") chanceVitoria = 0.7;
    if (beyJogador.tipo === "Defesa" && beyRival.tipo === "Ataque") chanceVitoria = 0.7;

    if (beyRival.tipo === "Ataque" && beyJogador.tipo === "Resistência") chanceVitoria = 0.3;
    if (beyRival.tipo === "Resistência" && beyJogador.tipo === "Defesa") chanceVitoria = 0.3;
    if (beyRival.tipo === "Defesa" && beyJogador.tipo === "Ataque") chanceVitoria = 0.3;

    if (beyJogador.tipo === "Anti-horário" && beyRival.tipo !== "Anti-horário") chanceVitoria += 0.05;
    if (beyRival.tipo === "Anti-horário" && beyJogador.tipo !== "Anti-horário") chanceVitoria -= 0.05;

    const resultadoSorteio = Math.random();
    let textoFinal = "";

    if (resultadoSorteio < chanceVitoria) {
      const tipoVitoria = Math.random();

      if (tipoVitoria < 0.3) {
        textoFinal = `💥 BURST FINISH! Seu ${beyJogador.nome} destruiu o ${beyRival.nome}! (+2 Pontos)`;
        placarJogador += 2;
      } else if (tipoVitoria < 0.6) {
        textoFinal = `⭕ OUT FINISH! ${beyRival.nome} foi lançado para fora! (+1 Ponto)`;
        placarJogador += 1;
      } else {
        textoFinal = `⏱️ SPIN FINISH! ${beyRival.nome} parou primeiro! (+1 Ponto)`;
        placarJogador += 1;
      }
    } else {
      const tipoDerrota = Math.random();

      if (tipoDerrota < 0.3) {
        textoFinal = `💥 BURST! ${beyRival.nome} destruiu seu Bey! (+2 Rival)`;
        placarRival += 2;
      } else {
        textoFinal = `😔 ${beyRival.nome} venceu esta batalha. (+1 Rival)`;
        placarRival += 1;
      }
    }

    document.getElementById("pontos-jogador").innerText = placarJogador;
    document.getElementById("pontos-rival").innerText = placarRival;
    textoResultado.innerText = textoFinal;

    imgJogador.style.animation = "";
    imgRival.style.animation = "";

    imgJogador.classList.remove("battle-left");
    imgRival.classList.remove("battle-right");
    arena.classList.remove("hit");

    btn.disabled = false;
  }, 3500);
}

function resetarPlacar() {
  placarJogador = 0;
  placarRival = 0;
  document.getElementById("pontos-jogador").innerText = "0";
  document.getElementById("pontos-rival").innerText = "0";
  document.getElementById("resultado").innerText = "Placar zerado! Pronto para um novo torneio.";
}

window.onload = atualizarLadoJogador;