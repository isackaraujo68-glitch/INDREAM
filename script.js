var botao = document.getElementById("start-button");
var menu = document.getElementById("start-menu");

botao.onclick = function() {
menu.classList.toggle("hidden");
};

var abrir = document.getElementById("abrir-janela");
var janela = document.getElementById("janela");
var fechar = document.getElementById("fechar-janela");

abrir.onclick = function() {
janela.classList.remove("hidden");
menu.classList.add("hidden");
};

fechar.onclick = function() {
janela.classList.add("hidden");
};

var relogio = document.getElementById("tray");

function atualizarRelogio() {
var agora = new Date();
var texto = agora.toLocaleTimeString("pt-BR", {hour: "2-digit", minute: "2-digit"});
relogio.textContent = texto;
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);

var esteticas = [
{
nome: "Dreamcore",
descricao: "Visual de sonho, nostálgico e meio estranho."
},
{
nome: "Weirdcore",
descricao: "Imagens esquisitas, granuladas, com textos soltos."
}
];

var lista = document.getElementById("lista-esteticas");

function mostrarEsteticas() {
lista.innerHTML = "";
for (var i = 0; i < esteticas.length; i++) {
var item = document.createElement("li");
item.innerHTML = "<b>" + esteticas[i].nome + "</b><br>" + esteticas[i].descricao;
lista.appendChild(item);
}
}

mostrarEsteticas();

var maximizar = document.getElementById("maximizar-janela");

maximizar.onclick = function() {
janela.classList.toggle("cheia");
};