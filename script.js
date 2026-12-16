/* =========================================================
   PEGANDO OS ELEMENTOS DA PÁGINA
   ========================================================= */

var botao = document.getElementById("start-button");
var menu = document.getElementById("start-menu");
var abrir = document.getElementById("abrir-janela");
var janela = document.getElementById("janela");
var fechar = document.getElementById("fechar-janela");
var maximizar = document.getElementById("maximizar-janela");
var relogio = document.getElementById("tray");
var vhsData = document.getElementById("vhs-data");

var lista = document.getElementById("lista-esteticas");
var busca = document.getElementById("busca-esteticas");

var detalhe = document.getElementById("detalhe-estetica");
var detalheNome = document.getElementById("detalhe-nome");
var detalheImagem = document.getElementById("detalhe-imagem");
var detalheCapa = document.getElementById("detalhe-capa");
var detalheTexto = document.getElementById("detalhe-texto");
var detalheEpoca = document.getElementById("detalhe-epoca");
var detalheSensacao = document.getElementById("detalhe-sensacao");
var detalheElementos = document.getElementById("detalhe-elementos");
var detalheCores = document.getElementById("detalhe-cores");
var voltar = document.getElementById("voltar-lista");


/* =========================================================
   MENU INICIAR E JANELA
   ========================================================= */

botao.onclick = function() {
  menu.classList.toggle("hidden");
};

abrir.onclick = function() {
  janela.classList.remove("hidden");
  menu.classList.add("hidden");
};

fechar.onclick = function() {
  janela.classList.add("hidden");
};

maximizar.onclick = function() {
  janela.classList.toggle("cheia");
};


/* =========================================================
   RELÓGIO (barra de tarefas + data de VHS no canto)
   ========================================================= */

var meses = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

function atualizarRelogio() {
  var agora = new Date();
  var hora = agora.toLocaleTimeString("pt-BR", {hour: "2-digit", minute: "2-digit"});
  relogio.textContent = hora;

  var dia = String(agora.getDate()).padStart(2, "0");
  vhsData.textContent = meses[agora.getMonth()] + "." + dia + " " + agora.getFullYear() + "  " + hora;
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);


/* =========================================================
   ESTÉTICAS
   Para adicionar uma nova, é só copiar um bloco { ... }
   e mudar os textos. Se não tiver foto, deixa imagem: ""
   que aparece um degradê com as cores dela.
   ========================================================= */

