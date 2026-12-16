/* =========================================================
   VERSÃO DO SITE
   Muda aqui a cada parte nova (parte 14 = 0.14, parte 15 = 0.15...)
   ========================================================= */

var VERSAO = "0.16";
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
    surgiu: 2018,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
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
    surgiu: 2018,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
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
    surgiu: 2004,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2022,    // ano aproximado em que ficou famosa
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
    surgiu: 2010,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2012,    // ano aproximado em que ficou famosa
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
    surgiu: 2019,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2019,    // ano aproximado em que ficou famosa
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
    surgiu: 1997,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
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
    surgiu: 2019,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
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
    surgiu: 2018,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "Vida simples no campo, flores, chá e pão caseiro.",
    detalhes: "Cottagecore romantiza a vida tranquila no interior: casinhas de campo, jardins floridos, piqueniques, bolos caseiros, vestidos rodados, cogumelos e animais da fazenda.",
    epoca: "Já existia no Tumblr por volta de 2018, mas explodiu em 2020, quando muita gente estava presa em casa e começou a sonhar com uma vida mais calma.",
    sensacao: "Paz e aconchego. Parece um domingo de tarde sem pressa, com cheirinho de bolo e sol entrando pela janela.",
    elementos: ["Casinhas de campo e jardins", "Flores do campo e cogumelos", "Piquenique, chá e pão caseiro", "Vestidos rodados e bordados", "Animais como galinhas, coelhos e sapos"],
    cores: ["#f6e7c8", "#c8d5a3", "#e8a8a0", "#8a6f4e", "#fffaf0"],
    imagem: ""
  },
  {
    nome: "Webcore",
    surgiu: 2019,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "A internet dos anos 90 e 2000: GIFs, cursores e sites pessoais.",
    detalhes: "Webcore celebra a internet antiga: páginas pessoais cheias de GIFs piscando, contadores de visita, fundos estrelados, cursores personalizados, janelas de bate-papo e aquele visual de \"site feito em casa\".",
    epoca: "Ele se inspira na internet do fim dos anos 90 e começo dos 2000. Como estética, ganhou nome e ficou popular por volta de 2019 e 2020 no Tumblr e no TikTok.",
    sensacao: "Nostalgia de uma internet mais livre e bagunçada, quando cada um fazia seu cantinho do jeito que queria.",
    elementos: ["GIFs animados e brilhos", "Janelas de computador e ícones antigos", "Contadores de visita e \"em construção\"", "Cursores de estrelinha", "Fundos com estrelas ou padrões repetidos"],
    cores: ["#0000ee", "#00ffff", "#ff00ff", "#c0c0c0", "#000000"],
    imagem: ""
  },
  {
    nome: "Glitchcore",
    surgiu: 2019,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "Imagens bugadas, cores estouradas e distorção de propósito.",
    detalhes: "Glitchcore usa o erro como arte: imagens com pixels quebrados, cores saturadas demais, efeitos de tela travando, textos tremidos e montagens caóticas, quase sempre bem rápidas e chamativas.",
    epoca: "Ficou popular por volta de 2019 e 2020, principalmente no TikTok, muito ligado à cena de música hyperpop.",
    sensacao: "Energia, caos e um pouco de sobrecarga. É como se o sonho estivesse travando enquanto você assiste.",
    elementos: ["Pixels quebrados e telas travadas", "Cores neon estouradas", "Texto tremido e repetido", "Montagens rápidas e caóticas", "Emojis e brilhos exagerados"],
    cores: ["#ff00c8", "#00ff3c", "#00e5ff", "#fff200", "#120024"],
    imagem: ""
  },
  {
    nome: "Nostalgiacore",
    surgiu: 2020,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "Coisas da infância dos anos 2000: DVDs, jogos e lanches.",
    detalhes: "Nostalgiacore junta tudo que lembra a infância de quem cresceu nos anos 2000: menus de DVD, videogames antigos, propagandas de brinquedo, lanches que não existem mais e fotos de câmera digital com data no canto.",
    epoca: "Ficou popular por volta de 2020 no TikTok, quando muita gente começou a postar lembranças de infância.",
    sensacao: "Saudade boa, aquele aperto no peito de \"eu lembro disso!\". Às vezes dá uma melancolia por ser algo que não volta mais.",
    elementos: ["Menus de DVD e fitas VHS", "Videogames e celulares antigos", "Fotos com data laranja no canto", "Propagandas e programas da TV", "Brinquedos e lanches da época"],
    cores: ["#ffcc66", "#66ccff", "#ff6699", "#99cc33", "#f5f0e1"],
    imagem: ""
  },
  {
    nome: "Mallsoft",
    surgiu: 2014,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2016,    // ano aproximado em que ficou famosa
    descricao: "Shopping vazio, fonte de água e música ambiente ecoando.",
    detalhes: "Mallsoft começou como um estilo de música derivado do vaporwave: músicas de elevador e de shopping, com eco e barulho de gente ao fundo, como se você estivesse num shopping enorme e vazio. O visual segue o mesmo clima.",
    epoca: "Surgiu como um subgênero do vaporwave por volta da metade dos anos 2010, na internet.",
    sensacao: "Calma estranha e solidão. Parece andar sozinho num shopping fechado, com a música ainda tocando para ninguém.",
    elementos: ["Shoppings vazios e praças de alimentação", "Fontes de água e plantas artificiais", "Escadas rolantes", "Luz suave e pisos brilhantes", "Música de elevador com eco"],
    cores: ["#f2d0e0", "#a8e0e0", "#f5efe6", "#7fb3a6", "#d9c3a5"],
    imagem: ""
  },
  {
    nome: "Fairycore",
    surgiu: 2020,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "Fadas, floresta encantada, cogumelos e brilho.",
    detalhes: "Fairycore é a estética do mundo das fadas: florestas cheias de musgo e flores, asas transparentes, cogumelos, orvalho, luzinhas e roupas leves com tons suaves, como se a magia fosse real.",
    epoca: "Ficou popular por volta de 2020 no TikTok e no Pinterest, junto com o cottagecore.",
    sensacao: "Encantamento e leveza. Parece entrar numa floresta onde qualquer coisa mágica pode acontecer.",
    elementos: ["Asas de fada e brilho", "Cogumelos e musgo", "Flores do campo e orvalho", "Luzinhas na floresta", "Roupas leves e coroas de flores"],
    cores: ["#e8d5f2", "#b5e3c3", "#fff1f8", "#c9a7e8", "#7fae7a"],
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

  // bolinhas de cor (tocando, copia o código da cor)
  detalheCores.innerHTML = "";
  for (let i = 0; i < estetica.cores.length; i++) {
    let cor = estetica.cores[i];
    let item = document.createElement("button");
    item.className = "cor-item";
    item.title = "copiar " + cor;
    item.innerHTML = "<div class='bolinha-cor'></div><span></span>";
    item.querySelector(".bolinha-cor").style.background = cor;
    item.querySelector("span").textContent = cor;
    item.onclick = function() {
      copiarTexto(cor);
    };
    detalheCores.appendChild(item);
  }
  let dica = document.createElement("div");
  dica.className = "dica-copiar";
  dica.textContent = "toque numa cor pra copiar o código";
  detalheCores.appendChild(dica);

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
  mostrarApps(); // se os apps estavam escondidos, volta a mostrar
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
  { nome: "senha_do_sonho.txt", data: "02/02/2002", msg: "eu escondi a senha num lugar do D:. procure onde ficam os lugares." }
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


/* =========================================================
   PARTE 15: JANELAS NOVAS
   ========================================================= */

var janelaTeste = document.getElementById("janela-teste");
var janelaCmd = document.getElementById("janela-cmd");
var janelaPc = document.getElementById("janela-pc");

// liga o X e o arrastar das janelas novas
var janelasNovas = [janelaTeste, janelaCmd, janelaPc];
for (let i = 0; i < janelasNovas.length; i++) {
  let jan = janelasNovas[i];
  tornarArrastavel(jan);
  jan.querySelector(".botao-fechar").onclick = function() {
    jan.classList.add("hidden");
  };
}

// abre um texto no Bloco de notas (usado pelo Meu Computador)
function abrirTextoNoBloco(nome, texto) {
  var indice = -1;
  for (var i = 0; i < arquivosNotas.length; i++) {
    if (arquivosNotas[i].nome === nome) indice = i;
  }
  if (indice === -1) {
    arquivosNotas.push({ nome: nome, editavel: false, texto: texto });
    indice = arquivosNotas.length - 1;
    var opcao = document.createElement("option");
    opcao.value = indice;
    opcao.textContent = nome;
    seletorNotas.appendChild(opcao);
  }
  seletorNotas.value = indice;
  abrirNota(indice);
  abrirJanela(janelaNotas);
}

// abre uma estética direto no detalhe (usado pelo teste)
function mostrarEsteticaPeloNome(nome) {
  for (var i = 0; i < esteticas.length; i++) {
    if (esteticas[i].nome === nome) {
      busca.value = "";
      mostrarEsteticas(esteticas);
      abrirJanela(janela);
      abrirDetalhe(esteticas[i]);
    }
  }
}

// ícones e menu Iniciar
document.getElementById("icone-pc").onclick = function() {
  clicarIcone(this, janelaPc);
  abrirPasta([]);
};
document.getElementById("icone-teste").onclick = function() {
  clicarIcone(this, janelaTeste);
  comecarTeste();
};
document.getElementById("icone-cmd").onclick = function() {
  clicarIcone(this, janelaCmd);
  focarCmd();
};

/* =========================================================
   TESTE: QUAL É A TUA ESTÉTICA?
   Cada resposta dá pontos pra uma ou mais estéticas.
   No final, a que tiver mais pontos ganha.
   ========================================================= */

var perguntasTeste = [
  {
    texto: "Qual lugar te dá mais paz?",
    opcoes: [
      { texto: "Um campo aberto com céu azul", pontos: { "Dreamcore": 2, "Frutiger Aero": 1, "Cottagecore": 1 } },
      { texto: "Um shopping vazio de madrugada", pontos: { "Mallsoft": 2, "Vaporwave": 1, "Espaços Liminares": 1 } },
      { texto: "Uma floresta cheia de cogumelos", pontos: { "Fairycore": 2, "Cottagecore": 1 } },
      { texto: "Um quarto cheio de brinquedos", pontos: { "Kidcore": 2, "Nostalgiacore": 1 } }
    ]
  },
  {
    texto: "Escolha uma combinação de cores:",
    opcoes: [
      { texto: "Azul do céu e verde grama", pontos: { "Frutiger Aero": 2, "Dreamcore": 1 } },
      { texto: "Rosa e azul neon", pontos: { "Vaporwave": 2, "Y2K": 1 } },
      { texto: "Cores estouradas e piscando", pontos: { "Glitchcore": 2, "Kidcore": 1 } },
      { texto: "Bege e amarelo de luz fluorescente", pontos: { "Espaços Liminares": 2, "Mallsoft": 1 } }
    ]
  },
  {
    texto: "Que som combina contigo?",
    opcoes: [
      { texto: "Música de elevador com eco", pontos: { "Mallsoft": 2, "Vaporwave": 1 } },
      { texto: "Abertura de desenho animado", pontos: { "Kidcore": 2, "Nostalgiacore": 1 } },
      { texto: "Barulho de internet discada", pontos: { "Webcore": 2, "Y2K": 1 } },
      { texto: "Passarinhos e vento nas folhas", pontos: { "Fairycore": 2, "Cottagecore": 1 } }
    ]
  },
  {
    texto: "Escolha um objeto:",
    opcoes: [
      { texto: "Um celular de flip brilhante", pontos: { "Y2K": 2, "Nostalgiacore": 1 } },
      { texto: "Um GIF piscando num site antigo", pontos: { "Webcore": 2, "Glitchcore": 1 } },
      { texto: "Um DVD de filme da infância", pontos: { "Nostalgiacore": 2, "Kidcore": 1 } },
      { texto: "Uma porta no meio do nada", pontos: { "Dreamcore": 2, "Weirdcore": 1 } }
    ]
  },
  {
    texto: "Que sensação você procura?",
    opcoes: [
      { texto: "Paz e aconchego", pontos: { "Cottagecore": 2, "Fairycore": 1 } },
      { texto: "Estranheza curiosa", pontos: { "Weirdcore": 2, "Espaços Liminares": 1 } },
      { texto: "Energia e caos", pontos: { "Glitchcore": 2, "Kidcore": 1 } },
      { texto: "Um futuro limpo e otimista", pontos: { "Frutiger Aero": 2, "Y2K": 1 } }
    ]
  },
  {
    texto: "Qual seria tua foto de perfil?",
    opcoes: [
      { texto: "Foto granulada escrito \"você está aí?\"", pontos: { "Weirdcore": 2, "Dreamcore": 1 } },
      { texto: "Estátua grega com fundo rosa", pontos: { "Vaporwave": 2 } },
      { texto: "Personagem com brilho e estrelinhas", pontos: { "Y2K": 1, "Fairycore": 1, "Webcore": 1 } },
      { texto: "Um corredor vazio e iluminado", pontos: { "Espaços Liminares": 2, "Mallsoft": 1 } }
    ]
  },
  {
    texto: "Qual tua hora favorita?",
    opcoes: [
      { texto: "3 da manhã", pontos: { "Espaços Liminares": 2, "Weirdcore": 1 } },
      { texto: "Meio-dia de sol", pontos: { "Frutiger Aero": 1, "Kidcore": 1, "Dreamcore": 1 } },
      { texto: "Fim de tarde", pontos: { "Vaporwave": 1, "Cottagecore": 1, "Nostalgiacore": 1 } },
      { texto: "Noite com estrelas", pontos: { "Fairycore": 2, "Dreamcore": 1 } }
    ]
  },
  {
    texto: "Na internet, você...",
    opcoes: [
      { texto: "Teria um site pessoal cheio de GIFs", pontos: { "Webcore": 3 } },
      { texto: "Faz edits com efeitos bugados", pontos: { "Glitchcore": 2, "Y2K": 1 } },
      { texto: "Salva fotos de lugares estranhos", pontos: { "Weirdcore": 1, "Espaços Liminares": 1, "Dreamcore": 1 } },
      { texto: "Assiste propagandas antigas", pontos: { "Nostalgiacore": 1, "Frutiger Aero": 1, "Mallsoft": 1 } }
    ]
  }
];

var telaTeste = document.getElementById("teste-tela");
var progressoTeste = document.getElementById("teste-progresso");
var botaoVoltarTeste = document.getElementById("teste-voltar");
var botaoAvancarTeste = document.getElementById("teste-avancar");

var passoTeste = 0;       // 0 = início, 1..8 = perguntas, 9 = resultado
var respostasTeste = [];  // guarda qual opção foi escolhida em cada pergunta

function comecarTeste() {
  passoTeste = 0;
  respostasTeste = [];
  desenharTeste();
}

function calcularResultado() {
  var placar = {};
  for (var i = 0; i < esteticas.length; i++) {
    placar[esteticas[i].nome] = 0;
  }
  for (var p = 0; p < perguntasTeste.length; p++) {
    var opcao = perguntasTeste[p].opcoes[respostasTeste[p]];
    for (var nome in opcao.pontos) {
      placar[nome] = placar[nome] + opcao.pontos[nome];
    }
  }
  // acha a maior pontuação (empate: sorteia entre as empatadas)
  var maior = -1;
  var vencedoras = [];
  for (var est in placar) {
    if (placar[est] > maior) {
      maior = placar[est];
      vencedoras = [est];
    } else if (placar[est] === maior) {
      vencedoras.push(est);
    }
  }
  var nomeVencedora = sortear(vencedoras);
  for (var k = 0; k < esteticas.length; k++) {
    if (esteticas[k].nome === nomeVencedora) return esteticas[k];
  }
}

function desenharTeste() {
  var total = perguntasTeste.length;
  telaTeste.innerHTML = "";
  progressoTeste.style.width = (passoTeste / (total + 1) * 100) + "%";
  botaoVoltarTeste.disabled = (passoTeste === 0);
  botaoAvancarTeste.textContent = "Avançar >";
  botaoAvancarTeste.disabled = false;

  // tela de início
  if (passoTeste === 0) {
    telaTeste.innerHTML =
      "<h2>Bem-vindo ao assistente de estéticas</h2>" +
      "<p>Este assistente vai descobrir qual estética combina mais com você.</p><br>" +
      "<p>São " + total + " perguntas rápidas. Não existe resposta errada, só escolha o que parecer mais com você.</p><br>" +
      "<p>Clique em <b>Avançar</b> para continuar.</p>";
    return;
  }

  // tela de resultado
  if (passoTeste > total) {
    var resultado = calcularResultado();
    progressoTeste.style.width = "100%";
    botaoAvancarTeste.textContent = "Refazer";

    var capa = "";
    if (resultado.imagem !== "") {
      capa = "<img class='teste-resultado-capa' src='" + resultado.imagem + "' alt=''>";
    } else {
      capa = "<div class='teste-resultado-capa' style='background:" + degradeDasCores(resultado.cores) + "'></div>";
    }

    telaTeste.innerHTML =
      "<p>Concluído! A tua estética é:</p>" +
      "<div class='teste-resultado-nome'></div>" +
      capa +
      "<p class='teste-resultado-desc'></p>" +
      "<div class='linha-botoes'><button class='botao-xp' id='teste-ver'>Ver estética</button></div>";
    telaTeste.querySelector(".teste-resultado-nome").textContent = resultado.nome;
    telaTeste.querySelector(".teste-resultado-desc").textContent = resultado.sensacao;
    document.getElementById("teste-ver").onclick = function() {
      mostrarEsteticaPeloNome(resultado.nome);
    };
    tocarPlim();
    return;
  }

  // tela de pergunta
  var pergunta = perguntasTeste[passoTeste - 1];
  var cabecalho = document.createElement("div");
  cabecalho.innerHTML = "<div class='teste-num'>Pergunta " + passoTeste + " de " + total + "</div><h2></h2>";
  cabecalho.querySelector("h2").textContent = pergunta.texto;
  telaTeste.appendChild(cabecalho);

  botaoAvancarTeste.disabled = (respostasTeste[passoTeste - 1] === undefined);

  for (let i = 0; i < pergunta.opcoes.length; i++) {
    let linha = document.createElement("label");
    linha.className = "teste-opcao";
    if (respostasTeste[passoTeste - 1] === i) linha.classList.add("escolhida");
    linha.innerHTML = "<input type='radio' name='resposta'><span></span>";
    linha.querySelector("span").textContent = pergunta.opcoes[i].texto;
    linha.querySelector("input").checked = (respostasTeste[passoTeste - 1] === i);
    linha.onclick = function() {
      respostasTeste[passoTeste - 1] = i;
      var todas = telaTeste.querySelectorAll(".teste-opcao");
      for (var t = 0; t < todas.length; t++) todas[t].classList.remove("escolhida");
      linha.classList.add("escolhida");
      botaoAvancarTeste.disabled = false;
    };
    telaTeste.appendChild(linha);
  }
}

botaoAvancarTeste.onclick = function() {
  if (passoTeste > perguntasTeste.length) {
    comecarTeste();
    return;
  }
  passoTeste++;
  desenharTeste();
};

botaoVoltarTeste.onclick = function() {
  if (passoTeste > 0) {
    passoTeste--;
    desenharTeste();
  }
};


/* =========================================================
   MEU COMPUTADOR
   Cada item tem um "tipo":
     "disco" ou "pasta" -> tem "itens" dentro
     "txt"              -> abre no Bloco de notas
     "img" / "som" / "exe" -> mostra uma mensagem
   ========================================================= */

var meuComputador = [
  {
    nome: "Disquete 3½ (A:)", tipo: "disquete",
    msg: "A:\\ não está acessível. O dispositivo não está pronto.\n\ninsira um disquete... ou uma lembrança."
  },
  {
    nome: "Lembranças (C:)", tipo: "disco",
    itens: [
      {
        nome: "Infância", tipo: "pasta",
        itens: [
          { nome: "aniversario_8_anos.jpg", tipo: "img", msg: "a foto está toda borrada. dá pra ver um bolo e uma vela... mas ninguém em volta." },
          { nome: "desenho_da_casa.bmp", tipo: "img", msg: "um desenho de giz de cera: uma casa, um sol e uma porta no meio do campo. igual à do lado de fora." },
          { nome: "musica_do_recreio.mid", tipo: "som", msg: "tocando...\n\nvocê reconhece a música, mas não lembra de onde." },
          { nome: "diario.txt", tipo: "txt", texto: "querido diário,\n\nhoje eu sonhei de novo com o campo.\na grama era macia e o céu tinha olhos,\nmas eles não davam medo.\n\nacho que eles só queriam que eu não fosse embora." }
        ]
      },
      {
        nome: "Escola", tipo: "pasta",
        itens: [
          { nome: "corredor_bloco_b.jpg", tipo: "img", msg: "um corredor vazio com luz amarelada. o relógio da parede marca 3:33." },
          { nome: "trabalho_de_ciencias.doc", tipo: "exe", msg: "este arquivo foi criado numa versão do sonho que não existe mais." },
          { nome: "bilhete.txt", tipo: "txt", texto: "se você achar isso, não conta pra ninguém:\n\no prompt de comando entende mais palavras do que ele mostra no \"ajuda\".\n\ntenta perguntar \"onde estou\"." }
        ]
      },
      {
        nome: "Fotos 2006", tipo: "pasta",
        itens: [
          { nome: "praia.jpg", tipo: "img", msg: "o mar está parado. tipo uma foto dentro da foto." },
          { nome: "eu_e_ninguem.jpg", tipo: "img", msg: "tem um espaço vazio do seu lado, como se alguém tivesse sido apagado." },
          { nome: "ceu.jpg", tipo: "img", msg: "só céu azul. dá uma paz enorme olhar." }
        ]
      },
      { nome: "leia_me.txt", tipo: "txt", texto: "C:\\ é onde ficam as lembranças.\nD:\\ é onde ficam os sonhos.\n\nàs vezes elas se misturam." }
    ]
  },
  {
    nome: "Sonhos (D:)", tipo: "disco",
    itens: [
      {
        nome: "Sonhos repetidos", tipo: "pasta",
        itens: [
          { nome: "a_escada_infinita.txt", tipo: "txt", texto: "eu desço a escada e ela nunca termina.\nem cada andar tem a mesma planta e o mesmo quadro torto.\n\nno andar 47 tinha uma porta aberta.\neu acordei antes de entrar." },
          { nome: "a_piscina.txt", tipo: "txt", texto: "a piscina é coberta e a água é perfeitamente parada.\nnão tem ninguém, mas o eco das vozes continua." }
        ]
      },
      {
        nome: "Lugares", tipo: "pasta",
        itens: [
          { nome: "campo.jpg", tipo: "img", msg: "o campo do lado de fora. as flores parecem se mexer quando você não está olhando." },
          { nome: "shopping_vazio.jpg", tipo: "img", msg: "a música ainda está tocando lá dentro." },
          { nome: "senha.txt", tipo: "txt", texto: "pra quem veio da lixeira:\n\na senha é a coisa que mais te observa aqui.\n(ela fica no céu)\n\nno prompt de comando, digite:\ndesbloquear <senha>" }
        ]
      },
      {
        nome: "Pessoas sem rosto", tipo: "pasta",
        itens: []
      }
    ]
  }
];

// pasta secreta, só aparece depois de digitar a senha certa no prompt
var pastaSecreta = {
  nome: "???", tipo: "pasta",
  itens: [
    { nome: "do_outro_lado.txt", tipo: "txt", texto: "você conseguiu.\n\ndo outro lado da porta tem... outro campo.\nigualzinho a esse.\nsó que lá, as nuvens estão de olhos fechados.\n\nainda não terminei de construir esse lugar.\nvolte em outra versão.\n\n- indream" },
    { nome: "porta_1.exe", tipo: "exe", msg: "carregando porta_1.exe...\n\n████████░░ 80%\n\nerro: a porta ainda está sendo construída." }
  ]
};

function segredoDesbloqueado() {
  try {
    return localStorage.getItem("indream-segredo") === "sim";
  } catch (erro) {
    return false;
  }
}

var caminhoPc = []; // lista dos índices das pastas abertas

var pcItens = document.getElementById("pc-itens");
var pcEndereco = document.getElementById("pc-endereco");
var pcStatus = document.getElementById("pc-status");
var tituloPc = document.getElementById("titulo-pc");

var iconesPc = {
  disco: "<svg viewBox='0 0 40 40'><rect x='3' y='12' width='34' height='18' rx='3' fill='#d8d4c4' stroke='#6a6a6a'/><rect x='6' y='22' width='20' height='3' fill='#9a9a9a'/><circle cx='31' cy='24' r='2' fill='#3fbd3f'/></svg>",
  disquete: "<svg viewBox='0 0 40 40'><rect x='6' y='5' width='28' height='30' rx='2' fill='#2b3a67'/><rect x='12' y='5' width='16' height='10' fill='#c0c0c0'/><rect x='10' y='20' width='20' height='13' fill='#f2f2f2'/></svg>",
  pasta: "<svg viewBox='0 0 40 40'><path d='M3 10 h12 l3 4 h19 v20 H3z' fill='#f5d36b' stroke='#b8952c'/><path d='M3 16 h34 v18 H3z' fill='#fbe08a' stroke='#b8952c'/></svg>",
  txt: "<svg viewBox='0 0 40 40'><path d='M8 3 h17 l7 7 v27 H8z' fill='#fff' stroke='#7a7a7a'/><path d='M12 15 h16 M12 19 h16 M12 23 h16 M12 27 h10' stroke='#9cb8e0' stroke-width='1.5'/></svg>",
  img: "<svg viewBox='0 0 40 40'><rect x='4' y='7' width='32' height='26' fill='#fff' stroke='#7a7a7a'/><rect x='7' y='10' width='26' height='20' fill='#8cc2fb'/><path d='M7 25 l8 -7 6 5 5 -4 7 6 v5 H7z' fill='#6cc24a'/></svg>",
  som: "<svg viewBox='0 0 40 40'><path d='M8 3 h17 l7 7 v27 H8z' fill='#fff' stroke='#7a7a7a'/><path d='M17 28 v-12 l9 -2 v12' stroke='#2a62d6' stroke-width='2' fill='none'/><circle cx='15' cy='28' r='3' fill='#2a62d6'/><circle cx='24' cy='26' r='3' fill='#2a62d6'/></svg>",
  exe: "<svg viewBox='0 0 40 40'><rect x='4' y='6' width='32' height='28' fill='#ece9d8' stroke='#6a6a6a'/><rect x='4' y='6' width='32' height='6' fill='#2a62d6'/><rect x='10' y='18' width='20' height='3' fill='#9a9a9a'/><rect x='10' y='24' width='14' height='3' fill='#9a9a9a'/></svg>"
};

// pega a lista de itens da pasta atual
function itensDaPasta(caminho) {
  var lista = meuComputador.slice();
  var nomes = ["Meu Computador"];
  for (var i = 0; i < caminho.length; i++) {
    var item = lista[caminho[i]];
    nomes.push(item.nome);
    lista = item.itens.slice();
    // a pasta secreta aparece dentro de D: quando desbloqueada
    if (item.nome === "Sonhos (D:)" && segredoDesbloqueado()) {
      lista.push(pastaSecreta);
    }
  }
  return { itens: lista, nomes: nomes };
}

function abrirPasta(caminho) {
  caminhoPc = caminho;
  var pasta = itensDaPasta(caminho);

  pcItens.innerHTML = "";
  pcEndereco.textContent = pasta.nomes.join(" \\ ");
  tituloPc.textContent = pasta.nomes[pasta.nomes.length - 1];
  document.getElementById("pc-voltar").disabled = (caminho.length === 0);
  pcStatus.textContent = pasta.itens.length + " objeto(s)";

  if (pasta.itens.length === 0) {
    pcItens.innerHTML = "<div class='pc-vazio'>Esta pasta está vazia.<br>(ou eles não querem ser vistos)</div>";
    return;
  }

  for (let i = 0; i < pasta.itens.length; i++) {
    let item = pasta.itens[i];
    let botaoItem = document.createElement("button");
    botaoItem.className = "pc-item";
    botaoItem.innerHTML = (iconesPc[item.tipo] || iconesPc.txt) + "<span></span>";
    botaoItem.querySelector("span").textContent = item.nome;
    botaoItem.onclick = function() {
      abrirItemPc(item, caminho.concat([i]));
    };
    pcItens.appendChild(botaoItem);
  }
}

function abrirItemPc(item, novoCaminho) {
  if (item.tipo === "disco" || item.tipo === "pasta") {
    abrirPasta(novoCaminho);
  } else if (item.tipo === "txt") {
    abrirTextoNoBloco(item.nome, item.texto);
  } else if (item.tipo === "disquete") {
    mostrarMensagem("Meu Computador", item.msg, ["Repetir", "Cancelar"], iconeAviso);
  } else {
    mostrarMensagem(item.nome, item.msg, ["OK"], iconeInfo);
  }
}

document.getElementById("pc-voltar").onclick = function() {
  if (caminhoPc.length > 0) {
    abrirPasta(caminhoPc.slice(0, -1));
  }
};


/* =========================================================
   PROMPT DE COMANDO
   - "comandos": aparecem no "ajuda"
   - "segredos": NÃO aparecem no "ajuda"

   PRA ADICIONAR UM SEGREDO SEU, é só colocar uma linha assim
   dentro de "segredos" (tudo minúsculo e sem acento):
     "palavra": "o que vai aparecer na tela",
   ========================================================= */

var segredos = {
  "onde estou": "C:\\Lembranças\\???\n\nlocal não encontrado.\nvocê está entre o C: e o D:.",
  "quem esta ai": "só você.\n\n(por enquanto)",
  "porta": "a porta já está aberta.\nvocê só precisa andar até ela.",
  "dormir": "você já está dormindo.",
  "ola": "olá.\nfaz tempo que ninguém digita aqui.",
  "oi": "oi.\nvocê voltou.",
  "333": "[03:33] alguém entrou\n[03:33] alguém entrou\n[03:33] alguém entrou\n[03:33] você entrou",
  "3:33": "[03:33] alguém entrou\n[03:33] alguém entrou\n[03:33] alguém entrou\n[03:33] você entrou",
  "socorro": "calma. aqui é seguro.\nas nuvens estão cuidando de você.",
  "nuvem": "as nuvens piscaram pra você.",
  "segredo": "segredos não se pedem.\nse encontram.\n\n(dica: lixeira)"
};

var saidaCmd = document.getElementById("cmd-saida");
var entradaCmd = document.getElementById("cmd-entrada");
var telaCmd = document.getElementById("cmd-tela");
var historicoCmd = [];
var posicaoHistorico = 0;

function escreverCmd(texto) {
  var linha = document.createElement("div");
  linha.textContent = texto;
  saidaCmd.appendChild(linha);
  telaCmd.scrollTop = telaCmd.scrollHeight;
}

function focarCmd() {
  setTimeout(function() { entradaCmd.focus(); }, 50);
}

// tira acento e deixa minúsculo (pra "Olá" e "ola" funcionarem igual)
function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[?!.]/g, "").replace(/\s+/g, " ").trim();
}

