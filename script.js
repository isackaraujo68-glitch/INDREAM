/* =========================================================
   VERSÃO DO SITE
   Muda aqui a cada parte nova (parte 14 = 0.14, parte 15 = 0.15...)
   ========================================================= */

var VERSAO = "0.14";
document.getElementById("versao").textContent = "v" + VERSAO;


/* =========================================================
   PEGANDO OS ELEMENTOS DA PÁGINA
   ========================================================= */

var botao = document.getElementById("start-button");
var menu = document.getElementById("start-menu");
var abrir = document.getElementById("abrir-janela");
var janela = document.getElementById("janela");
var fechar = document.getElementById("fechar-janela");
var maximizar = document.getElementById("maximizar-janela");
var relogio = document.getElementById("relogio");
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

var janelaConfig = document.getElementById("janela-config");
var abrirConfig = document.getElementById("abrir-config");
var fecharConfig = document.getElementById("fechar-config");
var okConfig = document.getElementById("ok-config");
var cfgVhs = document.getElementById("cfg-vhs");
var cfgOlhos = document.getElementById("cfg-olhos");
var cfgMensagens = document.getElementById("cfg-mensagens");
var cfgCena = document.getElementById("cfg-cena");
var cfgBarraXp = document.getElementById("cfg-barra-xp");
var cfgBarraClassica = document.getElementById("cfg-barra-classica");


/* =========================================================
   CONFIGURAÇÕES SALVAS
   Fica guardado no navegador (localStorage), então quando
   a pessoa volta pro site, as escolhas continuam iguais.
   ========================================================= */

var config = {
  vhs: true,
  olhos: true,
  mensagens: true,
  volume: 60,
  mudo: false,
  cena: "auto",     // "auto", "dia", "tarde" ou "noite"
  barra: "xp"       // "xp" ou "classica"
};

function carregarConfig() {
  try {
    var salvo = localStorage.getItem("indream-config");
    if (salvo) {
      var dados = JSON.parse(salvo);
      for (var chave in dados) {
        config[chave] = dados[chave];
      }
    }
  } catch (erro) {
    // se o navegador bloquear, só usa o padrão
  }
}

function salvarConfig() {
  try {
    localStorage.setItem("indream-config", JSON.stringify(config));
  } catch (erro) {}
}

carregarConfig();


/* =========================================================
   JANELAS: ARRASTAR E TRAZER PRA FRENTE
   Funciona em qualquer janela com a classe "janela-xp".
   ========================================================= */

var zTopo = 10;

function trazerPraFrente(jan) {
  zTopo = zTopo + 1;
  jan.style.zIndex = zTopo;
}

function tornarArrastavel(jan) {
  var alca = jan.querySelector(".titulo");
  var difX = 0;
  var difY = 0;
  var arrastando = false;

  // tocar em qualquer parte da janela traz ela pra frente
  jan.addEventListener("pointerdown", function() {
    trazerPraFrente(jan);
  });

  alca.addEventListener("pointerdown", function(e) {
    // não arrasta se tocou num botão ou se tá em tela cheia
    if (e.target.closest("button")) return;
    if (jan.classList.contains("cheia")) return;

    var caixa = jan.getBoundingClientRect();
    difX = e.clientX - caixa.left;
    difY = e.clientY - caixa.top;
    arrastando = true;
    alca.setPointerCapture(e.pointerId);
  });

  alca.addEventListener("pointermove", function(e) {
    if (!arrastando) return;

    var largura = jan.offsetWidth;
    var x = e.clientX - difX;
    var y = e.clientY - difY;

    // não deixa a janela sumir da tela
    var alturaBarra = 40;
    if (x < 60 - largura) x = 60 - largura;
    if (x > window.innerWidth - 60) x = window.innerWidth - 60;
    if (y < 0) y = 0;
    if (y > window.innerHeight - alturaBarra - 30) y = window.innerHeight - alturaBarra - 30;

    jan.style.left = x + "px";
    jan.style.top = y + "px";
  });

  alca.addEventListener("pointerup", function() {
    arrastando = false;
  });

  alca.addEventListener("pointercancel", function() {
    arrastando = false;
  });
}

