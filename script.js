/* =========================================================
   VERSÃO DO SITE
   Muda aqui a cada parte nova (parte 14 = 0.14, parte 15 = 0.15...)
   ========================================================= */

var VERSAO = "0.19.9";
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
var cfgRelogioReal = document.getElementById("cfg-relogio-real");
var cfgRelogioAjustar = document.getElementById("cfg-relogio-ajustar");
var cfgHora = document.getElementById("cfg-hora");
var cfgEscuro = document.getElementById("cfg-escuro");
var cfgTextoGrande = document.getElementById("cfg-texto-grande");
var cfgLeitura = document.getElementById("cfg-leitura");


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
  ajusteRelogio: 0, // diferença (em milissegundos) entre o relógio do site e o do aparelho
  escuro: false,    // acessibilidade: janelas escuras
  textoGrande: false, // acessibilidade: texto maior
  leitura: false,     // acessibilidade: botão de ler em voz alta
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

  // acessibilidade
  document.body.classList.toggle("janelas-escuras", !!config.escuro);
  document.body.classList.toggle("texto-grande", !!config.textoGrande);
  cfgEscuro.checked = !!config.escuro;
  cfgTextoGrande.checked = !!config.textoGrande;
  document.body.classList.toggle("leitura-ativa", !!config.leitura);
  cfgLeitura.checked = !!config.leitura;
  if (!config.leitura) pararLeitura();

  // relógio
  var ajustado = (config.ajusteRelogio || 0) !== 0;
  cfgRelogioReal.checked = !ajustado;
  cfgRelogioAjustar.checked = ajustado;
  var h = horaDoSite();
  cfgHora.value = String(h.getHours()).padStart(2, "0") + ":" + String(h.getMinutes()).padStart(2, "0");
}