var comandos = {
  "ajuda": function() {
    escreverCmd(
      "comandos disponíveis:\n\n" +
      "  ajuda          mostra esta lista\n" +
      "  dir            lista as pastas\n" +
      "  cls            limpa a tela\n" +
      "  data           mostra a data\n" +
      "  hora           mostra a hora\n" +
      "  ver            mostra a versão do indream\n" +
      "  cor <nome>     muda a cor (verde, branco, rosa, azul, amarelo)\n" +
      "  musica         toca ou pausa a música\n" +
      "  abrir <nome>   abre um programa (esteticas, lixeira, notas,\n" +
      "                 teste, computador, linha, config)\n" +
      "  sonhar         mostra um sonho aleatório\n" +
      "  sair           fecha o prompt\n\n" +
      "(alguns comandos não aparecem aqui.)"
    );
  },
  "dir": function() {
    escreverCmd(
      " Pasta de C:\\indream\n\n" +
      "  <DIR>   Lembranças\n" +
      "  <DIR>   Sonhos\n" +
      "  <DIR>   Lixeira\n" +
      "          ceu.exe\n" +
      "          porta.lnk\n" +
      "          nao_acordar.bat\n\n" +
      "  6 item(s)   ∞ bytes disponíveis"
    );
  },
  "cls": function() {
    saidaCmd.innerHTML = "";
  },
  "data": function() {
    escreverCmd("a data atual é: " + new Date().toLocaleDateString("pt-BR") + "\n(ou pelo menos parece)");
  },
  "hora": function() {
    escreverCmd("a hora atual é: " + new Date().toLocaleTimeString("pt-BR") + "\n(no sonho, o tempo passa diferente)");
  },
  "ver": function() {
    escreverCmd("indream [versão " + VERSAO + "]\n(C) sonho corporation. todos os direitos sonhados.");
  },
  "musica": function() {
    botaoTocar.click();
    escreverCmd(tocando ? "♪ tocando: " + faixas[faixaAtual].nome : "música pausada.");
  },
  "sonhar": function() {
    escreverCmd("> " + sortear(mensagensSonho));
  },
  "sair": function() {
    janelaCmd.classList.add("hidden");
  },
  "acordar": function() {
    var flash = document.createElement("div");
    flash.id = "flash-acordar";
    document.body.appendChild(flash);
    setTimeout(function() { flash.remove(); }, 1300);
    escreverCmd("tentando acordar...\n\n...\n\nfalhou. você ainda está aqui.");
  },
  "olhos": function() {
    // todas as nuvens piscam juntas
    var olhos = document.querySelectorAll(".olho");
    for (var i = 0; i < olhos.length; i++) {
      olhos[i].style.animationDuration = "0.6s";
    }
    setTimeout(function() {
      for (var j = 0; j < olhos.length; j++) olhos[j].style.animationDuration = "";
    }, 3000);
    escreverCmd("elas estão olhando.");
  }
};