tornarArrastavel(janela);
tornarArrastavel(janelaConfig);
tornarArrastavel(document.getElementById("janela-lixeira"));
tornarArrastavel(document.getElementById("janela-notas"));


/* =========================================================
   MENU INICIAR E JANELA DAS ESTÉTICAS
   ========================================================= */

botao.onclick = function() {
  menu.classList.toggle("hidden");
};

abrir.onclick = function() {
  janela.classList.remove("hidden");
  menu.classList.add("hidden");
  trazerPraFrente(janela);
};

fechar.onclick = function() {
  janela.classList.add("hidden");
};

maximizar.onclick = function() {
  janela.classList.toggle("cheia");
};


/* =========================================================
   JANELA DE CONFIGURAÇÕES
   ========================================================= */

function aplicarConfig() {
  // efeito VHS
  if (config.vhs) {
    document.body.classList.remove("sem-vhs");
  } else {
    document.body.classList.add("sem-vhs");
  }

  // barra de tarefas XP ou clássica
  if (config.barra === "classica") {
    document.body.classList.add("barra-classica");
  } else {
    document.body.classList.remove("barra-classica");
  }

  // dia, pôr do sol ou noite
  aplicarCena();

  // marca as caixinhas de acordo com o que tá salvo
  cfgVhs.checked = config.vhs;
  cfgOlhos.checked = config.olhos;
  cfgMensagens.checked = config.mensagens;
  cfgCena.value = config.cena;
  cfgBarraXp.checked = (config.barra === "xp");
  cfgBarraClassica.checked = (config.barra === "classica");
}

// descobre qual cena mostrar
function cenaDeAgora() {
  if (config.cena !== "auto") {
    return config.cena;
  }
  // automático: segue o relógio
  var hora = new Date().getHours();
  if (hora >= 6 && hora < 17) return "dia";
  if (hora >= 17 && hora < 19) return "tarde";
  return "noite";
}

function aplicarCena() {
  var cena = cenaDeAgora();
  document.body.classList.remove("cena-dia", "cena-tarde", "cena-noite");
  document.body.classList.add("cena-" + cena);
}

// no automático, confere a cada minuto se já virou noite/dia
setInterval(aplicarCena, 60000);

abrirConfig.onclick = function() {
  janelaConfig.classList.remove("hidden");
  menu.classList.add("hidden");
  trazerPraFrente(janelaConfig);
};

fecharConfig.onclick = function() {
  janelaConfig.classList.add("hidden");
};

okConfig.onclick = function() {
  janelaConfig.classList.add("hidden");
};

cfgVhs.onchange = function() {
  config.vhs = cfgVhs.checked;
  salvarConfig();
  aplicarConfig();
};

cfgOlhos.onchange = function() {
  config.olhos = cfgOlhos.checked;
  salvarConfig();

  // desligou: os olhos voltam a olhar pra frente
  if (!config.olhos) {
    var irises = document.querySelectorAll(".iris");
    for (var i = 0; i < irises.length; i++) {
      irises[i].removeAttribute("transform");
    }
  }
};

cfgMensagens.onchange = function() {
  config.mensagens = cfgMensagens.checked;
  salvarConfig();
};

cfgCena.onchange = function() {
  config.cena = cfgCena.value;
  salvarConfig();
  aplicarConfig();
};

cfgBarraXp.onchange = function() {
  config.barra = "xp";
  salvarConfig();
  aplicarConfig();
};

cfgBarraClassica.onchange = function() {
  config.barra = "classica";
  salvarConfig();
  aplicarConfig();
};

aplicarConfig();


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
  if (!config.olhos) return; // desligado nas Configurações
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