var esteticas = [
  {
    nome: "Dreamcore",
    descricao: "Visual de sonho, nostálgico e meio estranho.",
    detalhes: "Dreamcore lembra sonhos: imagens nostálgicas e suaves que, ao mesmo tempo, passam uma sensação estranha de já ter estado ali. É comum ver céus com nuvens, quartos vazios, brinquedos antigos e lugares de infância.",
    epoca: "Começou a circular no fim dos anos 2010 em comunidades como Tumblr e Instagram e ganhou força por volta de 2020 no TikTok, muito ligada ao weirdcore.",
    sensacao: "Conforto e estranheza ao mesmo tempo. Parece uma lembrança de infância que você não sabe se aconteceu de verdade, como estar dentro de um sonho bom que pode virar esquisito a qualquer momento.",
    elementos: ["Céu azul com nuvens fofas", "Campos verdes e portas no meio do nada", "Piscinas e corredores vazios", "Brinquedos e quartos de criança", "Frases soltas tipo \"acorde\" ou \"você está seguro aqui\""],
    cores: ["#8cc2fb", "#ffffff", "#ffd6ec", "#86d957", "#fff4c9"],
    imagem: "fotos/dreamcore.jpg"
  },
  {
    nome: "Weirdcore",
    descricao: "Imagens esquisitas, granuladas, com textos soltos.",
    detalhes: "Weirdcore mistura nostalgia com estranheza de propósito. Costuma usar imagens granuladas ou de baixa qualidade, textos soltos, olhos, símbolos e interfaces antigas de computador, passando a sensação de que algo está fora do lugar.",
    epoca: "Surgiu por volta de 2018 e 2019 em comunidades online e ficou bem conhecida entre 2020 e 2021, quando se espalhou pelo TikTok e pelo YouTube.",
    sensacao: "Desconforto curioso. A imagem parece normal, mas tem algo errado que você não consegue explicar. Dá aquele frio na barriga de \"onde eu tô?\".",
    elementos: ["Fotos de baixa qualidade e granuladas", "Textos com fontes simples jogados na imagem", "Olhos e rostos fora do lugar", "Setas, estrelas e símbolos de computador antigo", "Lugares comuns que parecem errados"],
    cores: ["#1e2a78", "#e8e8e8", "#c4302b", "#2f6b2f", "#f2e64b"],
    imagem: "fotos/weirdcore.jpg"
  },
  {
    nome: "Frutiger Aero",
    descricao: "Bolhas, água, céu azul e tecnologia brilhante dos anos 2000.",
    detalhes: "Frutiger Aero é o visual otimista da tecnologia da segunda metade dos anos 2000: botões que parecem de vidro, bolhas, água cristalina, peixinhos, gramados verdes e céu limpo. Lembra muito o Windows Vista e o Windows 7, celulares antigos e propagandas daquela época.",
    epoca: "O estilo em si foi muito usado mais ou menos entre 2004 e 2013. O nome \"Frutiger Aero\" só apareceu depois, em 2017, e a estética virou moda de novo por volta de 2022 e 2023 no TikTok.",
    sensacao: "Frescor e esperança. Parece um futuro limpo, saudável e tecnológico, com um gostinho de nostalgia de quem cresceu mexendo naqueles computadores.",
    elementos: ["Bolhas e gotas de água", "Botões brilhantes que parecem vidro", "Peixes, aquários e natureza", "Céu azul com gramado verde (tipo papel de parede do Windows)", "Ícones e interfaces translúcidas"],
    cores: ["#1fa2ff", "#a6e3ff", "#7ed957", "#ffffff", "#c8f7c5"],
    imagem: ""
  },
  {
    nome: "Vaporwave",
    descricao: "Rosa e azul neon, estátuas gregas e computador dos anos 90.",
    detalhes: "Vaporwave nasceu como um gênero de música feito com trechos de músicas antigas desacelerados, e virou uma estética visual cheia de estátuas gregas, palmeiras, grades em perspectiva, janelas do Windows 95 e letras japonesas.",
    epoca: "Surgiu como gênero musical por volta de 2010 a 2012 na internet. Um dos álbuns mais famosos é \"Floral Shoppe\", de 2011. A parte visual ficou popular ao longo dos anos 2010 em sites como Tumblr.",
    sensacao: "Nostalgia de um passado que parece ter saído de uma propaganda. É uma mistura de calma, ironia e um pouco de melancolia, como estar num shopping vazio de madrugada.",
    elementos: ["Estátuas gregas", "Palmeiras e pôr do sol", "Grade em perspectiva até o horizonte", "Janelas e ícones de computador antigo", "Letras japonesas e textos com espaços largos"],
    cores: ["#ff71ce", "#01cdfe", "#05ffa1", "#b967ff", "#fffb96"],
    imagem: ""
  },
  {
    nome: "Espaços Liminares",
    descricao: "Lugares vazios de passagem que parecem pausados no tempo.",
    detalhes: "Espaços liminares (liminal spaces) são fotos de lugares feitos para passar, não para ficar: corredores, escadas, estacionamentos, escolas e shoppings, só que completamente vazios. Sem ninguém, o lugar fica estranhamente silencioso.",
    epoca: "A ideia viralizou por volta de 2019, junto com os \"Backrooms\", uma imagem de um corredor amarelo infinito que virou lenda na internet. Daí em diante virou um dos assuntos favoritos de quem gosta de dreamcore e weirdcore.",
    sensacao: "Solidão e estranheza. Você sente que deveria ter gente ali, mas não tem. É familiar e ao mesmo tempo dá vontade de sair logo.",
    elementos: ["Corredores longos e vazios", "Luz fluorescente amarelada", "Carpete e paredes iguais", "Piscinas cobertas sem ninguém", "Escolas e shoppings fechados"],
    cores: ["#d9c77a", "#f2e9c4", "#9c9b8a", "#6fa8c7", "#ffffff"],
    imagem: ""
  },
  {
    nome: "Y2K",
    descricao: "Cromado, brilho e futuro da virada do milênio.",
    detalhes: "Y2K vem de \"year 2000\" (ano 2000). É o visual da virada do milênio: tudo meio futurista, prateado, brilhante e translúcido, com muito rosa, glitter, celulares de flip e tecnologia que parecia de outro mundo.",
    epoca: "O estilo original é do fim dos anos 90 até o comecinho dos anos 2000. Ele voltou com força por volta de 2020, principalmente na moda e no TikTok.",
    sensacao: "Animação e otimismo com o futuro. É divertido, chamativo e um pouco exagerado, como se tudo fosse virar ficção científica.",
    elementos: ["Letras cromadas e prateadas", "Plástico translúcido colorido", "Glitter, estrelas e borboletas", "Celulares de flip e MP3", "Tons de rosa, lilás e azul gelo"],
    cores: ["#c0c0c0", "#ff8fd8", "#b4a7ff", "#9ff0ff", "#ffffff"],
    imagem: ""
  },
  {
    nome: "Kidcore",
    descricao: "Cores primárias, brinquedos e programas de criança.",
    detalhes: "Kidcore é a estética da infância colorida: cores bem fortes, brinquedos de plástico, giz de cera, adesivos, lancheiras e a vibe dos desenhos e programas infantis dos anos 90 e 2000.",
    epoca: "Ficou popular por volta de 2019 e 2020 no Tumblr e no TikTok, junto com outras estéticas de nostalgia.",
    sensacao: "Alegria e nostalgia de criança. Pode ser só fofinho, mas às vezes é colorido demais de um jeito que fica meio estranho, e é aí que ele encosta no dreamcore.",
    elementos: ["Cores primárias (vermelho, azul, amarelo)", "Brinquedos de plástico e blocos de montar", "Giz de cera e desenhos de criança", "Adesivos, arco-íris e estrelinhas", "Quartos e parquinhos coloridos"],
    cores: ["#ff3b30", "#ffcc00", "#007aff", "#34c759", "#ff9500"],
    imagem: ""
  },
  {
    nome: "Cottagecore",
    descricao: "Vida simples no campo, flores, chá e pão caseiro.",
    detalhes: "Cottagecore romantiza a vida tranquila no interior: casinhas de campo, jardins floridos, piqueniques, bolos caseiros, vestidos rodados, cogumelos e animais da fazenda.",
    epoca: "Já existia no Tumblr por volta de 2018, mas explodiu em 2020, quando muita gente estava presa em casa e começou a sonhar com uma vida mais calma.",
    sensacao: "Paz e aconchego. Parece um domingo de tarde sem pressa, com cheirinho de bolo e sol entrando pela janela.",
    elementos: ["Casinhas de campo e jardins", "Flores do campo e cogumelos", "Piquenique, chá e pão caseiro", "Vestidos rodados e bordados", "Animais como galinhas, coelhos e sapos"],
    cores: ["#f6e7c8", "#c8d5a3", "#e8a8a0", "#8a6f4e", "#fffaf0"],
    imagem: ""
  }
];