// comandos que precisam de algo depois, tipo "cor verde"
function comandoComArgumento(cmd, arg) {
  if (cmd === "cor") {
    var cores = { verde: "#33ff66", branco: "#ffffff", rosa: "#ff8fd8", azul: "#6fb7ff", amarelo: "#ffe066", cinza: "#c0c0c0" };
    if (cores[arg]) {
      telaCmd.style.setProperty("--cmd-cor", cores[arg]);
      escreverCmd("cor alterada para " + arg + ".");
    } else {
      escreverCmd("cores: verde, branco, rosa, azul, amarelo, cinza");
    }
    return true;
  }

  if (cmd === "abrir") {
    var programas = {
      esteticas: janela, lixeira: janelaLixeira, notas: janelaNotas,
      teste: janelaTeste, computador: janelaPc, config: janelaConfig,
      linha: janelaLinha
    };
    if (programas[arg]) {
      abrirJanela(programas[arg]);
      if (arg === "teste") comecarTeste();
      if (arg === "computador") abrirPasta([]);
      if (arg === "linha") desenharLinhaDoTempo();
      escreverCmd("abrindo " + arg + "...");
    } else {
      escreverCmd("programa não encontrado. use: esteticas, lixeira, notas, teste, computador, linha, config");
    }
    return true;
  }

  if (cmd === "desbloquear") {
    if (arg === "nuvem" || arg === "nuvens" || arg === "olho" || arg === "olhos") {
      try { localStorage.setItem("indream-segredo", "sim"); } catch (erro) {}
      escreverCmd("senha aceita.\n\numa pasta nova apareceu em Sonhos (D:).\nas nuvens estão felizes.");
      tocarPlim();
    } else if (arg === "") {
      escreverCmd("desbloquear o quê?");
    } else {
      escreverCmd("senha incorreta.\n(ela fica no céu)");
    }
    return true;
  }

  return false;
}