/* =========================================================
   MÚSICA
   As faixas com "acordes" são geradas pelo próprio navegador
   (não precisa de arquivo). Pra colocar uma música sua, cria
   uma pasta "musicas" no GitHub, sobe o MP3 lá e adiciona aqui:
     { nome: "minha musica", arquivo: "musicas/minha-musica.mp3" }
   ========================================================= */

var faixas = [
  {
    nome: "sonho_01.wav",
    bpm: 64,
    som: "sine",
    // cada acorde é uma lista de notas (números MIDI: 60 = dó do meio)
    acordes: [[48, 55, 59, 64, 67], [45, 52, 55, 60, 64], [41, 48, 52, 57, 60], [43, 50, 55, 59, 62]]
  },
  {
    nome: "piscina_vazia.mp3",
    bpm: 52,
    som: "triangle",
    acordes: [[50, 57, 61, 64, 69], [47, 54, 57, 62, 66], [43, 50, 54, 59, 62], [45, 52, 57, 61, 64]]
  },
  {
    nome: "porta_aberta_no_campo",
    bpm: 58,
    som: "sine",
    acordes: [[40, 47, 54, 55, 59], [36, 43, 52, 55, 59], [43, 50, 54, 57, 62], [38, 45, 54, 57, 60]]
  }
];

var faixaAtual = 0;
var tocando = false;

var audioCtx = null;     // o "motor" de som do navegador
var saidaPrincipal = null; // volume geral
var eco = null;            // efeito de eco/reverb
var busFaixa = null;       // volume só da faixa atual
var proximoAcorde = 0;
var indiceAcorde = 0;
var agendador = null;
var audioArquivo = new Audio(); // usado só para faixas com arquivo MP3
audioArquivo.loop = true;

var botaoTocar = document.getElementById("musica-tocar");
var botaoAnterior = document.getElementById("musica-anterior");
var botaoProxima = document.getElementById("musica-proxima");
var iconePlay = document.getElementById("icone-play");
var iconePause = document.getElementById("icone-pause");
var nomeMusicaTexto = document.getElementById("nome-musica-texto");

function notaParaFrequencia(nota) {
  return 440 * Math.pow(2, (nota - 69) / 12);
}

// cria um eco "de sonho" (reverb) a partir de um chiado que vai sumindo
function criarEco(ctx) {
  var segundos = 3.5;
  var tamanho = ctx.sampleRate * segundos;
  var impulso = ctx.createBuffer(2, tamanho, ctx.sampleRate);
  for (var canal = 0; canal < 2; canal++) {
    var dados = impulso.getChannelData(canal);
    for (var i = 0; i < tamanho; i++) {
      dados[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / tamanho, 2.5);
    }
  }
  var conv = ctx.createConvolver();
  conv.buffer = impulso;
  return conv;
}

function iniciarAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  saidaPrincipal = audioCtx.createGain();
  saidaPrincipal.connect(audioCtx.destination);

  eco = criarEco(audioCtx);
  var volumeEco = audioCtx.createGain();
  volumeEco.gain.value = 0.6;
  eco.connect(volumeEco);
  volumeEco.connect(saidaPrincipal);

  aplicarVolume();
}

// toca uma nota com volume subindo e descendo devagar
function tocarNota(destino, freq, tipo, inicio, duracao, volume, ataque) {
  var osc = audioCtx.createOscillator();
  var ganho = audioCtx.createGain();
  osc.type = tipo;
  osc.frequency.value = freq;
  osc.detune.value = (Math.random() - 0.5) * 12; // levemente desafinado, tipo fita velha

  ganho.gain.setValueAtTime(0, inicio);
  ganho.gain.linearRampToValueAtTime(volume, inicio + ataque);
  ganho.gain.linearRampToValueAtTime(0, inicio + duracao);

  osc.connect(ganho);
  ganho.connect(destino);
  osc.start(inicio);
  osc.stop(inicio + duracao + 0.1);
}