/* =========================================================
   LISTA DE ESTÉTICAS
   ========================================================= */

// cria um degradê com as cores da estética (usado quando não tem foto)
function degradeDasCores(cores) {
  return "linear-gradient(135deg, " + cores.join(", ") + ")";
}

function mostrarEsteticas(dados) {
  lista.innerHTML = "";

  if (dados.length === 0) {
    lista.innerHTML = "<li>Nenhuma estética encontrada.</li>";
  }

  for (let i = 0; i < dados.length; i++) {
    let estetica = dados[i];
    let item = document.createElement("li");

    // foto ou capa em degradê
    let foto = "";
    if (estetica.imagem !== "") {
      foto = "<img src='" + estetica.imagem + "' alt=''>";
    } else {
      foto = "<div class='capa' style='background:" + degradeDasCores(estetica.cores) + "'></div>";
    }

    // faixinha com as cores
    let faixa = "<div class='faixa-cores'>";
    for (let c = 0; c < estetica.cores.length; c++) {
      faixa += "<span style='background:" + estetica.cores[c] + "'></span>";
    }
    faixa += "</div>";

    item.innerHTML = foto + "<b>" + estetica.nome + "</b><br>" + estetica.descricao + faixa;
    item.onclick = function() {
      abrirDetalhe(estetica);
    };
    lista.appendChild(item);
  }
}

mostrarEsteticas(esteticas);


/* =========================================================
   DETALHE DE UMA ESTÉTICA
   ========================================================= */

function abrirDetalhe(estetica) {
  busca.classList.add("hidden");

  detalheNome.textContent = estetica.nome;
  detalheTexto.textContent = estetica.detalhes;
  detalheEpoca.textContent = estetica.epoca;
  detalheSensacao.textContent = estetica.sensacao;

  // foto ou capa em degradê
  if (estetica.imagem !== "") {
    detalheImagem.src = estetica.imagem;
    detalheImagem.classList.remove("hidden");
    detalheCapa.classList.add("hidden");
  } else {
    detalheImagem.classList.add("hidden");
    detalheCapa.style.background = degradeDasCores(estetica.cores);
    detalheCapa.classList.remove("hidden");
  }

  // lista de elementos
  detalheElementos.innerHTML = "";
  for (let i = 0; i < estetica.elementos.length; i++) {
    let li = document.createElement("li");
    li.textContent = estetica.elementos[i];
    detalheElementos.appendChild(li);
  }

  // bolinhas de cor
  detalheCores.innerHTML = "";
  for (let i = 0; i < estetica.cores.length; i++) {
    let bolinha = document.createElement("div");
    bolinha.className = "bolinha-cor";
    bolinha.style.background = estetica.cores[i];
    bolinha.title = estetica.cores[i];
    detalheCores.appendChild(bolinha);
  }

  lista.classList.add("hidden");
  detalhe.classList.remove("hidden");
  document.querySelector(".conteudo").scrollTop = 0;
}