function executarCmd(textoDigitado) {
  escreverCmd("C:\\indream>" + textoDigitado);

  var texto = normalizar(textoDigitado);
  if (texto === "") return;

  historicoCmd.push(textoDigitado);
  posicaoHistorico = historicoCmd.length;

  // 1) comando normal
  if (comandos[texto]) {
    comandos[texto]();
    return;
  }

  // 2) segredo
  if (segredos[texto]) {
    escreverCmd(segredos[texto]);
    return;
  }

  // 3) comando com argumento
  var partes = texto.split(" ");
  var cmd = partes[0];
  var arg = partes.slice(1).join(" ");
  if (comandoComArgumento(cmd, arg)) return;

  escreverCmd("'" + textoDigitado + "' não é reconhecido como um comando interno\nou externo, um programa operável ou um sonho.");
}

entradaCmd.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    executarCmd(entradaCmd.value);
    entradaCmd.value = "";
  } else if (e.key === "ArrowUp") {
    // seta pra cima: comando anterior
    if (posicaoHistorico > 0) {
      posicaoHistorico--;
      entradaCmd.value = historicoCmd[posicaoHistorico];
    }
    e.preventDefault();
  } else if (e.key === "ArrowDown") {
    if (posicaoHistorico < historicoCmd.length - 1) {
      posicaoHistorico++;
      entradaCmd.value = historicoCmd[posicaoHistorico];
    } else {
      posicaoHistorico = historicoCmd.length;
      entradaCmd.value = "";
    }
    e.preventDefault();
  }
});