// vai agendando os acordes um pouquinho antes de precisar
function agendarMusica() {
  var faixa = faixas[faixaAtual];
  var batida = 60 / faixa.bpm;
  var duracaoAcorde = batida * 8;

  while (proximoAcorde < audioCtx.currentTime + 1) {
    var acorde = faixa.acordes[indiceAcorde % faixa.acordes.length];

    // o "colchão" do acorde
    for (var i = 0; i < acorde.length; i++) {
      tocarNota(busFaixa, notaParaFrequencia(acorde[i]), faixa.som, proximoAcorde, duracaoAcorde + 1.5, 0.05, 1.8);
    }

    // notinhas subindo (arpejo), uma oitava acima
    for (var n = 0; n < 8; n++) {
      if (Math.random() < 0.3) continue; // pula algumas pra ficar mais solto
      var nota = acorde[(n * 2) % acorde.length] + 12;
      tocarNota(busFaixa, notaParaFrequencia(nota), "sine", proximoAcorde + n * batida, batida * 1.8, 0.035, 0.02);
    }

    proximoAcorde = proximoAcorde + duracaoAcorde;
    indiceAcorde++;
  }
}

function comecarFaixa() {
  var faixa = faixas[faixaAtual];
  nomeMusicaTexto.textContent = "♪ " + faixa.nome + " ♪   ♪ " + faixa.nome + " ♪";

  // desliga a faixa anterior devagarzinho
  if (busFaixa) {
    var antigo = busFaixa;
    antigo.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1);
    setTimeout(function() { antigo.disconnect(); }, 1500);
    busFaixa = null;
  }
  clearInterval(agendador);
  audioArquivo.pause();

  if (!tocando) return;

  if (faixa.arquivo) {
    // faixa com arquivo MP3
    audioArquivo.src = faixa.arquivo;
    aplicarVolume();
    audioArquivo.play();
    return;
  }

  // faixa gerada pelo navegador
  busFaixa = audioCtx.createGain();
  busFaixa.connect(saidaPrincipal);
  busFaixa.connect(eco);
  proximoAcorde = audioCtx.currentTime + 0.1;
  indiceAcorde = 0;
  agendarMusica();
  agendador = setInterval(agendarMusica, 250);
}

function mostrarBotaoPlay() {
  if (tocando) {
    iconePlay.classList.add("hidden");
    iconePause.classList.remove("hidden");
  } else {
    iconePlay.classList.remove("hidden");
    iconePause.classList.add("hidden");
  }
}

botaoTocar.onclick = function() {
  iniciarAudio();
  audioCtx.resume();
  tocando = !tocando;
  mostrarBotaoPlay();
  comecarFaixa();
};

botaoProxima.onclick = function() {
  iniciarAudio();
  faixaAtual = (faixaAtual + 1) % faixas.length;
  comecarFaixa();
};

botaoAnterior.onclick = function() {
  iniciarAudio();
  faixaAtual = (faixaAtual - 1 + faixas.length) % faixas.length;
  comecarFaixa();
};


/* =========================================================
   VOLUME (alto-falante do lado do relógio)
   ========================================================= */

var botaoVolume = document.getElementById("botao-volume");
var painelVolume = document.getElementById("painel-volume");
var barraVolume = document.getElementById("volume");
var caixaMudo = document.getElementById("mudo");
var ondasSom = document.getElementById("ondas-som");

barraVolume.value = config.volume;
caixaMudo.checked = config.mudo;

function aplicarVolume() {
  var vol = config.mudo ? 0 : config.volume / 100;

  if (saidaPrincipal) {
    saidaPrincipal.gain.setTargetAtTime(vol, audioCtx.currentTime, 0.05);
  }
  audioArquivo.volume = vol;

  // some com as "ondinhas" do ícone quando tá mudo
  ondasSom.style.display = (vol === 0) ? "none" : "";
}

botaoVolume.onclick = function() {
  painelVolume.classList.toggle("hidden");
};

barraVolume.oninput = function() {
  config.volume = Number(barraVolume.value);
  salvarConfig();
  aplicarVolume();
};

caixaMudo.onchange = function() {
  config.mudo = caixaMudo.checked;
  salvarConfig();
  aplicarVolume();
};