voltar.onclick = function() {
  busca.classList.remove("hidden");
  detalhe.classList.add("hidden");
  lista.classList.remove("hidden");
};


/* =========================================================
   BUSCA
   ========================================================= */

busca.oninput = function() {
  var termo = busca.value.toLowerCase();
  var resultado = [];

  for (let i = 0; i < esteticas.length; i++) {
    let texto = (esteticas[i].nome + " " + esteticas[i].descricao).toLowerCase();
    if (texto.includes(termo)) {
      resultado.push(esteticas[i]);
    }
  }

  mostrarEsteticas(resultado);
};


/* =========================================================
   CENÁRIO: NUVENS COM OLHOS
   ========================================================= */

// x e y em % da tela, tam = tamanho, vel = segundos pra andar
var nuvensConfig = [
  { x: 2,  y: 5,  tam: 34, vel: 40, piscar: 5 },
  { x: 58, y: 3,  tam: 28, vel: 55, piscar: 7 },
  { x: 30, y: 14, tam: 22, vel: 35, piscar: 4.5 },
  { x: 70, y: 22, tam: 30, vel: 48, piscar: 8 },
  { x: -6, y: 30, tam: 26, vel: 60, piscar: 6 }
];

var areaNuvens = document.getElementById("nuvens");

function criarNuvem(cfg, n) {
  var div = document.createElement("div");
  div.className = "nuvem";
  div.style.left = cfg.x + "%";
  div.style.top = cfg.y + "%";
  div.style.width = cfg.tam + "vmin";
  div.style.animationDuration = cfg.vel + "s";
  div.style.animationDelay = (-n * 7) + "s";

  div.innerHTML =
    "<svg viewBox='0 0 200 110'>" +
      "<defs>" +
        "<linearGradient id='nuvem-grad-" + n + "' x1='0' y1='0' x2='0' y2='1'>" +
          "<stop offset='0.4' stop-color='#ffffff'/>" +
          "<stop offset='1' stop-color='#dbe6f7'/>" +
        "</linearGradient>" +
        "<clipPath id='olho-clip-" + n + "'>" +
          "<path d='M72 64 Q105 38 138 64 Q105 90 72 64Z'/>" +
        "</clipPath>" +
      "</defs>" +
      "<g fill='url(#nuvem-grad-" + n + ")'>" +
        "<ellipse cx='100' cy='76' rx='92' ry='28'/>" +
        "<circle cx='58' cy='60' r='32'/>" +
        "<circle cx='104' cy='44' r='42'/>" +
        "<circle cx='150' cy='60' r='30'/>" +
      "</g>" +
      "<g class='olho' style='animation-duration:" + cfg.piscar + "s'>" +
        "<path d='M72 64 Q105 38 138 64 Q105 90 72 64Z' fill='#fffdf6'/>" +
        "<g clip-path='url(#olho-clip-" + n + ")'>" +
          "<g class='iris'>" +
            "<circle cx='105' cy='64' r='13' fill='#5b8fd9'/>" +
            "<circle cx='105' cy='64' r='6' fill='#14121c'/>" +
            "<circle cx='101' cy='60' r='2.6' fill='#ffffff'/>" +
          "</g>" +
        "</g>" +
        "<path d='M72 64 Q105 38 138 64 Q105 90 72 64Z' fill='none' stroke='#3a3550' stroke-width='2.5'/>" +
        "<path d='M84 53 l-5 -7 M96 47 l-2 -8 M108 46 l1 -8 M120 49 l4 -7 M130 55 l6 -6' stroke='#3a3550' stroke-width='2' stroke-linecap='round'/>" +
      "</g>" +
    "</svg>";

  areaNuvens.appendChild(div);
}

for (let i = 0; i < nuvensConfig.length; i++) {
  criarNuvem(nuvensConfig[i], i);
}