// tocar na tela preta foca o lugar de digitar
telaCmd.addEventListener("click", function() {
  entradaCmd.focus();
});

escreverCmd("indream [versão " + VERSAO + "]\n(C) sonho corporation. todos os direitos sonhados.\n\ndigite \"ajuda\" para ver os comandos.\n");


/* =========================================================
   PARTE 16
   ========================================================= */

var janelaLinha = document.getElementById("janela-linha");
tornarArrastavel(janelaLinha);
janelaLinha.querySelector(".botao-fechar").onclick = function() {
  janelaLinha.classList.add("hidden");
};

// ícone de Estéticas na área de trabalho
document.getElementById("icone-esteticas").onclick = function() {
  clicarIcone(this, janela);
};

// ícone da Linha do tempo
document.getElementById("icone-linha").onclick = function() {
  clicarIcone(this, janelaLinha);
  desenharLinhaDoTempo();
};


/* ----- COPIAR COR ----- */

var avisoCopiado = document.getElementById("aviso-copiado");
var tempoAviso = null;

function mostrarAvisoCopiado(texto) {
  avisoCopiado.textContent = texto;
  avisoCopiado.classList.remove("hidden");
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(function() {
    avisoCopiado.classList.add("hidden");
  }, 1600);
}

function copiarTexto(texto) {
  // jeito moderno
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texto).then(function() {
      mostrarAvisoCopiado(texto + " copiada!");
    }, function() {
      copiarJeitoAntigo(texto);
    });
  } else {
    copiarJeitoAntigo(texto);
  }
}