// fecha o volume e o menu Iniciar quando toca em outro lugar
document.addEventListener("pointerdown", function(e) {
  if (!painelVolume.contains(e.target) && !botaoVolume.contains(e.target)) {
    painelVolume.classList.add("hidden");
  }
  if (!menu.contains(e.target) && !botao.contains(e.target)) {
    menu.classList.add("hidden");
  }
});

aplicarVolume();


/* =========================================================
   MENSAGENS ALEATÓRIAS DO SONHO
   ========================================================= */

var mensagensSonho = [
  "você já esteve aqui antes.",
  "a porta está aberta. não precisa ter pressa.",
  "não lembro de ter dormido.",
  "as nuvens estão olhando, mas tudo bem.",
  "esse lugar sentiu sua falta.",
  "erro: memória não encontrada. tentar de novo?",
  "o céu de hoje é o mesmo de 2006.",
  "tem alguém na piscina? ... não.",
  "você está seguro aqui.",
  "que horas são dentro do sonho?",
  "a música está vindo de outro quarto.",
  "o corredor ficou um pouco maior desde ontem.",
  "você lembra do cheiro da escola?",
  "arquivo 'infancia.jpg' está corrompido.",
  "a grama é macia. pode deitar um pouco.",
  "ninguém mais está online.",
  "você deixou a TV ligada.",
  "isso é uma lembrança ou um sonho?",
  "sinal perdido. procurando...",
  "acorde.",
  "o recreio nunca acabou.",
  "seu quarto continua do mesmo jeito."
];

var titulosSonho = ["indream", "sistema", "???", "lembranca.exe", "aviso", "sonho.dll"];

var botoesSonho = [
  ["OK"],
  ["OK", "Cancelar"],
  ["sim", "não"],
  ["acordar", "continuar sonhando"],
  ["lembrar", "esquecer"]
];

// tempo entre uma mensagem e outra (em segundos)
var MENSAGEM_MIN_SEG = 90;
var MENSAGEM_MAX_SEG = 240;
var MENSAGEM_PRIMEIRA_SEG = 35;
var MAX_MENSAGENS_ABERTAS = 3;

function sortear(listaQualquer) {
  return listaQualquer[Math.floor(Math.random() * listaQualquer.length)];
}

// "plim" baixinho, só se a pessoa já ligou o som alguma vez
function tocarPlim() {
  if (!audioCtx || audioCtx.state !== "running") return;
  var agora = audioCtx.currentTime;
  tocarNota(saidaPrincipal, notaParaFrequencia(84), "sine", agora, 0.6, 0.08, 0.01);
  tocarNota(saidaPrincipal, notaParaFrequencia(79), "sine", agora + 0.12, 0.9, 0.06, 0.01);
  tocarNota(eco, notaParaFrequencia(84), "sine", agora, 0.6, 0.05, 0.01);
}

var iconeInfo =
  "<svg class='msg-icone' viewBox='0 0 32 32'>" +
    "<circle cx='16' cy='16' r='14' fill='#2f73e0' stroke='#1a4cc0'/>" +
    "<circle cx='16' cy='9' r='2.2' fill='white'/>" +
    "<rect x='14' y='13' width='4' height='11' rx='1' fill='white'/>" +
  "</svg>";

var iconeAviso =
  "<svg class='msg-icone' viewBox='0 0 32 32'>" +
    "<path d='M16 3 L30 28 H2 Z' fill='#ffd23f' stroke='#b08a00' stroke-linejoin='round'/>" +
    "<rect x='14.5' y='11' width='3' height='9' rx='1' fill='#222'/>" +
    "<circle cx='16' cy='24' r='1.8' fill='#222'/>" +
  "</svg>";