// os olhos seguem o dedo/mouse
document.addEventListener("pointermove", function(e) {
  var irises = document.querySelectorAll(".iris");
  for (let i = 0; i < irises.length; i++) {
    let caixa = irises[i].closest("svg").getBoundingClientRect();
    let centroX = caixa.left + caixa.width * 0.525;
    let centroY = caixa.top + caixa.height * 0.58;
    let angulo = Math.atan2(e.clientY - centroY, e.clientX - centroX);
    let dx = Math.cos(angulo) * 9;
    let dy = Math.sin(angulo) * 5;
    irises[i].setAttribute("transform", "translate(" + dx + " " + dy + ")");
  }
});


/* =========================================================
   CENÁRIO: CAMINHO QUADRICULADO ATÉ A PORTA
   ========================================================= */

var caminho = document.getElementById("caminho");
var linhas = 14;
var colunas = 6;

// distância (0 = perto, 1 = longe) vira altura na tela, com perspectiva
function alturaNaTela(t) {
  var k = 5;
  var p = (1 - 1 / (1 + k * t)) / (1 - 1 / (1 + k));
  return 100 - p * 100;
}

// metade da largura do caminho naquela altura (largo embaixo, fino em cima)
function meiaLargura(y) {
  return 4.5 + (45 - 4.5) * (y / 100);
}

var quadrados = "";
for (let i = 0; i < linhas; i++) {
  let y0 = alturaNaTela(i / linhas);
  let y1 = alturaNaTela((i + 1) / linhas);
  let m0 = meiaLargura(y0);
  let m1 = meiaLargura(y1);

  for (let j = 0; j < colunas; j++) {
    let a = -1 + (2 * j) / colunas;
    let b = -1 + (2 * (j + 1)) / colunas;
    let cor = (i + j) % 2 === 0 ? "#2b1a14" : "#efe3cb";
    let pontos =
      (50 + a * m0) + "," + y0 + " " +
      (50 + b * m0) + "," + y0 + " " +
      (50 + b * m1) + "," + y1 + " " +
      (50 + a * m1) + "," + y1;
    quadrados += "<polygon points='" + pontos + "' fill='" + cor + "'/>";
  }
}

// névoa que deixa o caminho sumindo lá no fundo
quadrados =
  "<defs><linearGradient id='nevoa' x1='0' y1='0' x2='0' y2='1'>" +
    "<stop offset='0' stop-color='#e6f3ff' stop-opacity='0.75'/>" +
    "<stop offset='0.6' stop-color='#e6f3ff' stop-opacity='0'/>" +
  "</linearGradient></defs>" +
  quadrados +
  "<polygon points='45.5,0 54.5,0 95,100 5,100' fill='url(#nevoa)'/>";

caminho.innerHTML = quadrados;


/* =========================================================
   CENÁRIO: FLORES E CAPIM NA PLANÍCIE
   ========================================================= */

var areaFlores = document.getElementById("flores");
var coresPetalas = ["#ffffff", "#ffd1e8", "#fff3a0", "#d9c8ff", "#ffb3c7"];

for (let i = 0; i < 70; i++) {
  // y entre 70% e 98% da tela (só na planície)
  let y = 70 + Math.random() * 28;
  let x = Math.random() * 100;

  // quanto mais perto (mais embaixo), maior
  let perto = (y - 70) / 28;

  // não colocar flor em cima do caminho
  if (Math.abs(x - 50) < 6 + perto * 22) {
    continue;
  }

  if (Math.random() < 0.35) {
    let capim = document.createElement("div");
    capim.className = "capim";
    capim.style.left = x + "%";
    capim.style.top = y + "%";
    capim.style.transform = "scale(" + (0.6 + perto * 1.4) + ")";
    areaFlores.appendChild(capim);
    continue;
  }

  let tamanho = 3 + perto * 7;
  let petala = coresPetalas[Math.floor(Math.random() * coresPetalas.length)];
  let flor = document.createElement("div");
  flor.className = "flor";
  flor.style.left = x + "%";
  flor.style.top = y + "%";
  flor.style.width = tamanho + "px";
  flor.style.height = tamanho + "px";
  flor.style.animationDelay = (-Math.random() * 3) + "s";

  // as pétalas são sombras em volta do miolo
  let p = tamanho * 0.75;
  flor.style.boxShadow =
    "0 " + (-p) + "px 0 " + petala + ", " +
    "0 " + p + "px 0 " + petala + ", " +
    (-p) + "px 0 0 " + petala + ", " +
    p + "px 0 0 " + petala;

  areaFlores.appendChild(flor);
}