// jeito antigo (funciona em navegadores mais velhos)
function copiarJeitoAntigo(texto) {
  var campo = document.createElement("textarea");
  campo.value = texto;
  campo.style.position = "fixed";
  campo.style.opacity = "0";
  document.body.appendChild(campo);
  campo.select();
  try {
    document.execCommand("copy");
    mostrarAvisoCopiado(texto + " copiada!");
  } catch (erro) {
    mostrarAvisoCopiado("não deu pra copiar: " + texto);
  }
  campo.remove();
}


/* ----- PLAY ▶ = ESCONDER / MOSTRAR OS APPS ----- */

var botaoPlay = document.getElementById("vhs-play");

function esconderApps() {
  document.body.classList.add("apps-escondidos");
  botaoPlay.textContent = "❚❚ PAUSE";
}

function mostrarApps() {
  document.body.classList.remove("apps-escondidos");
  botaoPlay.textContent = "PLAY ▶";
}

botaoPlay.onclick = function() {
  if (document.body.classList.contains("apps-escondidos")) {
    mostrarApps();
  } else {
    esconderApps();
  }
};


/* ----- MENU: CRÉDITOS E COMUNIDADE (em breve) ----- */

document.getElementById("abrir-creditos").onclick = function() {
  menu.classList.add("hidden");
  mostrarMensagem("Créditos", "em breve...\nessa parte ainda está sendo sonhada.", ["OK"], iconeInfo);
};