// cria uma janelinha de mensagem (usada pelo sonho e pela lixeira)
function mostrarMensagem(titulo, texto, botoes, icone) {
  var jan = document.createElement("div");
  jan.className = "janela-xp janela-msg";

  // monta os botões
  var htmlBotoes = "";
  for (var i = 0; i < botoes.length; i++) {
    htmlBotoes += "<button class='botao-xp'></button>";
  }

  jan.innerHTML =
    "<div class='titulo'>" +
      "<span></span>" +
      "<div class='botoes'><button class='botao-fechar'>X</button></div>" +
    "</div>" +
    "<div class='msg-corpo'>" + icone + "<p></p></div>" +
    "<div class='linha-botoes'>" + htmlBotoes + "</div>";

  // os textos entram com textContent (jeito seguro de colocar texto)
  jan.querySelector(".titulo span").textContent = titulo;
  jan.querySelector(".msg-corpo p").textContent = texto;
  var botoesCriados = jan.querySelectorAll(".linha-botoes button");
  for (var j = 0; j < botoes.length; j++) {
    botoesCriados[j].textContent = botoes[j];
  }

  document.body.appendChild(jan);

  // posição aleatória, sem sair da tela
  var largura = jan.offsetWidth;
  var altura = jan.offsetHeight;
  var maxX = Math.max(10, window.innerWidth - largura - 10);
  var maxY = Math.max(10, window.innerHeight - 40 - altura - 10);
  jan.style.left = (10 + Math.random() * (maxX - 10)) + "px";
  jan.style.top = (10 + Math.random() * (maxY - 10)) + "px";

  trazerPraFrente(jan);
  tornarArrastavel(jan);

  // qualquer botão fecha a mensagem
  var todosBotoes = jan.querySelectorAll("button");
  for (var b = 0; b < todosBotoes.length; b++) {
    todosBotoes[b].onclick = function() {
      jan.remove();
    };
  }

  tocarPlim();
}

function mostrarMensagemSonho() {
  var abertas = document.querySelectorAll(".janela-msg").length;
  if (abertas >= MAX_MENSAGENS_ABERTAS) return;

  var icone = Math.random() < 0.5 ? iconeInfo : iconeAviso;
  mostrarMensagem(sortear(titulosSonho), sortear(mensagensSonho), sortear(botoesSonho), icone);
}

function agendarProximaMensagem(segundos) {
  setTimeout(function() {
    if (config.mensagens) {
      mostrarMensagemSonho();
    }
    var proxima = MENSAGEM_MIN_SEG + Math.random() * (MENSAGEM_MAX_SEG - MENSAGEM_MIN_SEG);
    agendarProximaMensagem(proxima);
  }, segundos * 1000);
}

agendarProximaMensagem(MENSAGEM_PRIMEIRA_SEG);


/* =========================================================
   CENÁRIO: ESTRELAS E VAGA-LUMES (aparecem de noite)
   ========================================================= */

var areaEstrelas = document.getElementById("estrelas");
for (let i = 0; i < 60; i++) {
  let estrela = document.createElement("div");
  let tamanho = 1 + Math.random() * 2;
  estrela.className = "estrela";
  estrela.style.left = Math.random() * 100 + "%";
  estrela.style.top = Math.random() * 100 + "%";
  estrela.style.width = tamanho + "px";
  estrela.style.height = tamanho + "px";
  estrela.style.animationDuration = (1.5 + Math.random() * 3) + "s";
  estrela.style.animationDelay = (-Math.random() * 3) + "s";
  areaEstrelas.appendChild(estrela);
}

var areaVagaLumes = document.getElementById("vaga-lumes");
for (let i = 0; i < 14; i++) {
  let vagaLume = document.createElement("div");
  vagaLume.className = "vaga-lume";
  vagaLume.style.left = Math.random() * 95 + "%";
  vagaLume.style.top = (62 + Math.random() * 32) + "%";
  vagaLume.style.animationDuration = (3 + Math.random() * 4) + "s";
  vagaLume.style.animationDelay = (-Math.random() * 5) + "s";
  areaVagaLumes.appendChild(vagaLume);
}


/* =========================================================
   ÍCONES DA ÁREA DE TRABALHO
   ========================================================= */