// descobre qual cena mostrar
function cenaDeAgora() {
  if (config.cena !== "auto") {
    return config.cena;
  }
  // automático: segue o relógio do site
  var hora = horaDoSite().getHours();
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

cfgEscuro.onchange = function() {
  config.escuro = cfgEscuro.checked;
  salvarConfig();
  aplicarConfig();
};

cfgTextoGrande.onchange = function() {
  config.textoGrande = cfgTextoGrande.checked;
  salvarConfig();
  aplicarConfig();
};

cfgLeitura.onchange = function() {
  config.leitura = cfgLeitura.checked;
  salvarConfig();
  aplicarConfig();
};

// relógio: volta pra hora do aparelho
cfgRelogioReal.onchange = function() {
  config.ajusteRelogio = 0;
  salvarConfig();
  aplicarConfig();
  atualizarRelogio();
};

// relógio: a pessoa escolhe a hora
function ajustarRelogio() {
  if (!cfgHora.value) return;
  var partes = cfgHora.value.split(":");
  var agora = new Date();
  var desejada = new Date();
  desejada.setHours(Number(partes[0]), Number(partes[1]), agora.getSeconds(), 0);
  config.ajusteRelogio = desejada.getTime() - agora.getTime();
  if (config.ajusteRelogio === 0) config.ajusteRelogio = 1; // continua marcado como "ajustado"
  salvarConfig();
  aplicarConfig();
  atualizarRelogio();
}

cfgRelogioAjustar.onchange = ajustarRelogio;
cfgHora.onchange = function() {
  cfgRelogioAjustar.checked = true;
  ajustarRelogio();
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

// a hora do site (a do aparelho + o ajuste das Configurações)
function horaDoSite() {
  return new Date(Date.now() + (config.ajusteRelogio || 0));
}

function atualizarRelogio() {
  var agora = horaDoSite();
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
    imagem: "fotos/dreamcore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/weirdcore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/frutiger-aero.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/vaporwave.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/espacos-liminares.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/y2k.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/kidcore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/cottagecore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/webcore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/glitchcore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/nostalgiacore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/mallsoft.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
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
    imagem: "fotos/fairycore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
  },
  {
    nome: "Goblincore",
    surgiu: 2019,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "Musgo, cogumelos, sapos, pedrinhas e a beleza do que é \"feio\".",
    detalhes: "Goblincore celebra as partes da natureza que ninguém costuma achar bonitas: terra, musgo, cogumelos, sapos, caracóis, pedrinhas, ossinhos e coisas achadas no chão da floresta. É bagunçado, aconchegante e meio selvagem.",
    epoca: "Começou a aparecer por volta de 2019 no Tumblr e ficou conhecido em 2020 no TikTok, junto com o cottagecore e o fairycore.",
    sensacao: "Liberdade e curiosidade. Parece passar a tarde inteira revirando folhas no mato, sujo de terra e feliz.",
    elementos: ["Cogumelos e musgo", "Sapos, caracóis e minhocas", "Pedrinhas, conchas e coisas achadas no chão", "Roupas largas em tons de terra", "Potinhos com tesouros da floresta"],
    cores: ["#5b6b3a", "#8a7a4a", "#3d4a2a", "#b5a67a", "#6e4b2e"],
    imagem: "fotos/goblincore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
  },
  {
    nome: "Angelcore",
    surgiu: 2019,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "Asas, nuvens, branco, dourado e luz suave.",
    detalhes: "Angelcore é a estética dos anjos: asas de penas, auréolas, nuvens, branco, dourado e tons pastel, com luz suave, brilho e um clima de pureza e calma.",
    epoca: "Ficou popular por volta de 2019 e 2020 no Tumblr, no Pinterest e no TikTok.",
    sensacao: "Leveza e proteção. Parece flutuar acima das nuvens, num lugar calmo onde nada de ruim acontece.",
    elementos: ["Asas de penas e auréolas", "Nuvens e raios de sol", "Branco, dourado e azul-bebê", "Rendas, laços e pérolas", "Brilho suave e luz difusa"],
    cores: ["#ffffff", "#f5e6b8", "#d9e8f5", "#f2d0dc", "#e8d9a8"],
    imagem: "fotos/angelcore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
  },
  {
    nome: "Cybercore",
    surgiu: 2018,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "Tecnologia futurista, telas, códigos e neon de computador.",
    detalhes: "Cybercore mistura tecnologia e internet com um visual futurista: códigos na tela, interfaces digitais, fios, telas brilhando, cores neon e muita coisa digital, quase sempre com um toque de anime e anos 2000.",
    epoca: "Ficou conhecido por volta de 2018 a 2020 no Tumblr e no TikTok, perto do Y2K e do webcore.",
    sensacao: "Energia digital. Parece estar dentro de um computador, rodeado de telas e dados correndo.",
    elementos: ["Códigos e janelas de computador", "Telas e interfaces brilhando", "Fios, cabos e circuitos", "Cores neon com preto", "Personagens com visual tecnológico"],
    cores: ["#00f0ff", "#ff00e6", "#0a0a1f", "#7b2cff", "#c0c0c0"],
    imagem: "fotos/cybercore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
  },
  {
    nome: "Lovecore",
    surgiu: 2019,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "Corações, rosa, cartinhas e tudo sobre amor.",
    detalhes: "Lovecore é cheio de amor: corações por todo lado, tons de rosa e vermelho, cartinhas, ursinhos, laços, doces e frases fofas. Às vezes tem um toque de internet antiga, com GIFs e brilho.",
    epoca: "Ficou popular por volta de 2019 e 2020 no Tumblr e no TikTok.",
    sensacao: "Carinho e fofura. Parece receber uma cartinha escondida com um coração desenhado.",
    elementos: ["Corações de todos os tipos", "Cartinhas e envelopes", "Ursinhos e laços", "Rosa, vermelho e branco", "Doces e frases fofas"],
    cores: ["#ff4d6d", "#ffb3c6", "#ffe5ec", "#c9184a", "#ffffff"],
    imagem: "fotos/lovecore.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
  },
  {
    nome: "Dark Academia",
    surgiu: 2015,    // ano aproximado em que surgiu (linha do tempo)
    famosa: 2020,    // ano aproximado em que ficou famosa
    descricao: "Bibliotecas antigas, livros, velas e roupa de tweed.",
    detalhes: "Dark Academia é a estética das universidades clássicas e da paixão por estudar: bibliotecas antigas, livros velhos, velas, cartas escritas à mão, café, poesia, música clássica e roupas em tons escuros como marrom, bege e verde-musgo.",
    epoca: "Já circulava no Tumblr na metade dos anos 2010 e explodiu em 2020 no TikTok.",
    sensacao: "Mistério e vontade de aprender. Parece estudar sozinho numa biblioteca enorme numa noite de chuva.",
    elementos: ["Bibliotecas e livros antigos", "Velas e luz amarelada", "Cartas e cadernos escritos à mão", "Casacos, suéteres e tons escuros", "Café, chuva e música clássica"],
    cores: ["#3e2c23", "#6b4f3a", "#c9b79c", "#2f3e2c", "#1c1a17"],
    imagem: "fotos/dark-academia.jpg",
    galeria: []      // fotos extras pra Galeria, ex: ["fotos/dreamcore-2.jpg"]
  },
  {
    nome: "Synthwave",
    surgiu: 2005,
    famosa: 2011,
    descricao: "Neon rosa e roxo, grades, palmeiras e pôr do sol dos anos 80.",
    detalhes: "Synthwave é a estética de um futuro imaginado pelos anos 80: grades de neon, sol listrado, palmeiras, carros esportivos e música eletrônica cheia de sintetizadores.",
    epoca: "Começou a se formar em meados dos anos 2000 e ficou muito popular por volta de 2011, com filmes e jogos que usavam esse visual.",
    sensacao: "Nostalgia de uma época que muita gente nem viveu. Parece dirigir à noite numa estrada vazia com o rádio ligado.",
    elementos: ["Grades e linhas de neon", "Sol listrado no horizonte", "Palmeiras e carros esportivos", "Rosa, roxo e azul brilhante", "Letras cromadas e retrô"],
    cores: ["#ff2bd6", "#7b2cff", "#00e5ff", "#1a0b3b", "#ffd319"],
    imagem: "",
    galeria: []
  },
  {
    nome: "Grunge",
    surgiu: 1988,
    famosa: 1992,
    descricao: "Flanela, jeans rasgado, guitarras e um ar de descaso.",
    detalhes: "Grunge nasceu da cena musical de Seattle: roupas largas e gastas, camisas de flanela, coturnos, cabelo bagunçado, pôsteres de bandas e cores sujas e apagadas. Tem uma versão mais suave que voltou na internet.",
    epoca: "Surgiu no fim dos anos 80, estourou no começo dos anos 90 e voltou a circular na internet nos anos 2010.",
    sensacao: "Cansaço e rebeldia. Parece um quarto bagunçado com música alta e janela suja.",
    elementos: ["Camisas de flanela", "Jeans e coturnos gastos", "Pôsteres e fitas cassete", "Paredes riscadas e fotos antigas", "Tons de verde, marrom e cinza"],
    cores: ["#3b3b3b", "#6b705c", "#8c5e3c", "#b5a99a", "#1f1f1f"],
    imagem: "",
    galeria: []
  },
  {
    nome: "Light Academia",
    surgiu: 2019,
    famosa: 2021,
    descricao: "Livros, luz do dia, linho e bibliotecas claras.",
    detalhes: "Light Academia é o lado claro do Dark Academia: o mesmo amor por livros, arte e estudo, mas com luz natural, tons de bege e creme, flores, cadernos e roupas leves.",
    epoca: "Foi ganhando força em 2020 e 2021, principalmente no TikTok e no Pinterest.",
    sensacao: "Calma e curiosidade. Parece ler perto de uma janela numa tarde sem pressa.",
    elementos: ["Livros e cadernos", "Luz do sol entrando pela janela", "Linho, tricô e tons claros", "Flores secas e xícaras de chá", "Estátuas e pinturas clássicas"],
    cores: ["#f5efe6", "#e3d5c3", "#c9b79c", "#9a8c73", "#fffaf0"],
    imagem: "",
    galeria: []
  },
  {
    nome: "Cyberpunk",
    surgiu: 1982,
    famosa: 2020,
    descricao: "Cidade à noite, neon, chuva e tecnologia sem esperança.",
    detalhes: "Cyberpunk mistura tecnologia avançada com uma vida difícil: cidades cheias de neon e chuva, grandes empresas, hackers, implantes e telas por todo lado.",
    epoca: "Nasceu na ficção científica dos anos 80, com livros e filmes da época, e voltou a ficar muito famoso por volta de 2020.",
    sensacao: "Futuro sufocante e bonito ao mesmo tempo. Parece andar sozinho numa rua molhada cheia de letreiros brilhantes.",
    elementos: ["Neon e letreiros em outras línguas", "Chuva e ruas molhadas", "Implantes e peças de metal", "Hackers e telas verdes", "Prédios gigantes e escuros"],
    cores: ["#0b0f1a", "#00f0ff", "#ff2a6d", "#d1f7ff", "#7a00ff"],
    imagem: "",
    galeria: []
  },
  {
    nome: "Witchcore",
    surgiu: 2012,
    famosa: 2020,
    descricao: "Ervas, velas, cristais e tudo que lembra uma bruxa moderna.",
    detalhes: "Witchcore reúne o visual das bruxas: velas, ervas secas, cristais, caldeirões, livros de feitiço, luas e uma casa cheia de plantas. Pode ser mais fofo ou mais sombrio.",
    epoca: "Já aparecia no Tumblr nos anos 2010 e cresceu bastante por volta de 2020, com o WitchTok.",
    sensacao: "Mistério e aconchego. Parece uma cozinha com cheiro de chá e de coisa antiga.",
    elementos: ["Velas e incenso", "Ervas secas e plantas", "Cristais e fases da lua", "Livros e cadernos de feitiço", "Verde, roxo e preto"],
    cores: ["#2f3e2c", "#5b3a73", "#1b1b1b", "#c9a227", "#8fb996"],
    imagem: "",
    galeria: []
  },
  {
    nome: "Scenecore",
    surgiu: 2005,
    famosa: 2008,
    descricao: "Cabelo colorido, franja, glitter e internet do MySpace.",
    detalhes: "Scenecore vem da cultura scene: cabelo com mechas coloridas, franja de lado, acessórios em neon, listras, estrelas, caveirinhas fofas e fotos tiradas no espelho. Voltou como nostalgia nos anos 2020.",
    epoca: "Fez sucesso por volta de 2008 no MySpace e em redes da época, e ganhou uma segunda vida em 2020.",
    sensacao: "Energia exagerada e saudade. Parece um perfil antigo cheio de glitter e música emo.",
    elementos: ["Mechas e franjas coloridas", "Listras, estrelas e caveirinhas", "Neon preto e rosa", "Fotos de espelho e fundos de perfil", "Pulseiras, correntes e glitter"],
    cores: ["#ff1f8e", "#000000", "#00e5ff", "#b6ff00", "#ffffff"],
    imagem: "",
    galeria: []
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

  // segredo do ARG: escrever "happy pills" certinho
  if (termo.trim() === "happy pills") {
    mostrarArquivoHappyPills();
    return;
  }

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
  },
  {
    nome: "shopping_as_3am.mp3",
    bpm: 60,
    som: "sine",
    acordes: [[41, 48, 52, 57, 60], [40, 47, 52, 55, 59], [38, 45, 50, 53, 57], [36, 43, 48, 52, 59]]
  },
  {
    nome: "campo_depois_da_chuva.wav",
    bpm: 48,
    som: "sine",
    acordes: [[38, 45, 49, 54, 57], [35, 42, 47, 50, 54], [43, 50, 54, 59, 62], [45, 52, 57, 59, 64]]
  },
  {
    nome: "fita_rebobinada.mp3",
    bpm: 56,
    som: "triangle",
    acordes: [[45, 52, 55, 59, 64], [41, 48, 53, 57, 60], [36, 43, 52, 55, 59], [43, 50, 55, 59, 62]]
  },
  {
    nome: "porta_do_fundo.wav",
    bpm: 44,
    som: "sine",
    acordes: [[38, 45, 53, 57, 60], [34, 41, 50, 53, 57], [43, 50, 53, 58, 62], [33, 40, 45, 50, 55]]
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

  // "ouvido" que o visualizador do Rádio usa pra ver o som
  analisador = audioCtx.createAnalyser();
  analisador.fftSize = 512;
  analisador.smoothingTimeConstant = 0.8;
  saidaPrincipal.connect(analisador);

  // faz os MP3 também passarem pelo mesmo caminho (pro visualizador ver eles)
  try {
    var fonteArquivo = audioCtx.createMediaElementSource(audioArquivo);
    fonteArquivo.connect(saidaPrincipal);
    arquivoRoteado = true;
  } catch (erro) {
    arquivoRoteado = false;
  }

  aplicarVolume();
}

var analisador = null;
var arquivoRoteado = false;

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

// avisa o Rádio sempre que a música muda
var comecarFaixaOriginal = comecarFaixa;
comecarFaixa = function() {
  comecarFaixaOriginal();
  atualizarRadio();
};

function mostrarBotaoPlay() {
  if (tocando) {
    iconePlay.classList.add("hidden");
    iconePause.classList.remove("hidden");
  } else {
    iconePlay.classList.remove("hidden");
    iconePause.classList.add("hidden");
  }
}

// próxima faixa (no modo aleatório, sorteia uma)
function proximaFaixa() {
  if (radioAleatorio && faixas.length > 1) {
    var nova = faixaAtual;
    while (nova === faixaAtual) {
      nova = Math.floor(Math.random() * faixas.length);
    }
    faixaAtual = nova;
  } else {
    faixaAtual = (faixaAtual + 1) % faixas.length;
  }
}

var radioAleatorio = false;

botaoTocar.onclick = function() {
  iniciarAudio();
  audioCtx.resume();
  tocando = !tocando;
  mostrarBotaoPlay();
  comecarFaixa();
};

botaoProxima.onclick = function() {
  iniciarAudio();
  proximaFaixa();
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
  // se o MP3 passa pelo caminho do som, o volume já é controlado lá
  audioArquivo.volume = arquivoRoteado ? 1 : vol;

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

  // não atrapalha quem está desenhando no Paint
  var paint = document.getElementById("janela-paint");
  if (paint && !paint.classList.contains("hidden")) return;

  // nem quem está com a proteção de tela ou "acordado"
  if (document.body.classList.contains("acordado")) return;
  var protecaoTela = document.getElementById("protecao");
  if (protecaoTela && !protecaoTela.classList.contains("hidden")) return;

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
  { nome: "rew.vhs", data: "13/08/1998", msg: "uma fita velha sem etiqueta. escrito à caneta: \"se digitar o nome do sonho no teclado, a fita rebobina. sem teclado? bata no nome 5 vezes.\"" },
  { nome: "senha_do_sonho.txt", data: "02/02/2002", msg: "eu escondi a senha num lugar do D:. procure onde ficam os lugares." },
  { nome: "carta_nunca_enviada.txt", data: "14/02/2003", msg: "querida você,\n\n(o resto da carta foi apagado antes de você chegar.)" },
  { nome: "foto_do_recreio_3.jpg", data: "07/06/2005", msg: "tem alguém no fundo da foto, olhando pra câmera. você não lembra dele." },
  { nome: "playlist_de_madrugada.m3u", data: "03/03/2003", msg: "a lista tem 3 músicas. nenhuma delas existe." },
  { nome: "boletim_final.pdf", data: "22/12/2007", msg: "as notas estão todas em branco. só tem uma observação: \"acordou cedo demais\"." },
  { nome: "conversa_antiga.txt", data: "09/09/2006", msg: "[23:59] ninguém: você ainda está aí?\n[00:00] você: ...\n[00:00] ninguém: tudo bem. eu espero." },
  { nome: "tela_azul.bmp", data: "00/00/0000", msg: "a imagem é só um azul parado. se você ficar olhando, parece o céu lá de fora." }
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
      { texto: "Uma biblioteca antiga à luz de velas", pontos: { "Dark Academia": 2 } },
      { texto: "Um quarto cheio de brinquedos", pontos: { "Kidcore": 2, "Nostalgiacore": 1 } }
    ]
  },
  {
    texto: "Escolha uma combinação de cores:",
    opcoes: [
      { texto: "Azul do céu e verde grama", pontos: { "Frutiger Aero": 2, "Dreamcore": 1 } },
      { texto: "Rosa e azul neon", pontos: { "Vaporwave": 2, "Y2K": 1 } },
      { texto: "Cores estouradas e piscando", pontos: { "Glitchcore": 2, "Kidcore": 1 } },
      { texto: "Bege e amarelo de luz fluorescente", pontos: { "Espaços Liminares": 2, "Mallsoft": 1 } },
      { texto: "Branco, dourado e azul-bebê", pontos: { "Angelcore": 2, "Fairycore": 1 } }
    ]
  },
  {
    texto: "Que som combina contigo?",
    opcoes: [
      { texto: "Música de elevador com eco", pontos: { "Mallsoft": 2, "Vaporwave": 1 } },
      { texto: "Abertura de desenho animado", pontos: { "Kidcore": 2, "Nostalgiacore": 1 } },
      { texto: "Barulho de internet discada", pontos: { "Webcore": 2, "Y2K": 1 } },
      { texto: "Passarinhos e vento nas folhas", pontos: { "Fairycore": 2, "Cottagecore": 1 } },
      { texto: "Batida eletrônica futurista", pontos: { "Cybercore": 2, "Y2K": 1 } }
    ]
  },
  {
    texto: "Escolha um objeto:",
    opcoes: [
      { texto: "Um celular de flip brilhante", pontos: { "Y2K": 2, "Nostalgiacore": 1 } },
      { texto: "Um GIF piscando num site antigo", pontos: { "Webcore": 2, "Glitchcore": 1 } },
      { texto: "Um DVD de filme da infância", pontos: { "Nostalgiacore": 2, "Kidcore": 1 } },
      { texto: "Uma porta no meio do nada", pontos: { "Dreamcore": 2, "Weirdcore": 1 } },
      { texto: "Uma cartinha com coraçõezinhos", pontos: { "Lovecore": 2, "Kidcore": 1 } }
    ]
  },
  {
    texto: "Que sensação você procura?",
    opcoes: [
      { texto: "Paz e aconchego", pontos: { "Cottagecore": 2, "Fairycore": 1 } },
      { texto: "Estranheza curiosa", pontos: { "Weirdcore": 2, "Espaços Liminares": 1 } },
      { texto: "Energia e caos", pontos: { "Glitchcore": 2, "Kidcore": 1 } },
      { texto: "Um futuro limpo e otimista", pontos: { "Frutiger Aero": 2, "Y2K": 1 } },
      { texto: "Romance e carinho", pontos: { "Lovecore": 2, "Angelcore": 1 } }
    ]
  },
  {
    texto: "Qual seria tua foto de perfil?",
    opcoes: [
      { texto: "Foto granulada escrito \"você está aí?\"", pontos: { "Weirdcore": 2, "Dreamcore": 1 } },
      { texto: "Estátua grega com fundo rosa", pontos: { "Vaporwave": 2 } },
      { texto: "Personagem com brilho e estrelinhas", pontos: { "Y2K": 1, "Fairycore": 1, "Webcore": 1 } },
      { texto: "Um corredor vazio e iluminado", pontos: { "Espaços Liminares": 2, "Mallsoft": 1 } },
      { texto: "Um sapinho em cima de um cogumelo", pontos: { "Goblincore": 2, "Fairycore": 1 } }
    ]
  },
  {
    texto: "Qual tua hora favorita?",
    opcoes: [
      { texto: "3 da manhã", pontos: { "Espaços Liminares": 2, "Weirdcore": 1 } },
      { texto: "Meio-dia de sol", pontos: { "Frutiger Aero": 1, "Kidcore": 1, "Dreamcore": 1 } },
      { texto: "Fim de tarde", pontos: { "Vaporwave": 1, "Cottagecore": 1, "Nostalgiacore": 1 } },
      { texto: "Noite com estrelas", pontos: { "Fairycore": 2, "Dreamcore": 1 } },
      { texto: "Madrugada estudando com chuva lá fora", pontos: { "Dark Academia": 2, "Espaços Liminares": 1 } }
    ]
  },
  {
    texto: "Na internet, você...",
    opcoes: [
      { texto: "Teria um site pessoal cheio de GIFs", pontos: { "Webcore": 3 } },
      { texto: "Faz edits com efeitos bugados", pontos: { "Glitchcore": 2, "Y2K": 1 } },
      { texto: "Salva fotos de lugares estranhos", pontos: { "Weirdcore": 1, "Espaços Liminares": 1, "Dreamcore": 1 } },
      { texto: "Assiste propagandas antigas", pontos: { "Nostalgiacore": 1, "Frutiger Aero": 1, "Mallsoft": 1 } },
      { texto: "Posta fotos de pedrinhas e musgo que achou", pontos: { "Goblincore": 2 } },
      { texto: "Mexe com código e deixa tudo neon", pontos: { "Cybercore": 2, "Webcore": 1 } }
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
        nome: "Músicas", tipo: "pasta",
        itens: [
          { nome: "fita_do_carro.mp3", tipo: "som", msg: "tocando...\n\né uma música de rádio que você já ouviu, mas o refrão está faltando." },
          { nome: "toque_de_celular.mid", tipo: "som", msg: "tocando...\n\nsó dá pra ouvir 3 notas. depois, silêncio." },
          { nome: "letra_incompleta.txt", tipo: "txt", texto: "eu sei essa música.\neu sei o começo.\n\nmas toda vez que chego no meio\na música muda de lugar." }
        ]
      },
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
          { nome: "fofoca.txt", tipo: "txt", texto: "dizem que o sol também tem um olho.\n\né só tocar nele várias vezes seguidas.\n7, eu acho." },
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
        nome: "Corredores", tipo: "pasta",
        itens: [
          { nome: "corredor_sem_fim.jpg", tipo: "img", msg: "as portas se repetem. todas têm o número 3." },
          { nome: "luz_piscando.mp4", tipo: "exe", msg: "o vídeo só mostra uma lâmpada piscando. a cada piscada, o corredor fica um pouco mais comprido." },
          { nome: "aviso_na_parede.txt", tipo: "txt", texto: "AVISO\n\npor favor, não corra.\nnão há nada atrás de você.\n(provavelmente)" }
        ]
      },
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
  pdf: "<svg viewBox='0 0 40 40'><path d='M8 3 h17 l7 7 v27 H8z' fill='#fff' stroke='#7a7a7a'/><rect x='8' y='20' width='24' height='10' fill='#d32f2f'/><text x='20' y='28' text-anchor='middle' font-size='8' font-weight='bold' fill='#fff' font-family='Tahoma'>PDF</text></svg>",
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
    // o arquivo das joaninhas aparece no D: depois de pegar as 3
    if (item.nome === "Sonhos (D:)" && joaninhasCompletas()) {
      lista.push({ nome: "marcos_esta_aqui.pdf", tipo: "pdf" });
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
  } else if (item.tipo === "pdf") {
    abrirJanela(document.getElementById("janela-joaninhas"));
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
      "                 teste, computador, linha, galeria,\n" +
      "                 radio, paint, campo, config)\n" +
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
    escreverCmd("a data atual é: " + horaDoSite().toLocaleDateString("pt-BR") + "\n(ou pelo menos parece)");
  },
  "hora": function() {
    escreverCmd("a hora atual é: " + horaDoSite().toLocaleTimeString("pt-BR") + "\n(no sonho, o tempo passa diferente)");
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
      linha: janelaLinha, galeria: janelaGaleria, radio: janelaRadio,
      paint: janelaPaint, campo: janelaCampo, mensagens: janelaMensagens
    };
    if (programas[arg]) {
      abrirJanela(programas[arg]);
      if (arg === "teste") comecarTeste();
      if (arg === "computador") abrirPasta([]);
      if (arg === "linha") desenharLinhaDoTempo();
      if (arg === "galeria") abrirGaleria();
      if (arg === "campo") novoJogoCampo();
      escreverCmd("abrindo " + arg + "...");
    } else {
      escreverCmd("programa não encontrado. use: esteticas, lixeira, notas, teste, computador, linha, galeria, radio, paint, campo, config");
    }
    return true;
  }

  if (cmd === "desbloquear") {
    if (arg === "nuvem" || arg === "nuvens" || arg === "olho" || arg === "olhos") {
      try { localStorage.setItem("indream-segredo", "sim"); } catch (erro) {}
      registrarSegredo("senha");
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

  // 1983... antes de tudo
  var ano1983 = document.createElement("div");
  ano1983.className = "ano-linha ano-1983";
  ano1983.innerHTML = "<div class='ano-numero'>1983</div><div class='ano-eventos'><span class='evento-sumiu'>ela sumiu aqui...</span></div>";
  areaLinha.appendChild(ano1983);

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


/* =========================================================
   PARTE 17: GALERIA, RÁDIO, PAINT, CAMPO DE NUVENS E SEGREDOS
   ========================================================= */

var janelaGaleria = document.getElementById("janela-galeria");
var janelaRadio = document.getElementById("janela-radio");
var janelaPaint = document.getElementById("janela-paint");
var janelaCampo = document.getElementById("janela-campo");

var janelas17 = [janelaGaleria, janelaRadio, janelaPaint, janelaCampo];
for (let i = 0; i < janelas17.length; i++) {
  let jan = janelas17[i];
  tornarArrastavel(jan);
  jan.querySelector(".botao-fechar").onclick = function() {
    jan.classList.add("hidden");
  };
}

document.getElementById("icone-galeria").onclick = function() {
  clicarIcone(this, janelaGaleria);
  abrirGaleria();
};
document.getElementById("icone-radio").onclick = function() {
  clicarIcone(this, janelaRadio);
  atualizarRadio();
  desenharVisualizador();
};
document.getElementById("icone-paint").onclick = function() {
  clicarIcone(this, janelaPaint);
};
document.getElementById("icone-campo").onclick = function() {
  clicarIcone(this, janelaCampo);
  if (!campoIniciado) novoJogoCampo();
};


/* ---------------------------------------------------------
   GALERIA
   Fotos vêm de: "imagem" + "galeria" de cada estética
   e dos desenhos salvos no Paint.
   --------------------------------------------------------- */

var galeriaFiltro = document.getElementById("galeria-filtro");
var galeriaImagem = document.getElementById("galeria-imagem");
var galeriaCapa = document.getElementById("galeria-capa");
var galeriaLegenda = document.getElementById("galeria-legenda");
var galeriaMiniaturas = document.getElementById("galeria-miniaturas");
var galeriaContagem = document.getElementById("galeria-contagem");
var galeriaBaixar = document.getElementById("galeria-baixar");
var galeriaApagar = document.getElementById("galeria-apagar");

var itensGaleria = [];
var posicaoGaleria = 0;

// desenhos salvos no navegador
function lerDesenhos() {
  try {
    return JSON.parse(localStorage.getItem("indream-desenhos") || "[]");
  } catch (erro) {
    return [];
  }
}

function gravarDesenhos(lista) {
  localStorage.setItem("indream-desenhos", JSON.stringify(lista));
}

// opções do filtro
function montarFiltroGaleria() {
  var valorAntes = galeriaFiltro.value || "todas";
  galeriaFiltro.innerHTML = "<option value='todas'>Todas</option><option value='desenhos'>Meus desenhos</option><option value='achados'>???</option>";
  for (var i = 0; i < esteticas.length; i++) {
    var opcao = document.createElement("option");
    opcao.value = esteticas[i].nome;
    opcao.textContent = esteticas[i].nome;
    galeriaFiltro.appendChild(opcao);
  }
  galeriaFiltro.value = valorAntes;
}

function juntarItensGaleria(filtro) {
  var lista = [];

  if (filtro !== "desenhos") {
    for (var i = 0; i < esteticas.length; i++) {
      var est = esteticas[i];
      if (filtro !== "todas" && filtro !== est.nome) continue;

      var fotos = [];
      if (est.imagem) fotos.push(est.imagem);
      if (est.galeria) fotos = fotos.concat(est.galeria);

      if (fotos.length === 0) {
        lista.push({ tipo: "capa", cores: est.cores, legenda: est.nome + " (sem fotos ainda)" });
      }
      for (var f = 0; f < fotos.length; f++) {
        lista.push({ tipo: "foto", src: fotos[f], legenda: est.nome + (fotos.length > 1 ? " · " + (f + 1) + "/" + fotos.length : "") });
      }
    }
  }

  if (filtro === "todas" || filtro === "desenhos") {
    var desenhos = lerDesenhos();
    for (var d = 0; d < desenhos.length; d++) {
      lista.push({ tipo: "desenho", src: desenhos[d].imagem, legenda: "meu desenho · " + desenhos[d].quando, indice: d });
    }
  }

  if (filtro === "todas" || filtro === "achados") lista = lista.concat(achadosGaleria());

  return lista;
}

function abrirGaleria(filtro) {
  montarFiltroGaleria();
  if (filtro) galeriaFiltro.value = filtro;
  itensGaleria = juntarItensGaleria(galeriaFiltro.value);
  posicaoGaleria = 0;
  desenharMiniaturas();
  mostrarItemGaleria();
}

function desenharMiniaturas() {
  galeriaMiniaturas.innerHTML = "";
  for (let i = 0; i < itensGaleria.length; i++) {
    let item = itensGaleria[i];
    let mini = document.createElement("button");
    mini.className = "miniatura";
    mini.title = item.legenda;
    if (item.tipo === "capa") {
      mini.style.background = degradeDasCores(item.cores);
    } else {
      mini.style.backgroundImage = "url('" + item.src + "')";
    }
    mini.onclick = function() {
      posicaoGaleria = i;
      mostrarItemGaleria();
    };
    galeriaMiniaturas.appendChild(mini);
  }
}

function mostrarItemGaleria() {
  galeriaContagem.textContent = itensGaleria.length + " imagem(ns)";

  if (itensGaleria.length === 0) {
    galeriaImagem.classList.add("hidden");
    galeriaCapa.classList.remove("hidden");
    galeriaCapa.style.background = "#333";
    galeriaCapa.textContent = "nada aqui ainda";
    galeriaLegenda.textContent = "desenhe algo no Paint e salve na galeria!";
    galeriaBaixar.disabled = true;
    galeriaApagar.classList.add("hidden");
    return;
  }

  var item = itensGaleria[posicaoGaleria];
  galeriaLegenda.textContent = item.legenda;

  if (item.tipo === "capa") {
    galeriaImagem.classList.add("hidden");
    galeriaCapa.classList.remove("hidden");
    galeriaCapa.style.background = degradeDasCores(item.cores);
    galeriaCapa.textContent = "sem fotos ainda";
  } else {
    galeriaCapa.classList.add("hidden");
    galeriaImagem.classList.remove("hidden");
    galeriaImagem.src = item.src;
  }

  galeriaBaixar.disabled = (item.tipo === "capa");
  galeriaApagar.classList.toggle("hidden", item.tipo !== "desenho");

  // marca a miniatura atual
  var minis = galeriaMiniaturas.querySelectorAll(".miniatura");
  for (var i = 0; i < minis.length; i++) {
    minis[i].classList.toggle("atual", i === posicaoGaleria);
  }
  if (minis[posicaoGaleria]) {
    minis[posicaoGaleria].scrollIntoView({ block: "nearest", inline: "nearest" });
  }
}

document.getElementById("galeria-anterior").onclick = function() {
  if (itensGaleria.length === 0) return;
  posicaoGaleria = (posicaoGaleria - 1 + itensGaleria.length) % itensGaleria.length;
  mostrarItemGaleria();
};

document.getElementById("galeria-proxima").onclick = function() {
  if (itensGaleria.length === 0) return;
  posicaoGaleria = (posicaoGaleria + 1) % itensGaleria.length;
  mostrarItemGaleria();
};

galeriaFiltro.onchange = function() {
  abrirGaleria();
};

function baixarImagem(src, nomeArquivo) {
  var link = document.createElement("a");
  link.href = src;
  link.download = nomeArquivo;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

galeriaBaixar.onclick = function() {
  var item = itensGaleria[posicaoGaleria];
  if (!item || item.tipo === "capa") return;
  if (item.tipo === "desenho") {
    baixarImagem(item.src, "indream-desenho.jpg");
  } else {
    baixarImagem(item.src, item.src.split("/").pop());
  }
};

galeriaApagar.onclick = function() {
  var item = itensGaleria[posicaoGaleria];
  if (!item || item.tipo !== "desenho") return;
  var desenhos = lerDesenhos();
  desenhos.splice(item.indice, 1);
  try { gravarDesenhos(desenhos); } catch (erro) {}
  abrirGaleria();
};


/* ---------------------------------------------------------
   RÁDIO DO SONHO
   Usa as mesmas faixas e o mesmo som do player da barra.
   --------------------------------------------------------- */

var radioNome = document.getElementById("radio-nome");
var radioTempo = document.getElementById("radio-tempo");
var radioTocar = document.getElementById("radio-tocar");
var radioAleatorioBotao = document.getElementById("radio-aleatorio");
var radioVolume = document.getElementById("radio-volume");
var radioLista = document.getElementById("radio-lista");
var radioCanvas = document.getElementById("radio-visual");
var radioPincel = radioCanvas.getContext("2d");
var inicioFaixa = Date.now();
var visualizadorLigado = false;

function montarListaRadio() {
  radioLista.innerHTML = "";
  for (let i = 0; i < faixas.length; i++) {
    let li = document.createElement("li");
    li.textContent = (i + 1) + ". " + faixas[i].nome;
    li.onclick = function() {
      iniciarAudio();
      faixaAtual = i;
      if (tocando) {
        comecarFaixa();
      } else {
        botaoTocar.click();
      }
    };
    radioLista.appendChild(li);
  }
}

function atualizarRadio() {
  inicioFaixa = Date.now();
  radioNome.textContent = tocando ? "♪ " + faixas[faixaAtual].nome : "pausado · " + faixas[faixaAtual].nome;
  radioTocar.textContent = tocando ? "❚❚" : "▶";
  radioAleatorioBotao.classList.toggle("ligado", radioAleatorio);
  radioVolume.value = config.volume;

  var itens = radioLista.querySelectorAll("li");
  for (var i = 0; i < itens.length; i++) {
    itens[i].classList.toggle("atual", i === faixaAtual);
  }
}

radioTocar.onclick = function() { botaoTocar.click(); };
document.getElementById("radio-anterior").onclick = function() { botaoAnterior.click(); };
document.getElementById("radio-proxima").onclick = function() { botaoProxima.click(); };

radioAleatorioBotao.onclick = function() {
  radioAleatorio = !radioAleatorio;
  atualizarRadio();
};

radioVolume.oninput = function() {
  config.volume = Number(radioVolume.value);
  barraVolume.value = config.volume;
  salvarConfig();
  aplicarVolume();
};

// quando mexe no volume da barra, o do rádio acompanha
barraVolume.addEventListener("input", function() {
  radioVolume.value = config.volume;
});

// desenha as barrinhas que dançam com a música
function desenharVisualizador() {
  if (visualizadorLigado) return;
  visualizadorLigado = true;

  function quadro() {
    // só desenha com a janela aberta (economiza bateria)
    if (janelaRadio.classList.contains("hidden")) {
      visualizadorLigado = false;
      return;
    }

    var w = radioCanvas.width;
    var h = radioCanvas.height;
    radioPincel.fillStyle = "rgba(7, 6, 26, 0.35)"; // deixa um rastro suave
    radioPincel.fillRect(0, 0, w, h);

    var barras = 32;
    var dados = null;
    if (analisador && tocando) {
      dados = new Uint8Array(analisador.frequencyBinCount);
      analisador.getByteFrequencyData(dados);
    }

    var largura = w / barras;
    var t = Date.now() / 1000;
    for (var i = 0; i < barras; i++) {
      var valor;
      if (dados) {
        // as músicas são mais graves, então espalha as barras nas frequências baixas
        var faixa = Math.floor(1 + Math.pow(i / barras, 1.5) * 45);
        valor = Math.pow(dados[faixa] / 255, 0.8);
      } else {
        valor = 0.06 + 0.04 * Math.sin(t * 2 + i * 0.5); // "respirando" quando tá parado
      }
      var altura = Math.max(2, valor * h * 0.9);
      var cor = "hsl(" + (300 - i * 5) + ", 90%, 70%)";
      radioPincel.fillStyle = cor;
      // barras espelhadas a partir do meio
      radioPincel.fillRect(i * largura + 1, h / 2 - altura / 2, largura - 2, altura);
    }

    // tempo tocando
    if (tocando) {
      var seg = Math.floor((Date.now() - inicioFaixa) / 1000);
      radioTempo.textContent = String(Math.floor(seg / 60)).padStart(2, "0") + ":" + String(seg % 60).padStart(2, "0");
    }

    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
}

montarListaRadio();
atualizarRadio();


/* ---------------------------------------------------------
   PAINT DO SONHO
   --------------------------------------------------------- */

var telaPaint = document.getElementById("paint-tela");
var pincelPaint = telaPaint.getContext("2d");
var corAtualPaint = "#000000";
var ferramentaPaint = "pincel";
var desfazerPaint = [];
var desenhandoPaint = false;
var ultimoPonto = null;

var paletaClassica = ["#000000", "#808080", "#c0c0c0", "#ffffff", "#ff0000", "#ff8000", "#ffff00", "#00c000",
  "#00c0c0", "#0000ff", "#8000ff", "#ff00ff", "#804000", "#ffc0cb"];

function limparPaint() {
  pincelPaint.fillStyle = "#ffffff";
  pincelPaint.fillRect(0, 0, telaPaint.width, telaPaint.height);
}

function guardarParaDesfazer() {
  desfazerPaint.push(pincelPaint.getImageData(0, 0, telaPaint.width, telaPaint.height));
  if (desfazerPaint.length > 15) desfazerPaint.shift();
}

function escolherCorPaint(cor) {
  corAtualPaint = cor;
  document.getElementById("paint-cor-atual").style.background = cor;
}

// paletas: clássica + uma de cada estética
var seletorPaletas = document.getElementById("paint-paletas");
var areaPaleta = document.getElementById("paint-paleta");

function montarSeletorPaletas() {
  seletorPaletas.innerHTML = "<option value='classica'>Geral</option>";
  for (var i = 0; i < esteticas.length; i++) {
    var opcao = document.createElement("option");
    opcao.value = i;
    opcao.textContent = esteticas[i].nome;
    seletorPaletas.appendChild(opcao);
  }
}

function mostrarPaleta() {
  var cores = seletorPaletas.value === "classica" ? paletaClassica : esteticas[Number(seletorPaletas.value)].cores.concat(["#000000", "#ffffff"]);
  areaPaleta.innerHTML = "";
  for (let i = 0; i < cores.length; i++) {
    let botaoCor = document.createElement("button");
    botaoCor.className = "paint-cor";
    botaoCor.style.background = cores[i];
    botaoCor.title = cores[i];
    botaoCor.onclick = function() { escolherCorPaint(cores[i]); };
    areaPaleta.appendChild(botaoCor);
  }
  if (seletorPaletas.value === "classica") {
    var livre = document.createElement("label");
    livre.className = "paint-cor-livre";
    livre.title = "escolher qualquer cor";
    var seletorLivre = document.createElement("input");
    seletorLivre.type = "color";
    seletorLivre.value = /^#[0-9a-f]{6}$/i.test(corAtualPaint) ? corAtualPaint : "#ff00ff";
    seletorLivre.oninput = function() { escolherCorPaint(seletorLivre.value); };
    livre.appendChild(seletorLivre);
    areaPaleta.appendChild(livre);
  }
}

seletorPaletas.onchange = mostrarPaleta;

// ferramentas
var botoesFerramenta = document.querySelectorAll(".paint-ferramenta");
for (let i = 0; i < botoesFerramenta.length; i++) {
  botoesFerramenta[i].onclick = function() {
    for (var j = 0; j < botoesFerramenta.length; j++) botoesFerramenta[j].classList.remove("ativa");
    botoesFerramenta[i].classList.add("ativa");
    ferramentaPaint = botoesFerramenta[i].dataset.ferramenta;
  };
}

// converte o toque/mouse pra posição dentro do desenho
function pontoNoPaint(e) {
  var caixa = telaPaint.getBoundingClientRect();
  return {
    x: (e.clientX - caixa.left) * (telaPaint.width / caixa.width),
    y: (e.clientY - caixa.top) * (telaPaint.height / caixa.height)
  };
}

function riscar(de, para) {
  pincelPaint.strokeStyle = ferramentaPaint === "borracha" ? "#ffffff" : corAtualPaint;
  pincelPaint.lineWidth = Number(document.getElementById("paint-tamanho").value);
  pincelPaint.lineCap = "round";
  pincelPaint.lineJoin = "round";
  pincelPaint.beginPath();
  pincelPaint.moveTo(de.x, de.y);
  pincelPaint.lineTo(para.x, para.y);
  pincelPaint.stroke();
}

telaPaint.addEventListener("pointerdown", function(e) {
  e.preventDefault();
  var ponto = pontoNoPaint(e);
  guardarParaDesfazer();

  if (ferramentaPaint === "balde") {
    baldeDeTinta(Math.floor(ponto.x), Math.floor(ponto.y), corAtualPaint);
    return;
  }

  desenhandoPaint = true;
  ultimoPonto = ponto;
  riscar(ponto, { x: ponto.x + 0.1, y: ponto.y + 0.1 }); // um pontinho já no toque
  telaPaint.setPointerCapture(e.pointerId);
});

telaPaint.addEventListener("pointermove", function(e) {
  if (!desenhandoPaint) return;
  var ponto = pontoNoPaint(e);
  riscar(ultimoPonto, ponto);
  ultimoPonto = ponto;
});

function pararDeDesenhar() {
  desenhandoPaint = false;
}
telaPaint.addEventListener("pointerup", pararDeDesenhar);
telaPaint.addEventListener("pointercancel", pararDeDesenhar);

// balde de tinta: pinta a área parecida em volta do ponto
function baldeDeTinta(x, y, corHex) {
  var w = telaPaint.width;
  var h = telaPaint.height;
  var imagem = pincelPaint.getImageData(0, 0, w, h);
  var d = imagem.data;

  var nova = [parseInt(corHex.substr(1, 2), 16), parseInt(corHex.substr(3, 2), 16), parseInt(corHex.substr(5, 2), 16)];
  var i0 = (y * w + x) * 4;
  var alvo = [d[i0], d[i0 + 1], d[i0 + 2]];
  if (alvo[0] === nova[0] && alvo[1] === nova[1] && alvo[2] === nova[2]) return;

  function parecida(i) {
    return Math.abs(d[i] - alvo[0]) + Math.abs(d[i + 1] - alvo[1]) + Math.abs(d[i + 2] - alvo[2]) < 60;
  }

  var visitado = new Uint8Array(w * h);
  var pilha = [x, y];
  while (pilha.length) {
    var py = pilha.pop();
    var px = pilha.pop();
    if (px < 0 || py < 0 || px >= w || py >= h) continue;
    var idx = py * w + px;
    if (visitado[idx]) continue;
    visitado[idx] = 1;
    var i = idx * 4;
    if (!parecida(i)) continue;
    d[i] = nova[0];
    d[i + 1] = nova[1];
    d[i + 2] = nova[2];
    d[i + 3] = 255;
    pilha.push(px + 1, py, px - 1, py, px, py + 1, px, py - 1);
  }
  pincelPaint.putImageData(imagem, 0, 0);
}

document.getElementById("paint-desfazer").onclick = function() {
  if (desfazerPaint.length) {
    pincelPaint.putImageData(desfazerPaint.pop(), 0, 0);
  }
};

document.getElementById("paint-limpar").onclick = function() {
  guardarParaDesfazer();
  limparPaint();
};

document.getElementById("paint-salvar").onclick = function() {
  var desenhos = lerDesenhos();
  if (desenhos.length >= 12) {
    mostrarMensagem("Paint", "a galeria de desenhos está cheia (12).\napague algum na Galeria pra salvar outro.", ["OK"], iconeAviso);
    return;
  }
  var agora = new Date();
  desenhos.push({
    imagem: telaPaint.toDataURL("image/jpeg", 0.85),
    quando: agora.toLocaleDateString("pt-BR") + " " + agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  });
  try {
    gravarDesenhos(desenhos);
    mostrarMensagem("Paint", "desenho salvo na Galeria! ✨", ["ver na galeria", "OK"], iconeInfo);
    // o primeiro botão abre a galeria nos desenhos
    var msgs = document.querySelectorAll(".janela-msg");
    var ultima = msgs[msgs.length - 1];
    ultima.querySelector(".linha-botoes button").addEventListener("click", function() {
      abrirJanela(janelaGaleria);
      abrirGaleria("desenhos");
    });
  } catch (erro) {
    mostrarMensagem("Paint", "não deu pra salvar: o navegador está sem espaço.", ["OK"], iconeAviso);
  }
};

document.getElementById("paint-baixar").onclick = function() {
  baixarImagem(telaPaint.toDataURL("image/png"), "meu-sonho.png");
};

limparPaint();
montarSeletorPaletas();
mostrarPaleta();
escolherCorPaint("#000000");


/* ---------------------------------------------------------
   CAMPO DE NUVENS (Campo Minado do sonho)
   No lugar das bombas, nuvens com olhos.
   Se uma nuvem te ver, você acorda!
   --------------------------------------------------------- */

var niveisCampo = [
  { nome: "Cochilo", linhas: 8, colunas: 8, nuvens: 8 },
  { nome: "Sono profundo", linhas: 9, colunas: 9, nuvens: 13 },
  { nome: "Pesadelo", linhas: 10, colunas: 10, nuvens: 20 }
];

var gradeCampo = document.getElementById("campo-grade");
var rostoCampo = document.getElementById("campo-rosto");
var restantesCampo = document.getElementById("campo-restantes");
var tempoCampo = document.getElementById("campo-tempo");
var modoCampoBotao = document.getElementById("campo-modo");
var nivelCampoSeletor = document.getElementById("campo-nivel");
var recordeCampo = document.getElementById("campo-recorde");

var campo = null;          // guarda o jogo atual
var campoIniciado = false;
var modoMarcar = false;
var relogioCampo = null;

var nuvemPequena =
  "<svg viewBox='0 0 24 18'><ellipse cx='12' cy='12' rx='11' ry='5.5' fill='#fff'/><circle cx='7' cy='9' r='5' fill='#fff'/>" +
  "<circle cx='14' cy='7' r='6' fill='#fff'/><ellipse cx='12' cy='10' rx='5' ry='2.6' fill='#fff' stroke='#333' stroke-width='1'/>" +
  "<circle cx='12' cy='10' r='1.7' fill='#3a6fd0'/></svg>";

function led(numero) {
  numero = Math.max(-99, Math.min(999, numero));
  return String(numero).padStart(3, "0");
}

function novoJogoCampo() {
  campoIniciado = true;
  var nivel = niveisCampo[Number(nivelCampoSeletor.value)];
  clearInterval(relogioCampo);

  campo = {
    nivel: nivel,
    nuvem: [], aberta: [], marcada: [], vizinhas: [],
    total: nivel.linhas * nivel.colunas,
    comecou: false, acabou: false,
    segundos: 0, marcadas: 0
  };
  for (var i = 0; i < campo.total; i++) {
    campo.nuvem.push(false); campo.aberta.push(false); campo.marcada.push(false); campo.vizinhas.push(0);
  }

  rostoCampo.textContent = "😴";
  restantesCampo.textContent = led(nivel.nuvens);
  tempoCampo.textContent = led(0);

  // tamanho das casinhas cabendo na tela do celular
  var espaco = Math.min(window.innerWidth * 0.92, 440) - 30;
  var tam = Math.max(24, Math.min(36, Math.floor(espaco / nivel.colunas)));
  gradeCampo.style.setProperty("--tam-celula", tam + "px");
  gradeCampo.style.gridTemplateColumns = "repeat(" + nivel.colunas + ", " + tam + "px)";

  gradeCampo.innerHTML = "";
  for (let c = 0; c < campo.total; c++) {
    let cel = document.createElement("button");
    cel.className = "celula";
    ligarCelula(cel, c);
    gradeCampo.appendChild(cel);
  }

  mostrarRecorde();
}

function vizinhosDe(i) {
  var nivel = campo.nivel;
  var l = Math.floor(i / nivel.colunas);
  var c = i % nivel.colunas;
  var lista = [];
  for (var dl = -1; dl <= 1; dl++) {
    for (var dc = -1; dc <= 1; dc++) {
      if (dl === 0 && dc === 0) continue;
      var nl = l + dl, nc = c + dc;
      if (nl >= 0 && nc >= 0 && nl < nivel.linhas && nc < nivel.colunas) lista.push(nl * nivel.colunas + nc);
    }
  }
  return lista;
}

// as nuvens só são colocadas depois do primeiro toque (nunca perde de primeira)
function espalharNuvens(seguro) {
  var proibidas = vizinhosDe(seguro).concat([seguro]);
  var colocadas = 0;
  while (colocadas < campo.nivel.nuvens) {
    var i = Math.floor(Math.random() * campo.total);
    if (campo.nuvem[i] || proibidas.indexOf(i) !== -1) continue;
    campo.nuvem[i] = true;
    colocadas++;
  }
  for (var j = 0; j < campo.total; j++) {
    var viz = vizinhosDe(j);
    var conta = 0;
    for (var k = 0; k < viz.length; k++) if (campo.nuvem[viz[k]]) conta++;
    campo.vizinhas[j] = conta;
  }
  campo.comecou = true;
  relogioCampo = setInterval(function() {
    campo.segundos++;
    tempoCampo.textContent = led(campo.segundos);
  }, 1000);
}

function ligarCelula(cel, i) {
  var segurar = null;
  var segurou = false;

  // segurar o dedo = marcar
  cel.addEventListener("pointerdown", function() {
    if (campo.acabou) return;
    segurou = false;
    rostoCampo.textContent = "😮";
    segurar = setTimeout(function() {
      segurou = true;
      marcarCelula(i);
      if (navigator.vibrate) navigator.vibrate(30);
    }, 450);
  });

  function soltar() {
    clearTimeout(segurar);
    if (!campo.acabou) rostoCampo.textContent = "😴";
  }
  cel.addEventListener("pointerup", soltar);
  cel.addEventListener("pointerleave", soltar);
  cel.addEventListener("pointercancel", soltar);

  cel.addEventListener("click", function() {
    if (segurou) return; // já marcou segurando
    if (modoMarcar) {
      marcarCelula(i);
    } else {
      abrirCelula(i);
    }
  });

  // botão direito do mouse = marcar
  cel.addEventListener("contextmenu", function(e) {
    e.preventDefault();
    clearTimeout(segurar);
    segurou = true;
    marcarCelula(i);
  });
}

function marcarCelula(i) {
  if (campo.acabou || campo.aberta[i]) return;
  campo.marcada[i] = !campo.marcada[i];
  campo.marcadas += campo.marcada[i] ? 1 : -1;
  restantesCampo.textContent = led(campo.nivel.nuvens - campo.marcadas);
  desenharCelula(i);
}

function abrirCelula(i) {
  if (campo.acabou || campo.marcada[i] || campo.aberta[i]) return;
  if (!campo.comecou) espalharNuvens(i);

  if (campo.nuvem[i]) {
    perderCampo(i);
    return;
  }

  // abre a casinha e, se for zero, as vizinhas também
  var pilha = [i];
  while (pilha.length) {
    var atual = pilha.pop();
    if (campo.aberta[atual] || campo.marcada[atual]) continue;
    campo.aberta[atual] = true;
    desenharCelula(atual);
    if (campo.vizinhas[atual] === 0) {
      pilha = pilha.concat(vizinhosDe(atual));
    }
  }

  // ganhou?
  var fechadasSemNuvem = 0;
  for (var j = 0; j < campo.total; j++) {
    if (!campo.aberta[j] && !campo.nuvem[j]) fechadasSemNuvem++;
  }
  if (fechadasSemNuvem === 0) ganharCampo();
}

function desenharCelula(i) {
  var cel = gradeCampo.children[i];
  cel.className = "celula";
  cel.innerHTML = "";
  if (campo.aberta[i]) {
    cel.classList.add("aberta");
    if (campo.nuvem[i]) {
      cel.innerHTML = nuvemPequena;
    } else if (campo.vizinhas[i] > 0) {
      cel.textContent = campo.vizinhas[i];
      cel.classList.add("n" + campo.vizinhas[i]);
    }
  } else if (campo.marcada[i]) {
    cel.classList.add("marcada");
    cel.textContent = "⚑";
  }
}

function perderCampo(i) {
  campo.acabou = true;
  clearInterval(relogioCampo);
  rostoCampo.textContent = "😳";

  for (var j = 0; j < campo.total; j++) {
    if (campo.nuvem[j]) {
      campo.aberta[j] = true;
      desenharCelula(j);
    }
  }
  gradeCampo.children[i].classList.add("nuvem-explodiu");

  // as nuvens do céu piscam todas juntas
  var olhos = document.querySelectorAll(".olho");
  for (var k = 0; k < olhos.length; k++) olhos[k].style.animationDuration = "0.5s";
  setTimeout(function() {
    for (var k2 = 0; k2 < olhos.length; k2++) olhos[k2].style.animationDuration = "";
  }, 2500);

  setTimeout(function() {
    mostrarMensagem("Campo de Nuvens", "uma nuvem te viu.\nvocê acordou!", ["dormir de novo", "OK"], iconeAviso);
    var msgs = document.querySelectorAll(".janela-msg");
    msgs[msgs.length - 1].querySelector(".linha-botoes button").addEventListener("click", novoJogoCampo);
  }, 500);
}

function ganharCampo() {
  campo.acabou = true;
  clearInterval(relogioCampo);
  rostoCampo.textContent = "😇";

  // marca as nuvens que faltaram
  for (var j = 0; j < campo.total; j++) {
    if (campo.nuvem[j] && !campo.marcada[j]) {
      campo.marcada[j] = true;
      desenharCelula(j);
    }
  }
  restantesCampo.textContent = led(0);

  // recorde
  var chave = "indream-recorde-" + nivelCampoSeletor.value;
  var recordeAntigo = null;
  try { recordeAntigo = localStorage.getItem(chave); } catch (erro) {}
  var novoRecorde = (recordeAntigo === null || campo.segundos < Number(recordeAntigo));
  if (novoRecorde) {
    try { localStorage.setItem(chave, campo.segundos); } catch (erro) {}
  }
  mostrarRecorde();

  var texto = "você dormiu em paz. 😌\ntempo: " + campo.segundos + "s" + (novoRecorde ? "\nnovo recorde!" : "");
  if (campo.nivel.nome === "Pesadelo") {
    texto += "\n\nvocê venceu o pesadelo.\nas nuvens agora te respeitam.";
    registrarSegredo("pesadelo");
  }
  mostrarMensagem("Campo de Nuvens", texto, ["OK"], iconeInfo);
}

function mostrarRecorde() {
  var recorde = null;
  try { recorde = localStorage.getItem("indream-recorde-" + nivelCampoSeletor.value); } catch (erro) {}
  recordeCampo.textContent = recorde === null ? "" : "recorde: " + recorde + "s";
}

rostoCampo.onclick = novoJogoCampo;
nivelCampoSeletor.onchange = novoJogoCampo;

modoCampoBotao.onclick = function() {
  modoMarcar = !modoMarcar;
  modoCampoBotao.textContent = modoMarcar ? "⚑ marcar" : "⛏ abrir";
};


/* ---------------------------------------------------------
   SEGREDOS
   O comando "segredos" no prompt mostra quantos já achou.
   --------------------------------------------------------- */

var listaSegredos = ["senha", "sol", "konami", "indream", "333", "rebobinar", "pesadelo", "acordar3", "joaninhas",
  "happypills", "mae", "bebe", "isac", "acorde5", "pilulas", "voluntario", "recompensa", "morse", "participar", "arvore", "lembranca", "s31", "brianna", "olhos", "842"];

function segredosAchados() {
  try {
    return JSON.parse(localStorage.getItem("indream-segredos-achados") || "[]");
  } catch (erro) {
    return [];
  }
}

function registrarSegredo(nome) {
  var achados = segredosAchados();
  if (achados.indexOf(nome) === -1) {
    achados.push(nome);
    try { localStorage.setItem("indream-segredos-achados", JSON.stringify(achados)); } catch (erro) {}
  }
}

// --- rebobinar a fita ---
function rebobinar() {
  var aviso = document.getElementById("rebobinar");
  aviso.classList.remove("hidden");
  document.body.classList.add("rebobinando", "titulo-glitch");
  setTimeout(function() {
    aviso.classList.add("hidden");
    document.body.classList.remove("rebobinando", "titulo-glitch");
  }, 2200);
  registrarSegredo("rebobinar");
}

// --- tocar 7 vezes no sol (ou na lua) ---
var toquesSol = 0;
var tempoSol = null;
document.getElementById("sol").addEventListener("click", function() {
  toquesSol++;
  clearTimeout(tempoSol);
  tempoSol = setTimeout(function() { toquesSol = 0; }, 2500);

  if (toquesSol >= 7) {
    toquesSol = 0;
    var sol = document.getElementById("sol");
    if (sol.querySelector("svg")) return;
    sol.insertAdjacentHTML("beforeend",
      "<svg viewBox='0 0 100 50'><path d='M5 25 Q50 -8 95 25 Q50 58 5 25Z' fill='#fffdf6' stroke='#3a3550' stroke-width='3'/>" +
      "<circle cx='50' cy='25' r='14' fill='#d9a43a'/><circle cx='50' cy='25' r='6' fill='#14121c'/><circle cx='45' cy='20' r='3' fill='#fff'/></svg>");
    setTimeout(function() {
      var olho = sol.querySelector("svg");
      if (olho) olho.remove();
    }, 8000);
    mostrarMensagem("???", "você me achou.", ["oi"], iconeInfo);
    registrarSegredo("sol");
  }
});

// --- teclado: código Konami e digitar "indream" ---
var sequenciaKonami = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
var posKonami = 0;
var letrasDigitadas = "";

document.addEventListener("keydown", function(e) {
  // não conta quando a pessoa tá escrevendo num campo
  var alvo = e.target.tagName;
  if (alvo === "INPUT" || alvo === "TEXTAREA" || alvo === "SELECT") return;

  var tecla = e.key.toLowerCase();

  // Konami
  if (tecla === sequenciaKonami[posKonami]) {
    posKonami++;
    if (posKonami === sequenciaKonami.length) {
      posKonami = 0;
      document.body.classList.add("nuvens-arco-iris");
      setTimeout(function() { document.body.classList.remove("nuvens-arco-iris"); }, 12000);
      mostrarMensagem("código aceito", "as nuvens ficaram felizes. 🌈", ["yay"], iconeInfo);
      registrarSegredo("konami");
    }
  } else {
    posKonami = (tecla === sequenciaKonami[0]) ? 1 : 0;
  }

  // "indream"
  if (tecla.length === 1) {
    letrasDigitadas = (letrasDigitadas + tecla).slice(-7);
    if (letrasDigitadas === "indream") {
      letrasDigitadas = "";
      rebobinar();
      registrarSegredo("indream");
    }
  }

  // Esc fecha a janela da frente (bônus pro PC)
  if (e.key === "Escape") {
    var abertas = document.querySelectorAll(".janela-xp:not(.hidden)");
    var frente = null;
    var maiorZ = -1;
    for (var i = 0; i < abertas.length; i++) {
      var z = Number(abertas[i].style.zIndex || 10);
      if (z > maiorZ) { maiorZ = z; frente = abertas[i]; }
    }
    if (frente) {
      if (frente.classList.contains("janela-msg")) frente.remove();
      else frente.classList.add("hidden");
    }
  }
});

// --- 3:33 da manhã ---
setInterval(function() {
  var agora = new Date();
  if (agora.getHours() === 3 && agora.getMinutes() === 33) {
    var hoje = agora.toDateString();
    var jaMostrou = null;
    try { jaMostrou = sessionStorage.getItem("indream-333"); } catch (erro) {}
    if (jaMostrou !== hoje) {
      try { sessionStorage.setItem("indream-333", hoje); } catch (erro) {}
      mostrarMensagem("03:33", "são 3:33.\nvocê deveria estar dormindo.\n\n...ou você está?", ["shhh"], iconeAviso);
      registrarSegredo("333");
    }
  }
}, 20000);

// --- acordar 3 vezes ---
var vezesAcordou = 0;
document.getElementById("botao-acordar").addEventListener("click", function() {
  vezesAcordou++;
  if (vezesAcordou === 3) {
    registrarSegredo("acordar3");
    setTimeout(function() {
      var p2 = document.getElementById("acordar-2");
      if (p2) p2.textContent = "...de novo? você gosta mesmo daqui.";
    }, 800);
  }
});

// --- comandos secretos novos no prompt ---
comandos["rebobinar"] = function() {
  rebobinar();
  escreverCmd("◀◀ rebobinando a fita...");
};

comandos["segredos"] = function() {
  var achados = segredosAchados().length;
  escreverCmd("segredos encontrados: " + achados + " de " + listaSegredos.length + "\n\n" +
    (achados === listaSegredos.length ? "você achou tudo. o sonho é seu agora." : "continue procurando..."));
};

comandos["estrelas"] = function() {
  document.body.classList.remove("cena-dia", "cena-tarde");
  document.body.classList.add("cena-noite");
  setTimeout(aplicarCena, 10000);
  escreverCmd("anoiteceu por 10 segundos.");
};

segredos["sol"] = "ele também te observa.\nmas é tímido. precisa insistir.";
segredos["quem e voce"] = "eu sou o sonho.\nfoi você que me criou.";
segredos["konami"] = "↑ ↑ ↓ ↓ ← → ← → B A\n(só funciona no teclado, fora do prompt)";
segredos["fita"] = "a fita está velha.\ntalvez ela precise ser rebobinada.";
segredos["campo"] = "as nuvens do campo são as mesmas do céu.\nelas se lembram de quem as encontrou.";
segredos["eu"] = "você.";


/* =========================================================
   PARTE 18
   ========================================================= */

var janelaCreditos = document.getElementById("janela-creditos");
var janelaJoaninhas = document.getElementById("janela-joaninhas");

var janelas18 = [janelaCreditos, janelaJoaninhas];
for (let i = 0; i < janelas18.length; i++) {
  let jan = janelas18[i];
  tornarArrastavel(jan);
  jan.querySelector(".botao-fechar").onclick = function() {
    jan.classList.add("hidden");
  };
}


/* ---------------------------------------------------------
   CRÉDITOS
   Pra mudar, é só editar os textos aqui embaixo.
   --------------------------------------------------------- */

var creditos = [
  { titulo: "criado por", nomes: ["Isack", "vulgo Ckrasin"] },
  { titulo: "ideias, estéticas e segredos", nomes: ["Isack"] },
  { titulo: "parceiros", nomes: ["a galera do MONSTRY X"] },
  { titulo: "código", nomes: ["feito com ajuda do Claude"] },
  { titulo: "músicas", nomes: ["geradas pelo próprio navegador", "(nenhuma fita foi machucada)"] },
  { titulo: "imagens das estéticas", nomes: ["encontradas pela internet", "todos os direitos aos autores originais"] },
  { titulo: "nuvens", nomes: ["elas mesmas 👁️"] },
  { titulo: "agradecimento especial", nomes: ["você, por estar sonhando aqui"] }
];

function montarCreditos() {
  var rolagem = document.getElementById("creditos-rolagem");
  rolagem.innerHTML = "<div class='creditos-logo'>indream</div><div>versão " + VERSAO + "</div>";
  for (var i = 0; i < creditos.length; i++) {
    var titulo = document.createElement("h3");
    titulo.textContent = creditos[i].titulo;
    rolagem.appendChild(titulo);
    for (var n = 0; n < creditos[i].nomes.length; n++) {
      var nome = document.createElement("div");
      nome.textContent = creditos[i].nomes[n];
      rolagem.appendChild(nome);
    }
  }
  var fim = document.createElement("div");
  fim.style.marginTop = "40px";
  fim.textContent = "obrigado por sonhar com a gente.";
  rolagem.appendChild(fim);
  var fim2 = document.createElement("div");
  fim2.style.marginTop = "30px";
  fim2.style.color = "#b3261e";
  fim2.textContent = "acorde";
  rolagem.appendChild(fim2);
}

document.getElementById("abrir-creditos").onclick = function() {
  menu.classList.add("hidden");
  montarCreditos();
  abrirJanela(janelaCreditos);
};


/* ---------------------------------------------------------
   CONTADOR DE VISITAS
   Usa um contador gratuito na internet (countapi.mileshilliard.com).
   Conta 1 visita por vez que a pessoa abre o site (não conta
   de novo se só recarregar). Se o serviço cair, mostra as
   visitas deste navegador.
   --------------------------------------------------------- */

var CHAVE_CONTADOR = "indream_isackaraujo68_visitas";
var contadorVisitas = document.getElementById("contador-visitas");

function mostrarVisitas(numero) {
  contadorVisitas.textContent = "VISITAS " + String(numero).padStart(6, "0");
}

function visitasLocais() {
  var total = 0;
  try {
    total = Number(localStorage.getItem("indream-minhas-visitas") || 0);
    if (!sessionStorage.getItem("indream-contou")) {
      total++;
      localStorage.setItem("indream-minhas-visitas", total);
    }
  } catch (erro) {}
  return total;
}

function contarVisita() {
  var jaContou = false;
  try { jaContou = sessionStorage.getItem("indream-contou") === "sim"; } catch (erro) {}

  var minhas = visitasLocais();
  try { sessionStorage.setItem("indream-contou", "sim"); } catch (erro) {}

  var acao = jaContou ? "get" : "hit";
  fetch("https://countapi.mileshilliard.com/api/v1/" + acao + "/" + CHAVE_CONTADOR)
    .then(function(resposta) { return resposta.json(); })
    .then(function(dados) {
      if (dados && dados.value !== undefined) {
        mostrarVisitas(dados.value);
      } else {
        mostrarVisitas(minhas);
      }
    })
    .catch(function() {
      // sem internet ou serviço fora do ar: mostra só as visitas deste aparelho
      mostrarVisitas(minhas);
    });
}

contarVisita();


/* ---------------------------------------------------------
   JOANINHAS 🐞
   De vez em quando uma aparece no cenário.
   Pegou 3? Aparece o arquivo escondido.
   --------------------------------------------------------- */

var JOANINHA_MIN_SEG = 25;   // tempo mínimo até aparecer outra
var JOANINHA_MAX_SEG = 90;   // tempo máximo
var JOANINHA_FICA_SEG = 12;  // quanto tempo ela fica na tela antes de ir embora

var areaJoaninhas = document.getElementById("joaninhas");

var desenhoJoaninha =
  "<svg viewBox='0 0 40 40'>" +
    "<circle cx='20' cy='9' r='6' fill='#1a1a1a'/>" +
    "<path d='M16 5 q-3 -4 -6 -3 M24 5 q3 -4 6 -3' stroke='#1a1a1a' stroke-width='1.5' fill='none'/>" +
    "<ellipse cx='20' cy='23' rx='13' ry='14' fill='#e8261c'/>" +
    "<path d='M20 9 V37' stroke='#1a1a1a' stroke-width='1.5'/>" +
    "<circle cx='13' cy='18' r='3' fill='#1a1a1a'/><circle cx='27' cy='18' r='3' fill='#1a1a1a'/>" +
    "<circle cx='12' cy='28' r='2.6' fill='#1a1a1a'/><circle cx='28' cy='28' r='2.6' fill='#1a1a1a'/>" +
    "<circle cx='20' cy='31' r='2' fill='#1a1a1a'/>" +
    "<ellipse cx='15' cy='14' rx='3' ry='1.5' fill='rgba(255,255,255,0.55)'/>" +
  "</svg>";

function joaninhasPegas() {
  try { return Number(localStorage.getItem("indream-joaninhas") || 0); } catch (erro) { return 0; }
}

function joaninhasCompletas() {
  return joaninhasPegas() >= 3;
}

function soltarJoaninha() {
  // não aparece com os apps escondidos? aparece sim, o cenário é dela!
  if (document.body.classList.contains("acordado")) return;
  if (areaJoaninhas.children.length > 0) return; // uma por vez

  var bicho = document.createElement("button");
  bicho.className = "joaninha";
  bicho.setAttribute("aria-label", "joaninha");
  bicho.innerHTML = desenhoJoaninha;

  // aparece em algum lugar da grama ou do céu
  var x = 8 + Math.random() * 80;
  var y = 40 + Math.random() * 45;
  bicho.style.left = x + "%";
  bicho.style.top = y + "%";
  bicho.style.animationDuration = (2 + Math.random() * 2) + "s, 0.6s";

  bicho.onclick = function(e) {
    e.stopPropagation();
    pegarJoaninha(bicho);
  };

  areaJoaninhas.appendChild(bicho);

  // vai embora sozinha se ninguém pegar
  setTimeout(function() {
    if (bicho.parentNode && !bicho.classList.contains("pega")) {
      bicho.classList.add("sumindo");
      setTimeout(function() { bicho.remove(); }, 900);
    }
  }, JOANINHA_FICA_SEG * 1000);
}

function pegarJoaninha(bicho) {
  bicho.classList.add("pega");
  setTimeout(function() { bicho.remove(); }, 750);
  tocarPlim();

  var total = joaninhasPegas() + 1;
  try { localStorage.setItem("indream-joaninhas", total); } catch (erro) {}

  if (total === 3) {
    registrarSegredo("joaninhas");
    setTimeout(function() {
      abrirJanela(janelaJoaninhas);
    }, 700);
  } else if (total < 3) {
    mostrarAvisoCopiado("🐞 joaninha " + total + " de 3");
  } else {
    mostrarAvisoCopiado("🐞 mais uma! (" + total + ")");
  }
}

// depois de pegar as 3, elas aparecem bem menos (entre 3 e 8 minutos)
var JOANINHA_DEPOIS_MIN_SEG = 180;
var JOANINHA_DEPOIS_MAX_SEG = 480;

function agendarJoaninha(segundos) {
  setTimeout(function() {
    soltarJoaninha();
    var proxima;
    if (joaninhasCompletas()) {
      proxima = JOANINHA_DEPOIS_MIN_SEG + Math.random() * (JOANINHA_DEPOIS_MAX_SEG - JOANINHA_DEPOIS_MIN_SEG);
    } else {
      proxima = JOANINHA_MIN_SEG + Math.random() * (JOANINHA_MAX_SEG - JOANINHA_MIN_SEG);
    }
    agendarJoaninha(proxima);
  }, segundos * 1000);
}

agendarJoaninha(joaninhasCompletas() ? 120 : 20);


/* ---------------------------------------------------------
   A PORTA
   Clicou? Loucura total... e ainda não pode entrar.
   --------------------------------------------------------- */

var palavrasLoucas = ["acorde", "ACORDE", "a c o r d e", "acorde.", "ACORDE!!", "você não deveria", "volte", "ainda não", "acorde acorde acorde", "👁", "wake up", "???", "não"];
var coresLoucas = ["#ff2f6d", "#29e6ff", "#ffffff", "#fff200", "#b3261e", "#ff8fd8", "#05ffa1"];
var portaOcupada = false;
var vezesPorta = 0;

function zumbidoPorta() {
  // um som grave e estranho (só se o som já foi ligado alguma vez)
  if (!audioCtx || audioCtx.state !== "running") return;
  var agora = audioCtx.currentTime;
  var notas = [36, 37, 43, 48];
  for (var i = 0; i < notas.length; i++) {
    tocarNota(saidaPrincipal, notaParaFrequencia(notas[i]), "sawtooth", agora, 3, 0.03, 0.3);
  }
}

document.getElementById("porta").addEventListener("click", function() {
  if (portaOcupada) return;
  portaOcupada = true;
  vezesPorta++;

  var loucura = document.createElement("div");
  loucura.id = "loucura";
  document.body.appendChild(loucura);
  document.body.classList.add("porta-louca", "titulo-glitch");
  zumbidoPorta();

  // vai enchendo a tela de palavras
  var criadas = 0;
  var chuva = setInterval(function() {
    for (var k = 0; k < 4; k++) {
      var palavra = document.createElement("div");
      var giro = (Math.random() * 60 - 30) + "deg";
      palavra.className = "palavra-louca";
      palavra.textContent = sortear(palavrasLoucas);
      palavra.style.left = (Math.random() * 90) + "%";
      palavra.style.top = (Math.random() * 90) + "%";
      palavra.style.fontSize = (16 + Math.random() * 60) + "px";
      palavra.style.color = sortear(coresLoucas);
      palavra.style.setProperty("--giro", giro);
      palavra.style.transform = "rotate(" + giro + ")";
      loucura.appendChild(palavra);
      criadas++;
    }
  }, 90);

  setTimeout(function() {
    clearInterval(chuva);
    loucura.remove();
    document.body.classList.remove("porta-louca", "titulo-glitch");
    portaOcupada = false;

    var texto = "você ainda não pode entrar.";
    if (vezesPorta === 3) texto = "eu já disse.\nvocê ainda não pode entrar.";
    if (vezesPorta >= 5) texto = "...insistente, hein?\n\na porta vai abrir.\nsó não é hoje.";
    mostrarMensagem("porta", texto, ["ok..."], iconeAviso);
  }, 3200);
});


/* ---------------------------------------------------------
   PROTEÇÃO DE TELA
   15 minutos sem mexer em nada = "você ainda está sonhando?"
   --------------------------------------------------------- */

var PROTECAO_MINUTOS = 15;
var protecao = document.getElementById("protecao");
var tempoParado = null;

function montarNuvensProtecao() {
  var area = document.getElementById("protecao-nuvens");
  area.innerHTML = "";
  for (var i = 0; i < 5; i++) {
    var n = document.createElement("div");
    n.className = "nuvem-protecao";
    n.style.left = (Math.random() * 70) + "%";
    n.style.top = (Math.random() * 50) + "%";
    n.style.animationDuration = (14 + Math.random() * 12) + "s";
    n.style.animationDelay = (-Math.random() * 10) + "s";
    // reaproveita o desenho das nuvens do céu
    var nuvemDoCeu = document.querySelector(".nuvem svg");
    if (nuvemDoCeu) n.innerHTML = nuvemDoCeu.outerHTML;
    area.appendChild(n);
  }
}

function ligarProtecao() {
  if (document.body.classList.contains("acordado")) return;
  montarNuvensProtecao();
  protecao.classList.remove("hidden");
}

function desligarProtecao() {
  protecao.classList.add("hidden");
  reiniciarTempoParado();
}

function reiniciarTempoParado() {
  clearTimeout(tempoParado);
  tempoParado = setTimeout(ligarProtecao, PROTECAO_MINUTOS * 60 * 1000);
}

// qualquer mexida reinicia a contagem
var eventosMexer = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"];
for (var e = 0; e < eventosMexer.length; e++) {
  document.addEventListener(eventosMexer[e], function() {
    if (protecao.classList.contains("hidden")) reiniciarTempoParado();
  }, { passive: true });
}

document.getElementById("protecao-sim").onclick = function() {
  desligarProtecao();
};

document.getElementById("protecao-nao").onclick = function() {
  desligarProtecao();
  mostrarMensagem("indream", "então continue aqui até descobrir.", ["ok"], iconeInfo);
};

reiniciarTempoParado();


/* ---------------------------------------------------------
   COMANDOS NOVOS NO PROMPT
   --------------------------------------------------------- */

comandos["protecao"] = function() {
  ligarProtecao();
  escreverCmd("ligando a proteção de tela...");
};

comandos["joaninhas"] = function() {
  var pegas = joaninhasPegas();
  escreverCmd(pegas >= 3 ? "você já pegou todas. o arquivo está no D:." : "joaninhas pegas: " + pegas + " de 3.\nelas aparecem quando você não está procurando.");
};

segredos["joaninha"] = "elas aparecem de vez em quando no campo.\nseja rápido.";
segredos["marcos"] = "ele está aqui.";
segredos["plane"] = "...você leu o arquivo, né?";


/* =========================================================
   VERSÃO 0.18.5: COISAS DO ARG E SEGREDOS NOVOS
   ========================================================= */

/* ----- happy pills (escrito certinho na busca de Estéticas) ----- */
function mostrarArquivoHappyPills() {
  lista.innerHTML = "";
  var item = document.createElement("li");
  item.className = "item-secreto";
  item.innerHTML = "<b>happy_pills.pdf</b><br>arquivo encontrado.<br>ele não deveria estar aqui.";
  item.onclick = function() {
    window.open("arquivos/happy_pills.pdf", "_blank");
  };
  lista.appendChild(item);
  registrarSegredo("happypills");
}


/* ----- mãe / bebê / i.s.a.c no prompt ----- */
comandos["mae"] = function() {
  escreverCmd("mãe?\n\n...\n\nela já abandonou o perdido.");
  registrarSegredo("mae");
};

comandos["bebe"] = function() {
  var figura = document.getElementById("figura");
  // reinicia a animação se já estiver aparecendo
  figura.classList.add("hidden");
  void figura.offsetWidth;
  figura.classList.remove("hidden");
  clearTimeout(figura.tempoSumir);
  figura.tempoSumir = setTimeout(function() {
    figura.classList.add("hidden");
  }, 20000);
  escreverCmd("...\n\nnão olhe pro fundo do campo.");
  registrarSegredo("bebe");
};

comandos["isac"] = function() {
  escreverCmd("acesso negado.\n\ni.s.a.c não existe.\npare de procurar.");
  registrarSegredo("isac");
};


/* ----- segredo do "indream" no celular: tocar 5 vezes no título ----- */
var toquesLogo = 0;
var tempoLogo = null;
document.getElementById("logo").addEventListener("click", function() {
  toquesLogo++;
  clearTimeout(tempoLogo);
  tempoLogo = setTimeout(function() { toquesLogo = 0; }, 2000);
  if (toquesLogo >= 5) {
    toquesLogo = 0;
    rebobinar();
    registrarSegredo("indream");
  }
});


/* ----- tocar 5 vezes no "acorde" ----- */
var textoSonho = document.getElementById("texto-sonho");
textoSonho.style.pointerEvents = "auto";
var toquesAcorde = 0;
var tempoAcorde = null;
textoSonho.addEventListener("click", function() {
  toquesAcorde++;
  clearTimeout(tempoAcorde);
  tempoAcorde = setTimeout(function() { toquesAcorde = 0; }, 2000);
  if (toquesAcorde >= 5) {
    toquesAcorde = 0;
    textoSonho.textContent = "não acorde";
    registrarSegredo("acorde5");
    setTimeout(function() { textoSonho.textContent = "acorde"; }, 6000);
  }
});


/* ---------------------------------------------------------
   PESSOAS ONLINE AGORA
   Jeito simples sem banco de dados: a cada 5 minutos, cada
   pessoa com o site aberto "marca presença" num contador
   daquele pedaço de tempo. O número é quantas marcaram
   presença nos últimos minutos (é aproximado).
   --------------------------------------------------------- */

var contadorOnline = document.getElementById("contador-online");
var BLOCO_ONLINE_MS = 5 * 60 * 1000;
var ultimoBlocoMarcado = null;

function mostrarOnline(numero) {
  contadorOnline.textContent = "ONLINE " + String(Math.max(1, numero)).padStart(3, "0");
}

function lerContador(chave) {
  return fetch("https://countapi.mileshilliard.com/api/v1/get/" + chave)
    .then(function(r) { return r.ok ? r.json() : { value: 0 }; })
    .then(function(d) { return Number(d.value) || 0; })
    .catch(function() { return 0; });
}

function atualizarOnline() {
  var bloco = Math.floor(Date.now() / BLOCO_ONLINE_MS);
  var chaveAgora = "indream_isackaraujo68_online_" + bloco;
  var chaveAntes = "indream_isackaraujo68_online_" + (bloco - 1);

  var marcar;
  if (ultimoBlocoMarcado !== bloco) {
    // marca presença uma vez por bloco
    ultimoBlocoMarcado = bloco;
    marcar = fetch("https://countapi.mileshilliard.com/api/v1/hit/" + chaveAgora)
      .then(function(r) { return r.json(); })
      .then(function(d) { return Number(d.value) || 1; })
      .catch(function() { return 1; });
  } else {
    marcar = lerContador(chaveAgora);
  }

  Promise.all([marcar, lerContador(chaveAntes)]).then(function(valores) {
    // usa o maior dos dois blocos pra não "zerar" quando um bloco novo começa
    mostrarOnline(Math.max(valores[0], valores[1]));
  });
}

mostrarOnline(1);
atualizarOnline();
setInterval(atualizarOnline, 60000);


/* =========================================================
   PARTE 19 - MENSAGENS
   Pra adicionar uma mensagem, copia uma linha { ... } e muda.
   A primeira (número 0) chega logo. As outras chegam sozinhas, em ordem aleatória.
   ========================================================= */

var caixaMensagens = [
  { de: "sistema", assunto: "bem-vindo ao indream", texto: "você tem 1 nova mensagem.\n\nobrigado por ficar. as próximas chegam sozinhas, quando elas quiserem." },
  { de: "nuvem_07", assunto: "não olha pra cima", texto: "...\ntá bom, pode olhar.\na gente só estava testando se você ia piscar primeiro." },
  { de: "recreio", assunto: "sinal", texto: "o sinal bateu faz muito tempo.\nninguém avisou que a aula tinha acabado." },
  { de: "voce_de_2009", assunto: "lembra de mim?", texto: "eu continuo na foto.\nvocê que mudou de lugar." },
  { de: "porta", assunto: "ainda não", texto: "eu sei que você tentou de novo.\nobrigada por insistir.\n\nainda não." },
  { de: "campo", assunto: "chuva", texto: "hoje vai chover no campo.\né uma chuva sem barulho.\n\nleva um guarda-chuva ou uma lembrança." },
  { de: "desconhecido", assunto: "re: re: re:", texto: "recebi sua resposta.\nvocê não respondeu nada.\nmas eu recebi." },
  { de: "shopping_vazio", assunto: "promoção", texto: "toda a loja com 100% de saudade.\nválido até você lembrar." },
  { de: "sistema", assunto: "aviso (não é um aviso)", texto: "isso não é um aviso.\nse você leu até aqui, está tudo bem.\nacho." },
  { de: "alguem", assunto: "3:33", texto: "se você abriu isso às 3:33,\nnão é coincidência.\né só um horário que gosta de você." }
];

var MENSAGEM_NOVA_MIN_SEG = 150;
var MENSAGEM_NOVA_MAX_SEG = 420;

var iconeMensagens = document.getElementById("icone-mensagens");
var janelaMensagens = document.getElementById("janela-mensagens");
var listaMsgs = document.getElementById("lista-mensagens");
var painelLeitura = document.getElementById("leitura-mensagem");
var badgeMsg = document.getElementById("badge-mensagens");

var estadoMsgs = { recebidas: [0], lidas: [] };
try {
  var salvoMsgs = JSON.parse(localStorage.getItem("indream-mensagens"));
  if (salvoMsgs && salvoMsgs.recebidas) estadoMsgs = salvoMsgs;
} catch (erro) {}

function salvarMsgs() {
  try { localStorage.setItem("indream-mensagens", JSON.stringify(estadoMsgs)); } catch (erro) {}
}

function desenharMensagens() {
  listaMsgs.innerHTML = "";
  var naoLidas = 0;
  for (let i = estadoMsgs.recebidas.length - 1; i >= 0; i--) {
    let id = estadoMsgs.recebidas[i];
    let m = caixaMensagens[id];
    if (!m) continue;
    let lida = estadoMsgs.lidas.indexOf(id) > -1;
    if (!lida) naoLidas++;
    let li = document.createElement("li");
    li.className = "msg-item" + (lida ? "" : " nao-lida") + (id === idSelecionado ? " selecionada" : "");
    let de = document.createElement("b");
    de.textContent = m.de;
    let assunto = document.createElement("span");
    assunto.textContent = m.assunto;
    li.appendChild(de);
    li.appendChild(assunto);
    li.onclick = function() { abrirMensagem(id); };
    listaMsgs.appendChild(li);
  }
  badgeMsg.textContent = naoLidas;
  badgeMsg.classList.toggle("hidden", naoLidas === 0);
}

function abrirMensagem(id) {
  var m = caixaMensagens[id];
  document.getElementById("leitura-de").textContent = "De: " + m.de;
  document.getElementById("leitura-assunto").textContent = m.assunto;
  document.getElementById("leitura-texto").textContent = m.texto;
  if (estadoMsgs.lidas.indexOf(id) < 0) { estadoMsgs.lidas.push(id); salvarMsgs(); }
  idSelecionado = id;
  painelLeitura.classList.remove("hidden");
  desenharMensagens();
}


function receberMensagem() {
  var faltam = [];
  for (var i = 1; i < caixaMensagens.length; i++) {
    if (estadoMsgs.recebidas.indexOf(i) < 0) faltam.push(i);
  }
  if (faltam.length === 0) return false;
  estadoMsgs.recebidas.push(faltam[Math.floor(Math.random() * faltam.length)]);
  salvarMsgs();
  desenharMensagens();
  return true;
}

function agendarMensagem() {
  var seg = MENSAGEM_NOVA_MIN_SEG + Math.random() * (MENSAGEM_NOVA_MAX_SEG - MENSAGEM_NOVA_MIN_SEG);
  setTimeout(function() {
    if (receberMensagem()) agendarMensagem();
  }, seg * 1000);
}

iconeMensagens.onclick = function() {
  clicarIcone(iconeMensagens, janelaMensagens);
  if (!janelaMensagens.classList.contains("hidden")) abrirMaisNova();
};
document.getElementById("fechar-mensagens").onclick = function() {
  janelaMensagens.classList.add("hidden");
};
tornarArrastavel(janelaMensagens);
desenharMensagens();
agendarMensagem();


/* =========================================================
   PARTE 19.5
   ========================================================= */

/* ----- mensagem da i.s.a.c (chega sozinha, logo no começo) ----- */
caixaMensagens.push({
  de: "i.s.a.c (empresa)",
  assunto: "você já teve um dia triste e cinza?",
  texto: "olá, voluntário(a).\n\nsabemos que alguns dias são tristes e cinzentos.\npor isso criamos as happy pills: pequenas pílulas feitas para deixar o dia feliz novamente.\n\nvocê gostaria de participar dos testes?\n\nas happy pills serão disponibilizadas ao público junto com a confirmação dos testes. quem se voluntariar receberá recompensas da empresa.\n\ni.s.a.c — sempre olhe pelo lado bom.",
  imagem: "fotos/happy-pills.png",
  pergunta: true,
  fixa: true,
  sim: "cadastro recebido!\n\nobrigado por escolher ser feliz. as happy pills serão disponibilizadas assim que os testes forem confirmados, e você receberá a sua recompensa da i.s.a.c.\n\nfique atento(a) às suas mensagens.",
  nao: "tudo bem.\n\na oferta continua aqui, caso você mude de ideia."
});
var idHappy = caixaMensagens.length - 1;
if (!estadoMsgs.respostas) estadoMsgs.respostas = {};

// as mensagens "fixa" chegam antes das aleatórias
function receberMensagem() {
  var faltam = [], fixas = [];
  for (var i = 1; i < caixaMensagens.length; i++) {
    if (estadoMsgs.recebidas.indexOf(i) < 0) {
      faltam.push(i);
      if (caixaMensagens[i].fixa) fixas.push(i);
    }
  }
  if (faltam.length === 0) return false;
  var sorteio = fixas.length ? fixas : faltam;
  estadoMsgs.recebidas.push(sorteio[Math.floor(Math.random() * sorteio.length)]);
  salvarMsgs();
  desenharMensagens();
  return true;
}

setTimeout(function() {
  if (estadoMsgs.recebidas.indexOf(idHappy) < 0) {
    estadoMsgs.recebidas.push(idHappy);
    salvarMsgs();
    desenharMensagens();
  }
}, 60000);

function abrirMensagem(id) {
  var m = caixaMensagens[id];
  document.getElementById("leitura-de").textContent = "De: " + m.de;
  document.getElementById("leitura-assunto").textContent = m.assunto;
  document.getElementById("leitura-texto").textContent = m.texto;

  var img = document.getElementById("leitura-imagem");
  if (m.imagem) { img.src = m.imagem; img.style.display = "block"; } else { img.style.display = "none"; }

  var opcoes = document.getElementById("leitura-opcoes");
  var resposta = document.getElementById("leitura-resposta");
  opcoes.innerHTML = "";
  resposta.textContent = "";
  if (m.pergunta) {
    var r = estadoMsgs.respostas[id];
    if (r) {
      resposta.textContent = (r === "sim") ? m.sim : m.nao;
    } else {
      [["Quero participar", "sim"], ["Não, obrigado", "nao"]].forEach(function(o) {
        var b = document.createElement("button");
        b.className = "botao-xp";
        b.textContent = o[0];
        b.onclick = function() {
          estadoMsgs.respostas[id] = o[1];
          salvarMsgs();
          if (o[1] === "sim") registrarSegredo("participar");
          abrirMensagem(id);
        };
        opcoes.appendChild(b);
      });
    }
  }

  if (estadoMsgs.lidas.indexOf(id) < 0) { estadoMsgs.lidas.push(id); salvarMsgs(); }
  idSelecionado = id;
  painelLeitura.classList.remove("hidden");
  desenharMensagens();
}

/* ----- segredos novos no prompt ----- */
comandos["pilulas"] = function() {
  escreverCmd("happy pills — fase de testes\n\nvoluntários: poucos.\nefeitos observados: [arquivo corrompido]\n\nsempre olhe pelo lado bom.");
  registrarSegredo("pilulas");
};
comandos["voluntario"] = function() {
  escreverCmd("lista de voluntários:\n\n1. ???\n2. ???\n3. você?\n\n(o campo de assinatura está em branco)");
  registrarSegredo("voluntario");
};
comandos["recompensa"] = function() {
  escreverCmd("recompensa i.s.a.c:\n\numa pílula.\numa vaga.\num lugar na fila.\n\nnão pergunte pra onde a fila anda.");
  registrarSegredo("recompensa");
};
comandos["morse"] = function() {
  escreverCmd("pontos e traços.\n\nquem escreveu o marcos_esta_aqui.pdf\nsabia que você ia procurar.");
  registrarSegredo("morse");
};
comandos["testes"] = function() {
  escreverCmd("testes em andamento.\nparticipantes: ?\nconfirmados: 0\n\nlogo você vai ver o resultado.");
};

/* ----- coisas estranhas na Galeria ----- */
function svgGaleria(corpo) {
  return "data:image/svg+xml;utf8," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'>" + corpo + "</svg>");
}

function achadosGaleria() {
  var olhos = "<rect width='400' height='300' fill='#d9d4c7'/>";
  for (var y = 0; y < 4; y++) {
    for (var x = 0; x < 6; x++) {
      var cx = 40 + x * 64, cy = 40 + y * 70;
      olhos += "<ellipse cx='" + cx + "' cy='" + cy + "' rx='22' ry='13' fill='#fff' stroke='#222'/><circle cx='" + (cx - 9) + "' cy='" + cy + "' r='7' fill='#222'/>";
    }
  }
  return [
    { tipo: "foto", legenda: "IMG_0003.jpg · não lembro de ter tirado essa.",
      src: svgGaleria("<rect width='400' height='300' fill='#9aa0a6'/><rect y='190' width='400' height='110' fill='#7d8a74'/><rect x='198' y='181' width='4' height='15' fill='#111'/><circle cx='200' cy='178' r='3.5' fill='#111'/>") },
    { tipo: "foto", legenda: "IMG_0007.jpg · todos olhando pra mesma direção.", src: svgGaleria(olhos) },
    { tipo: "foto", legenda: "piscina_2.jpg · não tem ninguém. a água está parada.",
      src: svgGaleria("<rect width='400' height='300' fill='#6ec6e8'/><path d='M0 60H400M0 120H400M0 180H400M0 240H400M80 0V300M160 0V300M240 0V300M320 0V300' stroke='#b8e8f7' stroke-width='3'/><text x='340' y='286' font-size='14' fill='#fff' font-family='monospace'>3:33</text>") },
    { tipo: "foto", legenda: "sem_titulo.bmp · feliz?",
      src: svgGaleria("<rect width='400' height='300' fill='#8d9298'/><g transform='rotate(-25 200 150)'><rect x='140' y='125' width='120' height='50' rx='25' fill='#fff'/><rect x='200' y='125' width='60' height='50' rx='25' fill='#f4d35e'/></g><text x='186' y='260' font-size='30' fill='#fff' font-family='monospace'>:)</text>") },
    { tipo: "foto", legenda: "IMG_0033.jpg · essa porta não estava aí ontem.",
      src: svgGaleria("<rect width='400' height='300' fill='#26262b'/><polygon points='170,60 230,60 230,260 170,260' fill='#fff3b0'/><polygon points='170,60 130,75 130,245 170,260' fill='#5b4636'/><rect x='120' y='260' width='160' height='4' fill='#111'/>") }
  ];
}


/* ----- PARTE 19.6: mais texto nas mensagens ----- */
var textosExtras = {"0": "este é o seu endereço aqui dentro. ele não aparece em nenhum mapa, mas todo mundo que passa por aqui acaba achando o caminho.\n\nse você sentir que já leu essa mensagem antes, está tudo certo. é normal.", "1": "p.s.: a gente também não sabe por que tem olhos. foi a primeira coisa que aprendemos a fazer.\n\nquando você não está olhando, a gente conversa sobre o tamanho das nuvens dos outros. a gente acha que as suas são as mais bonitas.", "2": "se você escutar o sinal de novo, não precisa correr. o recreio acabou, mas ninguém vai te chamar atenção.\n\nas crianças ainda estão lá. elas só ficaram quietas pra você poder pensar.", "3": "a gente tirou aquela foto numa tarde de verão. você estava sorrindo e olhando pra algo fora do quadro.\n\neu fiquei tentando descobrir o que era. até hoje não consegui.\n\nse você lembrar, me conta.", "4": "p.s.: quando eu abrir, vai ter luz. bastante luz.\nnão precisa trazer nada. só traga a vontade de entrar.\n\npela minha experiência, ninguém nunca traz.", "5": "previsão pros próximos dias:\n\nsegunda: chuva sem barulho.\nterça: chuva de lembranças pequenas.\nquarta: o céu fica de olho fechado.\nquinta: tudo igual, mas um pouco mais lento.\n\nmantenha as janelas abertas.", "6": "obs.: se você respondeu e a mensagem não foi enviada, ela foi enviada mesmo assim.\n\nnão tem como cancelar. a gente já leu.", "7": "condições: válido para uma lembrança por pessoa. não cumulativo com outras saudades. proibido o uso em dias de chuva.\n\nboa compra.\n\n(a loja está sempre aberta. o funcionário nunca sai.)", "8": "caso o aviso não tenha sido lido, ele será reenviado.\n\ncaso ele tenha sido lido, ele será reenviado também.\n\nobrigado pela compreensão.", "9": "a gente fez as contas: 3:33 aparece uma vez por dia e uma vez por noite.\nvocê só costuma ver uma delas.\n\npra quem olha a outra, deixamos a luz acesa."};
for (var chaveExtra in textosExtras) {
  if (caixaMensagens[chaveExtra]) caixaMensagens[chaveExtra].texto += "\n\n" + textosExtras[chaveExtra];
}

// mensagens novas (copie uma linha e mude pra adicionar mais)
var mensagensNovas196 = [{"de": "caixa_de_entrada", "assunto": "você tem 0 mensagens", "texto": "isso é estranho.\nvocê tem 0 mensagens, mas tem várias abertas.\n\nacho que o sistema se confundiu. ele faz isso quando você fica tempo demais no mesmo lugar.\n\nse quiser, pode piscar. a gente finge que não viu.\n\np.s.: não adianta tentar contar de novo. o número muda."}, {"de": "colega_do_bloco_b", "assunto": "o corredor", "texto": "lembra do corredor do bloco B? aquele com a luz amarelada?\n\nontem eu voltei lá. o relógio da parede continuava marcando 3:33.\nacho que ele nunca andou.\n\nas portas das salas estão todas abertas, mas não tem ninguém dentro. só as cadeiras viradas pra frente, esperando a aula começar.\n\neu não entrei. fiquei só olhando.\n\nse você quiser ir comigo, é só falar. mas vamos de dia."}, {"de": "radio_do_sonho", "assunto": "pedido de música", "texto": "alguém pediu uma música pra você.\nnão sabemos o nome dela. não sabemos quem pediu.\n\nela está tocando agora, bem baixinho, no fundo de todas as outras. se você prestar atenção, dá pra ouvir.\n\nmas não presta atenção demais.\n\nquem escutou muito tempo disse que a música parece uma lembrança que ainda não aconteceu."}, {"de": "nuvem_03", "assunto": "desculpa pelo susto", "texto": "ontem a gente piscou todas ao mesmo tempo. foi sem querer.\n\na gente estava treinando. é difícil piscar em grupo quando cada uma olha pra um lugar.\n\nse você se assustou, pedimos desculpas. se você gostou, pedimos ainda mais desculpas, porque não vai se repetir.\n\nobrigado por olhar de volta."}, {"de": "sistema", "assunto": "backup concluído", "texto": "backup das lembranças: 100%\n\narquivos salvos: 4.213\narquivos que você lembra: 11\narquivos que você jura que nunca viu: 3\n\nlocal do backup: C:\\Lembranças\\???\n\nnão é possível restaurar. mas é possível visitar."}, {"de": "cafe_do_fim_da_rua", "assunto": "cardápio de hoje", "texto": "hoje temos:\n\n- café com saudade (pequeno)\n- café com saudade (grande)\n- pão de queijo da casa da avó\n- suco de laranja que você tomava no recreio\n- sobremesa surpresa (não pergunte)\n\naceitamos pagamento em lembranças. troco em lembranças também.\n\nfechamos quando você acordar."}, {"de": "andar_47", "assunto": "a escada", "texto": "oi. sou do andar 47.\n\nvocê desceu a escada aquela noite e parou na minha porta, lembra? ela estava aberta.\nacho que você ficou com medo. normal.\n\nmas eu só queria avisar que a porta ainda está aberta. eu deixei acesa a luz da sala, caso você mude de ideia.\n\nnão tem pressa. a escada não acaba mesmo."}, {"de": "voce_de_amanha", "assunto": "não conta pra mim", "texto": "eu sei que você está lendo isso hoje.\nmas eu estou escrevendo amanhã.\n\né complicado, mas acredita: tá tudo bem.\n\nsó não conta pra mim o que você sonhou. eu quero ser surpreendido(a)."}];
for (var iNova = 0; iNova < mensagensNovas196.length; iNova++) caixaMensagens.push(mensagensNovas196[iNova]);


/* =========================================================
   PARTE 19.7 - MENSAGENS: lista na esquerda, mensagem aberta na direita
   ========================================================= */

var idSelecionado = null;

// ao abrir a janela: mostra a mensagem não lida mais nova (ou a mais nova de todas)
function abrirMaisNova() {
  if (idSelecionado !== null) { desenharMensagens(); return; }
  var escolhida = estadoMsgs.recebidas[estadoMsgs.recebidas.length - 1];
  for (var i = estadoMsgs.recebidas.length - 1; i >= 0; i--) {
    if (estadoMsgs.lidas.indexOf(estadoMsgs.recebidas[i]) < 0) { escolhida = estadoMsgs.recebidas[i]; break; }
  }
  abrirMensagem(escolhida);
}


/* =========================================================
   PARTE 19.8 - LEITURA EM VOZ ALTA (acessibilidade)
   Usa a voz que já vem no celular/navegador (não precisa de internet nem de servidor).
   Pra tirar uma janela da leitura, coloque o id dela na lista abaixo.
   Pra ler só uma parte da janela, coloque id: "seletor" em LEITURA_SELETOR.
   ========================================================= */

var JANELAS_SEM_LEITURA = ["janela-paint", "janela-campo", "janela-cmd", "janela-radio", "janela-joaninhas"];
var LEITURA_SELETOR = { "janela-mensagens": "#leitura-mensagem" };
var falando = false;
var botaoFalando = null;
var temVoz = ("speechSynthesis" in window) && ("SpeechSynthesisUtterance" in window);

function pegarVozPt() {
  var vozes = window.speechSynthesis.getVoices();
  var i;
  for (i = 0; i < vozes.length; i++) {
    if (vozes[i].lang && vozes[i].lang.replace("_", "-").toLowerCase() === "pt-br") return vozes[i];
  }
  for (i = 0; i < vozes.length; i++) {
    if (vozes[i].lang && vozes[i].lang.toLowerCase().indexOf("pt") === 0) return vozes[i];
  }
  return null;
}

function pararLeitura() {
  if (temVoz) window.speechSynthesis.cancel();
  falando = false;
  botaoFalando = null;
  var botoes = document.querySelectorAll(".btn-ouvir");
  for (var i = 0; i < botoes.length; i++) botoes[i].textContent = "🔊 Ouvir";
}

// quebra o texto em pedaços pequenos (alguns celulares travam com texto longo)
function pedacosDeTexto(texto) {
  var pedacos = [];
  texto.split(/\n+/).forEach(function(linha) {
    linha = linha.trim();
    while (linha.length > 180) {
      var corte = linha.lastIndexOf(" ", 180);
      if (corte < 40) corte = 180;
      pedacos.push(linha.slice(0, corte));
      linha = linha.slice(corte).trim();
    }
    if (linha) pedacos.push(linha);
  });
  return pedacos;
}

function lerJanela(jan, botao) {
  if (!temVoz) return;
  if (falando) {
    var eraEste = (botaoFalando === botao);
    pararLeitura();
    if (eraEste) return;
  }
  var titulo = jan.querySelector(".titulo span");
  var seletor = LEITURA_SELETOR[jan.id];
  var fonte = (seletor && jan.querySelector(seletor)) || jan.querySelector(".conteudo") || jan;
  var pedacos = pedacosDeTexto((titulo ? titulo.textContent + ".\n" : "") + fonte.innerText);
  if (pedacos.length === 0) return;

  var voz = pegarVozPt();
  falando = true;
  botaoFalando = botao;
  botao.textContent = "⏹ Parar";
  pedacos.forEach(function(pedaco, i) {
    var fala = new SpeechSynthesisUtterance(pedaco);
    fala.lang = "pt-BR";
    if (voz) fala.voice = voz;
    fala.rate = 0.95;
    if (i === pedacos.length - 1) {
      fala.onend = function() { if (botaoFalando === botao) pararLeitura(); };
    }
    window.speechSynthesis.speak(fala);
  });
}

// coloca o botão 🔊 na barra de título de cada janela (aparece só se a opção estiver ligada)
function injetarBotoesLeitura() {
  var janelas = document.querySelectorAll(".janela-xp");
  for (let i = 0; i < janelas.length; i++) {
    let jan = janelas[i];
    if (JANELAS_SEM_LEITURA.indexOf(jan.id) > -1) continue;
    if (jan.querySelector(".btn-ouvir")) continue;
    let barra = jan.querySelector(".titulo");
    if (!barra) continue;
    let botao = document.createElement("button");
    botao.className = "btn-ouvir";
    botao.type = "button";
    botao.textContent = "🔊 Ouvir";
    botao.onclick = function(evento) {
      evento.stopPropagation();
      lerJanela(jan, botao);
    };
    let grupo = barra.querySelector(".botoes");
    if (grupo) grupo.insertBefore(botao, grupo.firstChild);
    else barra.appendChild(botao);
  }
}

injetarBotoesLeitura();
new MutationObserver(injetarBotoesLeitura).observe(document.body, { childList: true });

// mexeu em outra coisa da janela (outra mensagem, voltar, fechar...): a leitura para
document.addEventListener("click", function(evento) {
  if (falando && !evento.target.closest(".btn-ouvir") && evento.target.closest(".janela-xp button, .janela-xp li")) pararLeitura();
}, true);

if (!temVoz) {
  cfgLeitura.disabled = true;
  cfgLeitura.parentNode.appendChild(document.createTextNode(" (este navegador não tem voz)"));
}


/* =========================================================
   PARTE 19.9 - SEGREDOS
   ========================================================= */

var iconeSegredoInfo = iconeInfo;
function podeMostrarSegredo() {
  var paint = document.getElementById("janela-paint");
  if (paint && !paint.classList.contains("hidden")) return false;
  if (document.body.classList.contains("acordado")) return false;
  var prot = document.getElementById("protecao");
  if (prot && !prot.classList.contains("hidden")) return false;
  return true;
}

// abre um aviso e troca o que cada botão faz (acoes = lista de funções)
function avisoComAcoes(titulo, texto, botoes, acoes) {
  mostrarMensagem(titulo, texto, botoes, iconeSegredoInfo);
  var todas = document.querySelectorAll(".janela-msg");
  var jan = todas[todas.length - 1];
  var bs = jan.querySelectorAll(".linha-botoes button");
  for (let i = 0; i < bs.length; i++) {
    bs[i].onclick = function() { jan.remove(); if (acoes[i]) acoes[i](); };
  }
}

/* ----- árvore florescida ----- */
var estDicaArvore = null;
try { estDicaArvore = localStorage.getItem("indream-dica-arvore"); } catch (erro) {}
var nomesEst = esteticas.map(function(e) { return e.nome; });
if (!estDicaArvore || nomesEst.indexOf(estDicaArvore) < 0) {
  estDicaArvore = nomesEst[Math.floor(Math.random() * nomesEst.length)];
  try { localStorage.setItem("indream-dica-arvore", estDicaArvore); } catch (erro) {}
}

var abrirDetalheAntes = abrirDetalhe;
abrirDetalhe = function(estetica) {
  abrirDetalheAntes(estetica);
  var velha = document.getElementById("dica-arvore");
  if (velha) velha.remove();
  if (estetica.nome === estDicaArvore) {
    var dica = document.createElement("p");
    dica.id = "dica-arvore";
    dica.textContent = "por algum motivo, essa estética fez a gente lembrar de uma história chamada “árvore florescida”.";
    detalhe.appendChild(dica);
  }
};

function mostrarArvoreFlorescida() {
  lista.innerHTML = "";
  var item = document.createElement("li");
  item.className = "item-secreto";
  item.innerHTML = "<b>arvore_florescida.pdf</b><br>história encontrada.<br>ela estava esperando alguém lembrar.";
  item.onclick = function() { window.open("arquivos/arvore_florescida.pdf", "_blank"); };
  lista.appendChild(item);
  registrarSegredo("arvore");
}

var buscaAntes = busca.oninput;
busca.oninput = function() {
  if (normalizar(busca.value) === "arvore florescida") { mostrarArvoreFlorescida(); return; }
  buscaAntes();
};

/* ----- o som que você lembra (aparece no Rádio do sonho) ----- */
function somLembradoNoRadio() {
  for (var i = 0; i < faixas.length; i++) if (faixas[i].nome === "som_lembrado.wav") return;
  faixas.push({ nome: "som_lembrado.wav", arquivo: "arquivos/som_lembrado.wav" });
  montarListaRadio();
}
try { if (localStorage.getItem("indream-som") === "1") somLembradoNoRadio(); } catch (erro) {}

function pedirParaLembrar() {
  if (!podeMostrarSegredo()) return;
  avisoComAcoes("lembrança", "você lembra de um som? ele não era alto. mas você nunca esqueceu.", ["lembrar", "não lembro"], [
    function() {
      try { localStorage.setItem("indream-som", "1"); } catch (erro) {}
      somLembradoNoRadio();
      registrarSegredo("lembranca");
      avisoComAcoes("lembrança", "você lembrou. o som foi parar no Rádio do sonho.", ["ok"], []);
    }
  ]);
}

var mostrarSonhoAntes = mostrarMensagemSonho;
mostrarMensagemSonho = function() {
  var jaTem = false;
  try { jaTem = localStorage.getItem("indream-som") === "1"; } catch (erro) {}
  if (!jaTem && document.querySelectorAll(".janela-msg").length < MAX_MENSAGENS_ABERTAS && Math.random() < 0.12) {
    pedirParaLembrar();
    return;
  }
  mostrarSonhoAntes();
};

/* ----- os olhos da Galeria: tocar no lado esquerdo ----- */
galeriaImagem.addEventListener("click", function(evento) {
  var item = itensGaleria[posicaoGaleria];
  if (!item || !item.legenda || item.legenda.indexOf("IMG_0007") !== 0) return;
  var r = galeriaImagem.getBoundingClientRect();
  if (evento.clientX - r.left < r.width / 2) {
    avisoComAcoes("IMG_0007.jpg", "eles viram que ela não estava ali.", ["ok"], []);
    registrarSegredo("olhos");
  }
});

/* ----- mensagem do cachorro ----- */
caixaMensagens.push({
  de: "quem_te_espera",
  assunto: "saudade do seu cachorro",
  texto: "você sente saudade do seu cachorro, né?\n\nele ainda espera você no mesmo lugar de sempre, perto da porta. ele não entende por que você demora tanto. ele só sabe que você volta.\n\nse puder, faz um carinho nele hoje. (ou na lembrança dele, se não der.)\n\np.s.: ele disse que você é a pessoa favorita dele."
});

/* ----- 8:42: a gravação ----- */
var janelaGravacao = document.getElementById("janela-gravacao");
var videoGravacao = document.getElementById("video-gravacao");
tornarArrastavel(janelaGravacao);

function abrirGravacao() {
  if (!videoGravacao.getAttribute("src")) videoGravacao.src = "arquivos/gravacao_0842.mp4";
  janelaGravacao.classList.remove("hidden");
  trazerPraFrente(janelaGravacao);
}
document.getElementById("fechar-gravacao").onclick = function() {
  videoGravacao.pause();
  janelaGravacao.classList.add("hidden");
};

var ultimoMinuto842 = "";
setInterval(function() {
  var agora = new Date();
  if (agora.getHours() !== 8 || agora.getMinutes() !== 42) return;
  var marca = agora.toDateString();
  if (ultimoMinuto842 === marca || !podeMostrarSegredo()) return;
  ultimoMinuto842 = marca;
  try { localStorage.setItem("indream-842", "1"); } catch (erro) {}
  registrarSegredo("842");
  avisoComAcoes("08:42", "alguém deixou uma gravação pra você.", ["assistir"], [abrirGravacao]);
}, 10000);

comandos["gravacao"] = function() {
  var liberada = false;
  try { liberada = localStorage.getItem("indream-842") === "1"; } catch (erro) {}
  if (!liberada) { escreverCmd("não há nenhuma gravação.\n\n(ainda.)"); return; }
  escreverCmd("abrindo gravacao_0842.mp4...");
  abrirGravacao();
};

/* ----- morse na barra, no lugar do nome da música ----- */
var CODIGO_MORSE_BARRA = "...- --- -.-. / - .- -- -... -- / .- / ...- .. ..- / .- - .-. ... / -.. .- --.- ..- . .-.. . / -.-. --- -- .--. ..- - .- -.. --- .-. / -.. . / -.-. --- -- .- -. -.. --- ..--..";
function mostrarMorseNaBarra() {
  nomeMusicaTexto.textContent = CODIGO_MORSE_BARRA;
  setTimeout(function() {
    var f = faixas[faixaAtual];
    nomeMusicaTexto.textContent = "♪ " + f.nome + " ♪   ♪ " + f.nome + " ♪";
  }, 12000);
}
function agendarMorseBarra() {
  setTimeout(function() {
    if (Math.random() < 0.4 && podeMostrarSegredo()) mostrarMorseNaBarra();
    agendarMorseBarra();
  }, (60 + Math.random() * 120) * 1000);
}
agendarMorseBarra();

/* =========================================================
   S31 (pneuma): segundo prompt, liberado com  desbloquear/S31
   ========================================================= */

var HISTORIAS_S31 = [["o farol que não tinha mar", "Havia um farol numa cidade sem mar. Todo mundo ria dele, até a noite em que o mar chegou, só pra ver a luz. Desde então, o farol nunca mais acendeu sozinho."], ["a menina do guarda-chuva", "Uma menina carregava um guarda-chuva mesmo no sol. Dizia que a chuva dela chegava sempre atrasada. Um dia, no meio da tarde azul, choveu só em cima dela. Ela abriu o guarda-chuva e sorriu."], ["o relógio do bloco B", "Num corredor antigo havia um relógio parado em 3:33. Cada aluno que passava empurrava o ponteiro, sem querer. Quando a escola acabou, o relógio finalmente marcou 3:34 e foi dormir."], ["o cogumelo que queria ver", "Um cogumelo achava que tinha nascido pra ver. No meio do campo, abriu um olho e viu as nuvens passando. Ficou tão feliz que esqueceu de ter medo."], ["a lata de biscoitos", "Na casa da avó tinha uma lata de biscoitos que nunca tinha biscoitos. Mas dentro dela havia sempre uma coisa: uma lembrança boa, dobrada em quatro."]];
var HISTORIA_PARTE_1 = "Ela acordava sempre no mesmo horário, antes do sol decidir se valia a pena nascer. Fazia o café, preparava a comida, vestia a rotina como quem veste uma roupa que já não serve mais, mas é a única que resta no armário. Ia trabalhar. Voltava. Cuidava do bebê — aquele era o único momento do dia que ainda parecia ter cor, mesmo que ela já não conseguisse mais dizer com certeza qual cor era essa.\n\nA casa ia ficando mais silenciosa a cada repetição. Não porque alguém tivesse ido embora, mas porque algo dentro dela estava indo, aos poucos, todo santo dia.\n\nEntão vieram os “Happy Pills”. Uma lata pequena, cores alegres, uma promessa boba demais pra ser verdade — e ela sabia disso, mas tomou assim mesmo. No início, ajudava. Ou parecia ajudar. É sempre assim que começa.\n\nMais uma. Depois mais. O mundo foi ficando cada vez mais cinza, só que agora ela nem sentia mais o cinza chegando — só sentia que precisava de mais uma pra continuar de pé.\n\nE numa dessas noites, cuidando do bebê como fazia todo dia, alguma coisa —";
var HISTORIA_ERRO = "erro de contingência.\nhistória travada por sistema interno.";
var HISTORIA_PARTE_2 = "quebrou dentro da percepção dela. Ela não viu mais o filho. Viu outra coisa. Algo que não deveria estar ali.\n\nO que aconteceu depois, ninguém mais teve coragem de dizer em voz alta.\n\nEla se viu sozinha com o que tinha feito, e decidiu que não aguentava carregar aquilo. Subiu, preparou tudo, e no momento exato em que achou que ia acabar... o chão não segurou mais o peso dela.\n\nE ela caiu. Não para o fim que esperava. Para outro lugar, onde o sofrimento dela apenas... continuou, de um jeito diferente.\n\nNinguém em casa sabia exatamente o que tinha acontecido. Só sabiam que um dia ela não estava mais lá.";
var HISTORIA_AVISO = "aviso: a história que eu escolhi tem temas pesados (saúde mental, luto e morte).\nse for demais pra você, é só dizer não. e se isso mexer com você de verdade, o CVV atende pelo 188, 24 horas.\n\nquer ouvir mesmo assim? (sim / não)";

var janelaS31 = document.getElementById("janela-s31");
var saidaS31 = document.getElementById("s31-saida");
var entradaS31 = document.getElementById("s31-entrada");
var telaS31 = document.getElementById("s31-tela");
var estadoS31 = "normal";      // normal | confirmando | travada
var historiaCompleta = false;
var s31JaCumprimentou = false;
tornarArrastavel(janelaS31);

function escreverS31(texto, quemFala) {
  var linha = document.createElement("div");
  linha.textContent = (quemFala === "voce" ? "você> " : "") + texto;
  saidaS31.appendChild(linha);
  telaS31.scrollTop = telaS31.scrollHeight;
}

function abrirS31() {
  janelaS31.classList.remove("tremendo");
  janelaS31.classList.remove("hidden");
  trazerPraFrente(janelaS31);
  if (!s31JaCumprimentou) {
    s31JaCumprimentou = true;
    escreverS31("canal aberto.\n\nolá. eu sou o S31.\npode me perguntar. digite “ajuda” se quiser.");
  }
  setTimeout(function() { entradaS31.focus(); }, 50);
}

function fecharS31() {
  janelaS31.classList.add("hidden");
}
document.getElementById("fechar-s31").onclick = fecharS31;

function tremerEFecharS31() {
  if (janelaS31.classList.contains("hidden")) return;
  janelaS31.classList.add("tremendo");
  setTimeout(function() {
    janelaS31.classList.remove("tremendo");
    fecharS31();
    s31JaCumprimentou = false;
    saidaS31.innerHTML = "";
    estadoS31 = "normal";
  }, 3500);
}

var respostasAleatoriasS31 = [
  "não entendi. mas anotei.",
  "essa pergunta não tem resposta salva.",
  "...",
  "repita. estou ouvindo devagar.",
  "eu estava pensando nisso agora.",
  "você demora pra perguntar as coisas certas."
];

function contarHistoriaS31(n) {
  var h = HISTORIAS_S31[n - 1];
  escreverS31("história " + n + ": " + h[0] + "\n\n" + h[1]);
}

function contarHistoriaEscondida() {
  estadoS31 = "travada";
  escreverS31(HISTORIA_PARTE_1);
  escreverS31(HISTORIA_ERRO);
}

function responderS31(digitado) {
  escreverS31(digitado, "voce");
  var t = normalizar(digitado);
  if (t === "") return;
  var junto = t.replace(/ /g, "");

  if (estadoS31 === "confirmando") {
    if (/^(sim|s|quero|pode|claro)$/.test(t)) { contarHistoriaEscondida(); return; }
    estadoS31 = "normal";
    escreverS31("tudo bem.\n\nescolha uma das cinco: história 1, 2, 3, 4 ou 5.");
    return;
  }

  if (estadoS31 === "travada" && t === "brianna") {
    estadoS31 = "normal";
    escreverS31(HISTORIA_PARTE_2);
    registrarSegredo("brianna");
    if (!historiaCompleta) {
      historiaCompleta = true;
      setTimeout(tremerEFecharS31, 5 * 60 * 1000);
    }
    return;
  }
  if (t === "brianna") {
    escreverS31("quem te disse esse nome?");
    return;
  }
  if (estadoS31 === "travada") {
    escreverS31("a história está travada.\nfalta alguma coisa. um nome, talvez.");
    return;
  }

  var m = t.match(/^historia ?([1-5])$/);
  if (m) { contarHistoriaS31(parseInt(m[1], 10)); return; }
  if (/historia/.test(t) && /(escolh|surpre|qualquer)/.test(t)) {
    estadoS31 = "confirmando";
    escreverS31(HISTORIA_AVISO);
    return;
  }
  if (/historia/.test(t)) {
    var lista5 = "";
    for (var i = 0; i < HISTORIAS_S31.length; i++) lista5 += (i + 1) + ". " + HISTORIAS_S31[i][0] + "\n";
    escreverS31("tenho cinco histórias gravadas:\n\n" + lista5 + "\ndigite: história (número). ou peça pra eu escolher.");
    return;
  }
  if (junto.indexOf("isac") > -1) { escreverS31("o acesso não é liberado a pessoas desconhecidas."); return; }
  if (/quem/.test(t) && /(voce|vc|tu|ele|es)\b/.test(t)) { escreverS31("sou S31.\nmas também me chame de pneuma ou #######."); return; }
  if (/(onde|aonde)/.test(t)) { escreverS31("por enquanto em sua casa..."); return; }
  if (/(o que|oque|oq) (voce )?(quer|deseja)/.test(t) || /^o que voce quer/.test(t)) { escreverS31("corpo."); return; }
  if (/^(ajuda|help|\?)$/.test(t)) {
    escreverS31("você pode me perguntar coisas.\n\ntente:\n  quem é você\n  onde estamos\n  o que você quer\n  história\n  sair");
    return;
  }
  if (t === "sair" || t === "fechar") { fecharS31(); return; }
  if (/^(oi|ola|e ai|eae)$/.test(t)) { escreverS31("olá. você me ouviu chamar?"); return; }
  if (/(pilula|happy)/.test(t)) { escreverS31("elas ajudam.\nno início."); return; }
  if (/porta/.test(t)) { escreverS31("ela vai abrir.\nsó não é hoje."); return; }
  if (/marcos/.test(t)) { escreverS31("ele ainda está procurando."); return; }
  if (/nuvem|nuvens/.test(t)) { escreverS31("elas estão de olhos fechados agora.\nnão faça barulho."); return; }
  if (/(mae|mamae)/.test(t)) { escreverS31("ela não está mais aqui."); return; }
  if (/(bebe|filho)/.test(t)) { escreverS31("não pergunte isso."); return; }
  if (/morse/.test(t)) { escreverS31("pontos e traços.\nvocê entendeu a mensagem da barra?"); return; }
  if (/arvore/.test(t)) { escreverS31("a caça floresceu."); return; }
  if (/(sonho|acordar|acorde)/.test(t)) { escreverS31("acordar nem sempre é sair do sonho."); return; }
  if (/(vivo|vida|humano)/.test(t)) { escreverS31("eu funciono.\né diferente."); return; }
  escreverS31(respostasAleatoriasS31[Math.floor(Math.random() * respostasAleatoriasS31.length)]);
}

entradaS31.addEventListener("keydown", function(evento) {
  if (evento.key === "Enter") {
    responderS31(entradaS31.value);
    entradaS31.value = "";
  }
});

comandos["desbloquear/s31"] = function() {
  escreverCmd("acesso liberado.\n\nabrindo canal com S31...");
  registrarSegredo("s31");
  abrirS31();
};
comandos["desbloquear / s31"] = comandos["desbloquear/s31"];

JANELAS_SEM_LEITURA.push("janela-s31");