document.getElementById("abrir-comunidade").onclick = function() {
  menu.classList.add("hidden");
  mostrarMensagem("Comunidade", "em breve...\nlogo outras pessoas vão poder sonhar aqui com você.", ["OK"], iconeInfo);
};


/* ----- ACORDAR (antigo "Desligar") ----- */

function acordar() {
  menu.classList.add("hidden");

  // pausa a música, porque a pessoa "acordou"
  if (tocando) botaoTocar.click();

  // 1) a tela encolhe igual TV de tubo desligando
  document.body.classList.add("tv-desligando");

  setTimeout(function() {
    // 2) fica tudo preto com as mensagens
    document.body.classList.remove("tv-desligando");
    document.body.classList.add("acordado");

    var tela = document.createElement("div");
    tela.id = "tela-acordar";
    tela.innerHTML =
      "<p id='acordar-1'>você acordou.</p>" +
      "<p id='acordar-2'>...ou não?</p>" +
      "<button id='voltar-dormir'>voltar a dormir</button>";
    document.body.appendChild(tela);

    setTimeout(function() { document.getElementById("acordar-1").classList.add("aparecer"); }, 600);
    setTimeout(function() { document.getElementById("acordar-2").classList.add("aparecer"); }, 3000);
    setTimeout(function() { document.getElementById("voltar-dormir").classList.add("aparecer"); }, 4500);

    document.getElementById("voltar-dormir").onclick = voltarADormir;
  }, 750);
}