var iconeLixeira = document.getElementById("icone-lixeira");
var iconeNotas = document.getElementById("icone-notas");
var janelaLixeira = document.getElementById("janela-lixeira");
var janelaNotas = document.getElementById("janela-notas");

function abrirJanela(jan) {
  jan.classList.remove("hidden");
  trazerPraFrente(jan);
}

// marca o ícone tocado (fica azul igual no XP) e abre a janela
function clicarIcone(icone, jan) {
  var todos = document.querySelectorAll(".icone");
  for (var i = 0; i < todos.length; i++) {
    todos[i].classList.remove("selecionado");
  }
  icone.classList.add("selecionado");
  abrirJanela(jan);
}

iconeLixeira.onclick = function() {
  clicarIcone(iconeLixeira, janelaLixeira);
};

iconeNotas.onclick = function() {
  clicarIcone(iconeNotas, janelaNotas);
};

document.getElementById("fechar-lixeira").onclick = function() {
  janelaLixeira.classList.add("hidden");
};

document.getElementById("fechar-notas").onclick = function() {
  janelaNotas.classList.add("hidden");
};


/* =========================================================
   LIXEIRA
   Pra adicionar um arquivo, copia uma linha { ... } e muda.
   ========================================================= */

var arquivosLixeira = [
  { nome: "infancia.jpg", data: "12/03/2006", msg: "não foi possível abrir. o arquivo está corrompido... ou você que não lembra direito." },
  { nome: "som_do_recreio.wav", data: "05/09/2004", msg: "tocando... você ouve crianças rindo longe. o arquivo tem 0 segundos." },
  { nome: "sonho_de_terca.txt", data: "??/??/????", msg: "\"eu estava num shopping vazio e a música não parava.\"" },
  { nome: "porta_2.exe", data: "31/12/1999", msg: "essa porta não está pronta ainda. volte mais tarde." },
  { nome: "eu_de_2009.png", data: "18/07/2009", msg: "a imagem abriu, mas a pessoa na foto não é você. ou é?" },
  { nome: "piscina.mp4", data: "01/01/2001", msg: "o vídeo mostra uma piscina coberta. ninguém entra. dura 3 horas." },
  { nome: "nao_abrir.txt", data: "hoje", msg: "você abriu." },
  { nome: "senha_do_sonho.txt", data: "02/02/2002", msg: "a senha é o nome do seu primeiro bichinho de pelúcia." }
];

var listaLixeira = document.getElementById("lista-lixeira");
var contagemLixeira = document.getElementById("contagem-lixeira");

var iconeArquivo =
  "<svg class='arquivo-icone' viewBox='0 0 22 26'>" +
    "<path d='M2 1 H14 L20 7 V25 H2 Z' fill='#ffffff' stroke='#7a7a7a'/>" +
    "<path d='M14 1 V7 H20' fill='#e6e6e6' stroke='#7a7a7a'/>" +
    "<path d='M5 12 h11 M5 15 h11 M5 18 h8' stroke='#9cb8e0'/>" +
  "</svg>";

function mostrarLixeira() {
  listaLixeira.innerHTML = "";
  for (let i = 0; i < arquivosLixeira.length; i++) {
    let arquivo = arquivosLixeira[i];
    let item = document.createElement("li");
    item.innerHTML = iconeArquivo + "<div><b></b><small></small></div>";
    item.querySelector("b").textContent = arquivo.nome;
    item.querySelector("small").textContent = "excluído em " + arquivo.data;
    item.onclick = function() {
      mostrarMensagem(arquivo.nome, arquivo.msg, ["OK"], iconeAviso);
    };
    listaLixeira.appendChild(item);
  }
  contagemLixeira.textContent = arquivosLixeira.length + " itens";
}

mostrarLixeira();

