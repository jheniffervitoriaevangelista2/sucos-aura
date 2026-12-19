// ---------- Carrinho ----------
var itens = [];

var contador = document.getElementById('n');
var carrinho = document.getElementById('carrinho');
var overlay = document.getElementById('overlay');
var listaCarrinho = document.getElementById('listaCarrinho');
var totalCarrinho = document.getElementById('totalCarrinho');
var btnFinalizar = document.getElementById('finalizar');
var carVazio = document.getElementById('carVazio');

var MSG_VAZIO = 'Seu carrinho está vazio.';
var MSG_PEDIDO = 'Pedido realizado! Obrigada pela preferência 🍊 (simulação)';

function formatar(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}

function abrirCarrinho() {
  carrinho.classList.add('aberto');
  overlay.classList.add('aberto');
  carrinho.setAttribute('aria-hidden', 'false');
  document.body.classList.add('travado');
}

function fecharCarrinho() {
  carrinho.classList.remove('aberto');
  overlay.classList.remove('aberto');
  carrinho.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('travado');
}

function desenharCarrinho() {
  var soma = 0;
  var quantidade = 0;

  listaCarrinho.innerHTML = '';

  itens.forEach(function (item, i) {
    soma += item.preco * item.qtd;
    quantidade += item.qtd;

    var li = document.createElement('li');
    li.className = 'car-item';
    li.innerHTML =
      '<div>' +
        '<strong>' + item.nome + '</strong>' +
        '<small>' + formatar(item.preco) + '</small>' +
      '</div>' +
      '<div class="car-qtd">' +
        '<button data-acao="menos" data-i="' + i + '" aria-label="Diminuir">−</button>' +
        '<span>' + item.qtd + '</span>' +
        '<button data-acao="mais" data-i="' + i + '" aria-label="Aumentar">+</button>' +
        '<button class="remover" data-acao="remover" data-i="' + i + '" aria-label="Remover item">🗑</button>' +
      '</div>';
    listaCarrinho.appendChild(li);
  });

  contador.textContent = quantidade;
  totalCarrinho.textContent = formatar(soma);
  btnFinalizar.disabled = itens.length === 0;
}

// Abrir e fechar
document.getElementById('abrirCarrinho').addEventListener('click', abrirCarrinho);
document.getElementById('fecharCarrinho').addEventListener('click', fecharCarrinho);
overlay.addEventListener('click', fecharCarrinho);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') fecharCarrinho();
});

// Botões "Adicionar"
document.querySelectorAll('.add').forEach(function (botao) {
  botao.addEventListener('click', function () {
    var nome = botao.dataset.nome;
    var preco = parseFloat(botao.dataset.preco);

    var achado = itens.find(function (item) {
      return item.nome === nome;
    });

    if (achado) {
      achado.qtd++;
    } else {
      itens.push({ nome: nome, preco: preco, qtd: 1 });
    }

    carVazio.textContent = MSG_VAZIO;
    desenharCarrinho();

    var textoOriginal = botao.textContent;
    botao.textContent = 'Adicionado ✓';
    setTimeout(function () {
      botao.textContent = textoOriginal;
    }, 1200);
  });
});

// Botões + / − / remover dentro do carrinho
listaCarrinho.addEventListener('click', function (e) {
  var botao = e.target.closest('button');
  if (!botao) return;

  var i = parseInt(botao.dataset.i, 10);
  var acao = botao.dataset.acao;

  if (acao === 'mais') {
    itens[i].qtd++;
  } else if (acao === 'menos') {
    itens[i].qtd--;
    if (itens[i].qtd <= 0) itens.splice(i, 1);
  } else if (acao === 'remover') {
    itens.splice(i, 1);
  }

  carVazio.textContent = MSG_VAZIO;
  desenharCarrinho();
});

// Finalizar pedido (simulação: não abre nada, só limpa o carrinho)
btnFinalizar.addEventListener('click', function () {
  if (itens.length === 0) return;

  itens = [];
  desenharCarrinho();
  carVazio.textContent = MSG_PEDIDO;
});

desenharCarrinho();

// ---------- Setas do carrossel de sabores ----------
var trilho = document.getElementById('cards');

function passo() {
  return trilho.querySelector('.card').offsetWidth + 18;
}

document.getElementById('next').addEventListener('click', function () {
  trilho.scrollBy({ left: passo(), behavior: 'smooth' });
});

document.getElementById('prev').addEventListener('click', function () {
  trilho.scrollBy({ left: -passo(), behavior: 'smooth' });
});

// ---------- Sombra no menu fixo ao rolar ----------
var menu = document.querySelector('.menu');

window.addEventListener('scroll', function () {
  menu.classList.toggle('rolou', window.scrollY > 10);
});