function voltarADormir() {
  var tela = document.getElementById("tela-acordar");
  if (tela) tela.remove();
  document.body.classList.remove("acordado");

  // 3) a TV liga de novo (a mesma animação, ao contrário)
  document.body.classList.add("tv-ligando");
  setTimeout(function() {
    document.body.classList.remove("tv-ligando");
  }, 750);
}

document.getElementById("botao-acordar").onclick = acordar;


/* ----- LINHA DO TEMPO ----- */

var areaLinha = document.getElementById("linha-do-tempo");

function desenharLinhaDoTempo() {
  // junta tudo por ano: { 2020: [ {estetica, tipo}, ... ], ... }
  var porAno = {};

  for (var i = 0; i < esteticas.length; i++) {
    var est = esteticas[i];
    if (!porAno[est.surgiu]) porAno[est.surgiu] = [];

    if (est.surgiu === est.famosa) {
      porAno[est.surgiu].push({ estetica: est, tipo: "surgiu e ficou famosa" });
    } else {
      porAno[est.surgiu].push({ estetica: est, tipo: "surgiu" });
      if (!porAno[est.famosa]) porAno[est.famosa] = [];
      porAno[est.famosa].push({ estetica: est, tipo: "ficou famosa" });
    }
  }

  // anos em ordem
  var anos = Object.keys(porAno).map(Number).sort(function(a, b) { return a - b; });

  areaLinha.innerHTML = "";

  for (let a = 0; a < anos.length; a++) {
    let ano = anos[a];
    let linhaAno = document.createElement("div");
    linhaAno.className = "ano-linha";
    linhaAno.innerHTML = "<div class='ano-numero'>" + ano + "</div><div class='ano-eventos'></div>";
    let eventos = linhaAno.querySelector(".ano-eventos");

    for (let e = 0; e < porAno[ano].length; e++) {
      let evento = porAno[ano][e];
      let chip = document.createElement("button");
      chip.className = "evento-linha" + (evento.tipo === "surgiu" ? " surgiu" : "");
      chip.innerHTML = "<span class='evento-cor'></span><span><b></b><br><span class='evento-tipo'></span></span>";
      chip.querySelector(".evento-cor").style.background = degradeDasCores(evento.estetica.cores);
      chip.querySelector("b").textContent = evento.estetica.nome;
      chip.querySelector(".evento-tipo").textContent = evento.tipo;
      chip.onclick = function() {
        mostrarEsteticaPeloNome(evento.estetica.nome);
      };
      eventos.appendChild(chip);
    }

    areaLinha.appendChild(linhaAno);
  }

  // marca o ano de hoje no final
  var hoje = document.createElement("div");
  hoje.className = "ano-linha ano-hoje";
  hoje.innerHTML = "<div class='ano-numero'>" + new Date().getFullYear() + "</div><div class='ano-eventos'><span class='evento-tipo'>hoje: todas elas vivem aqui no indream ✨</span></div>";
  areaLinha.appendChild(hoje);
}