// "esvaziar"... mas as lembranças voltam
document.getElementById("esvaziar-lixeira").onclick = function() {
  listaLixeira.innerHTML = "";
  contagemLixeira.textContent = "0 itens";
  setTimeout(function() {
    mostrarLixeira();
    mostrarMensagem("Lixeira", "não dá pra apagar lembranças. elas sempre voltam.", ["tudo bem"], iconeInfo);
  }, 2500);
};


/* =========================================================
   BLOCO DE NOTAS
   O "meus_sonhos.txt" a pessoa pode escrever e fica salvo.
   Os outros são só pra ler.
   ========================================================= */

var arquivosNotas = [
  {
    nome: "meus_sonhos.txt",
    editavel: true,
    texto: "escreva aqui os seus sonhos...\n\n"
  },
  {
    nome: "lembrete.txt",
    editavel: false,
    texto: "lembrete:\n\n- regar as flores do campo\n- não contar as nuvens (elas não gostam)\n- fechar a porta quando sair\n- acordar\n\n(o último item está riscado faz muito tempo)"
  },
  {
    nome: "para_quem_achar.txt",
    editavel: false,
    texto: "se você está lendo isso, você também chegou aqui.\n\no caminho quadriculado sempre leva pra mesma porta.\nnão sei o que tem do outro lado.\nquando eu chego perto, eu acordo.\n\nse você descobrir, escreve no meus_sonhos.txt\nque eu leio depois."
  },
  {
    nome: "log_do_sistema.txt",
    editavel: false,
    texto: "[00:00] sistema iniciado\n[00:00] carregando céu... ok\n[00:01] carregando nuvens... ok (elas abriram os olhos)\n[00:01] carregando lembranças... 37% \n[00:02] erro: lembrança 'aniversario_8_anos' não encontrada\n[03:33] alguém entrou\n[03:33] alguém entrou\n[03:33] alguém entrou"
  }
];

var seletorNotas = document.getElementById("arquivo-notas");
var textoNotas = document.getElementById("texto-notas");
var tituloNotas = document.getElementById("titulo-notas");
var statusNotas = document.getElementById("status-notas");

// carrega o que a pessoa já escreveu antes
try {
  var sonhosSalvos = localStorage.getItem("indream-meus-sonhos");
  if (sonhosSalvos !== null) {
    arquivosNotas[0].texto = sonhosSalvos;
  }
} catch (erro) {}

for (let i = 0; i < arquivosNotas.length; i++) {
  let opcao = document.createElement("option");
  opcao.value = i;
  opcao.textContent = arquivosNotas[i].nome;
  seletorNotas.appendChild(opcao);
}

function abrirNota(indice) {
  var nota = arquivosNotas[indice];
  textoNotas.value = nota.texto;
  textoNotas.readOnly = !nota.editavel;
  tituloNotas.textContent = nota.nome + " - Bloco de notas";
  statusNotas.textContent = nota.editavel ? "você pode escrever aqui (salva sozinho)" : "somente leitura";
}

seletorNotas.onchange = function() {
  abrirNota(Number(seletorNotas.value));
};

// salva enquanto a pessoa digita
textoNotas.oninput = function() {
  var nota = arquivosNotas[Number(seletorNotas.value)];
  if (!nota.editavel) return;
  nota.texto = textoNotas.value;
  try {
    localStorage.setItem("indream-meus-sonhos", nota.texto);
    statusNotas.textContent = "salvo ✓";
  } catch (erro) {
    statusNotas.textContent = "não deu pra salvar neste navegador";
  }
};

abrirNota(0);

// tocar no cenário tira a seleção dos ícones
document.getElementById("desktop").addEventListener("pointerdown", function(e) {
  if (!e.target.closest(".icone")) {
    var todos = document.querySelectorAll(".icone");
    for (var i = 0; i < todos.length; i++) {
      todos[i].classList.remove("selecionado");
    }
  }
});

// o cenário nunca pode "rolar" (às vezes o navegador tenta sozinho)
var cenario = document.getElementById("desktop");
cenario.addEventListener("scroll", function() {
  cenario.scrollTop = 0;
  cenario.scrollLeft = 0;
});
