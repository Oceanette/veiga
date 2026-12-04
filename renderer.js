var USUARIOS = {
  "15036865740": {
    senha: "UVA@03072003",
    nome: "Gabriel Machado Masseno",
    nomeCard: "Gabriel Machado<br>Masseno",
    email: "gabrielmasseno6@gmail.com",
    matricula: "1230110998",
    telefone: "(21) 980382236",
    cpf: "150.368.657-40",
    curso: "PSICOLOGIA",
    cursoCard: "PSICOLOGIA — BACHARELADO",
    cursoBack: "Psicologia (Bacharelado)",
    duracao: "5 anos · 10 períodos",
    ingresso: "2023.1",
    periodoAtual: "8º período",
    periodoAno: "2026.2",
    conclusao: "2027.2",
    campus: "CAMPUS TIJUCA",
    campusBack: "Tijuca",
    turno: "MATUTINO",
    turnoBack: "Matutino",
    codigoCurso: "410037",
    validade: "12/2026",
    perfil: "gabriel",
    foto: "assets/perfil-demo.John.jpg",
    docsPendentes: 1
  },
  "35976030840": {
    senha: "UVA@26042004",
    nome: "Octavio Emanuel Maximo",
    nomeCard: "Octavio Emanuel<br>Maximo",
    email: "12octavioe.maximo@gmail.com",
    matricula: "1240115540",
    telefone: "(21) 970215438",
    cpf: "359.760.308-40",
    curso: "TECNOLOGIA DA INFORMAÇÃO",
    cursoCard: "TECNOLOGIA DA INFORMAÇÃO — TI",
    cursoBack: "Tecnologia da Informação (TI)",
    duracao: "4 anos · 8 períodos",
    ingresso: "2024.1",
    periodoAtual: "6º período",
    periodoAno: "2026.2",
    conclusao: "2027.2",
    campus: "CAMPUS TIJUCA",
    campusBack: "Tijuca",
    turno: "NOTURNO",
    turnoBack: "Noturno",
    codigoCurso: "410122",
    validade: "12/2026",
    perfil: "octavio",
    foto: "assets/perfil-demo.Jane.jpeg",
    docsPendentes: 0
  }
};

var usuarioAtual = null;
var slideAtual = 0;
var slideTimer = null;
var totalSlides = document.querySelectorAll('.banner-slide').length;

function showScreen(id) {
  var screens = document.querySelectorAll('.screen');
  for (var i = 0; i < screens.length; i++) {
    screens[i].classList.remove('active');
  }
  var alvo = document.getElementById(id);
  if (alvo) alvo.classList.add('active');
  window.scrollTo(0, 0);
}

function mostrarErro(msg) {
  var el = document.getElementById('login-erro');
  el.textContent = msg;
  el.style.display = 'block';
}

function limparErro() {
  var el = document.getElementById('login-erro');
  el.style.display = 'none';
  el.textContent = '';
}

function aplicarFotoPadrao(src) {
  var avatarImg = document.getElementById('avatar-img');
  var avatarPlaceholder = document.getElementById('avatar-placeholder');
  var cardImg = document.getElementById('card-photo-img');
  var cardPlaceholder = document.getElementById('card-photo-placeholder');
  if (src) {
    avatarImg.src = src;
    avatarImg.style.display = 'block';
    avatarPlaceholder.style.display = 'none';
    cardImg.src = src;
    cardImg.style.display = 'block';
    cardPlaceholder.style.display = 'none';
    return;
  }
  avatarImg.src = '';
  avatarImg.style.display = 'none';
  avatarPlaceholder.style.display = 'block';
  cardImg.src = '';
  cardImg.style.display = 'none';
  cardPlaceholder.style.display = 'block';
}

function preencherDados(user) {
  usuarioAtual = user;
  document.getElementById('profile-name').textContent = user.nome;
  document.getElementById('profile-email').textContent = user.email;
  document.getElementById('profile-matricula').textContent = 'Matrícula: ' + user.matricula;
  document.getElementById('profile-telefone').textContent = user.telefone;
  document.getElementById('profile-curso').textContent = user.curso;
  document.getElementById('profile-campus').textContent = user.campus;
  document.getElementById('profile-turno').textContent = user.turno;
  document.getElementById('profile-periodo').innerHTML = user.duracao + '<br>Ingresso: ' + user.ingresso + ' &nbsp;·&nbsp; ' + user.periodoAtual + ' (' + user.periodoAno + ')';
  document.getElementById('card-name').innerHTML = user.nomeCard;
  document.getElementById('card-course').textContent = user.cursoCard;
  document.getElementById('card-meta').innerHTML = 'Matrícula: ' + user.matricula + '<br>CPF: ' + user.cpf + '<br>' + user.periodoAtual + ' · ' + user.periodoAno;
  document.getElementById('card-campus-bottom').textContent = 'Campus ' + user.campusBack + ' · ' + user.turnoBack;
  document.getElementById('back-curso').textContent = user.cursoBack;
  document.getElementById('back-duracao').textContent = user.duracao;
  document.getElementById('back-ingresso').textContent = user.ingresso;
  document.getElementById('back-periodo').textContent = user.periodoAtual + ' (' + user.periodoAno + ')';
  document.getElementById('back-conclusao').textContent = user.conclusao;
  document.getElementById('back-campus').textContent = user.campusBack;
  document.getElementById('back-turno').textContent = user.turnoBack;
  document.getElementById('card-validade').innerHTML = 'Válida até: <strong>' + (user.validade || '12/2026') + '</strong>';
  preencherSistemaAluno(user);
  aplicarFotoPadrao(user.foto || '');
  atualizarDocumentosPendentes(user);
}

function atualizarDocumentosPendentes(user) {
  var fab = document.getElementById('pending-fab');
  var countEl = document.getElementById('pending-count');
  if (!fab || !countEl) return;
  var n = user.docsPendentes || 0;
  countEl.textContent = n;
  fab.style.display = n > 0 ? '' : 'none';
}

function abrirDocumentosPendentes() {
  var n = usuarioAtual ? (usuarioAtual.docsPendentes || 0) : 0;
  if (n <= 0) {
    mostrarToast('Nenhum documento pendente');
    return;
  }
  mostrarToast(n + (n === 1 ? ' documento pendente para conferência' : ' documentos pendentes para conferência'));
}

function preencherSistemaAluno(user) {
  var nome = document.getElementById('lyceum-user-name');
  if (!nome) return;
  nome.textContent = user.nome;
  document.getElementById('lyceum-user-ra').textContent = 'RA: ' + user.matricula;
  document.getElementById('lyceum-course').textContent = (user.codigoCurso || '410037') + ' - ' + user.curso;
  var serie = String(user.periodoAtual).match(/\d+/);
  document.getElementById('lyceum-series').textContent = 'Série: ' + (serie ? serie[0] : '1');
}

function fazerLogin() {
  limparErro();
  var loginVal = document.getElementById('login-input').value.trim();
  var senhaVal = document.getElementById('senha-input').value;
  if (!loginVal) {
    mostrarErro('Informe o seu login.');
    return;
  }
  if (!senhaVal) {
    mostrarErro('Informe sua senha.');
    return;
  }
  // Aceita o CPF com ou sem pontuação (ex.: "150.368.657-40" ou "15036865740")
  var loginDigits = loginVal.replace(/\D/g, '');
  var user = USUARIOS[loginVal] || USUARIOS[loginDigits];
  if (!user || user.senha !== senhaVal) {
    mostrarErro('Login ou senha inválidos.');
    return;
  }
  var ls = document.getElementById('loading-screen');
  ls.style.display = 'flex';
  setTimeout(function() {
    ls.style.display = 'none';
    preencherDados(user);
    showScreen('screen-dashboard');
  }, 900);
}

function fazerLogout() {
  fecharPerfil();
  fecharCarteirinha();
  usuarioAtual = null;
  document.getElementById('login-input').value = '';
  document.getElementById('senha-input').value = '';
  limparErro();
  showScreen('screen-login');
}

function toggleSenha() {
  var input = document.getElementById('senha-input');
  input.type = input.type === 'password' ? 'text' : 'password';
}

function abrirPerfil() {
  document.getElementById('modal-perfil').classList.add('open');
}

function fecharPerfil() {
  document.getElementById('modal-perfil').classList.remove('open');
}

function fecharPerfilFora(e) {
  if (e.target === document.getElementById('modal-perfil')) fecharPerfil();
}

function carregarFoto(event) {
  var file = event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(ev) {
    var img = document.getElementById('avatar-img');
    var placeholder = document.getElementById('avatar-placeholder');
    img.src = ev.target.result;
    img.style.display = 'block';
    placeholder.style.display = 'none';
    sincronizarFotoCarteirinha();
  };
  reader.readAsDataURL(file);
}

function mostrarToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.style.opacity = '1';
  t.style.bottom = '2rem';
  setTimeout(function() {
    t.style.opacity = '0';
    t.style.bottom = '1rem';
  }, 2200);
}

function irParaSlide(idx) {
  var slides = document.querySelectorAll('.banner-slide');
  var dots = document.querySelectorAll('#banner-dots span');
  if (!slides.length) return;
  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove('active');
    if (dots[i]) dots[i].classList.remove('active');
  }
  slides[idx].classList.add('active');
  if (dots[idx]) dots[idx].classList.add('active');
  slideAtual = idx;
  reiniciarAutoRotacao();
}

function proximoSlide() {
  if (!totalSlides) return;
  irParaSlide((slideAtual + 1) % totalSlides);
}

function reiniciarAutoRotacao() {
  if (slideTimer) clearInterval(slideTimer);
  if (totalSlides) slideTimer = setInterval(proximoSlide, 5000);
}

function toggleSidebarItem(el) {
  el.classList.toggle('expanded');
  mostrarToast(el.childNodes[0].textContent.trim() + ' em breve');
}

function abrirSistemaAluno() {
  if (!usuarioAtual) {
    mostrarToast('Entre no portal para acessar o sistema');
    return;
  }
  preencherSistemaAluno(usuarioAtual);
  var sidebar = document.getElementById('lyceum-sidebar');
  if (sidebar) sidebar.classList.remove('open');
  showScreen('screen-sistema');
}

function voltarPortal() {
  var sidebar = document.getElementById('lyceum-sidebar');
  if (sidebar) sidebar.classList.remove('open');
  showScreen('screen-dashboard');
}

function toggleLyceumSidebar() {
  var sidebar = document.getElementById('lyceum-sidebar');
  if (sidebar) sidebar.classList.toggle('open');
}

function trocarModuloLyceum(el, titulo, mostrarFiltros) {
  var itens = document.querySelectorAll('.lyceum-nav-item');
  for (var i = 0; i < itens.length; i++) itens[i].classList.remove('active');
  if (el) el.classList.add('active');
  document.getElementById('lyceum-title').textContent = titulo;
  document.getElementById('lyceum-filters').style.display = mostrarFiltros ? 'grid' : 'none';
  document.getElementById('lyceum-result-card').textContent = 'Nenhum resultado encontrado.';
  if (window.innerWidth <= 760) toggleLyceumSidebar();
}

function filtrarAvisos() {
  var termo = document.getElementById('lyceum-search').value.trim();
  var resultado = document.getElementById('lyceum-result-card');
  resultado.textContent = termo ? 'Nenhum aviso encontrado para “' + termo + '”.' : 'Nenhum resultado encontrado.';
}

function alternarStatusPortal(el) {
  el.classList.toggle('on');
}

function abrirCarteirinha() {
  document.getElementById('card-overlay').classList.add('open');
  sincronizarFotoCarteirinha();
}

function fecharCarteirinha() {
  var overlay = document.getElementById('card-overlay');
  if (overlay) overlay.classList.remove('open');
  if (document.fullscreenElement) document.exitFullscreen();
}

function fecharCarteirinhaFora(e) {
  if (e.target === document.getElementById('card-overlay')) fecharCarteirinha();
}

function alternarTelaCheia() {
  var el = document.getElementById('card-overlay');
  if (!document.fullscreenElement) {
    var req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (req) {
      var retorno = req.call(el);
      if (retorno && retorno.catch) retorno.catch(function() { mostrarToast('Tela cheia não suportada neste navegador'); });
    } else {
      mostrarToast('Tela cheia não suportada neste navegador');
    }
  } else {
    var exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (exit) exit.call(document);
  }
}

function virarCartao() {
  var frente = document.getElementById('card-frente');
  var verso = document.getElementById('card-verso');
  var hint = document.querySelector('.card-flip-hint');
  if (verso.style.display === 'none') {
    frente.style.display = 'none';
    verso.style.display = 'block';
    hint.textContent = 'Toque para ver a frente';
  } else {
    frente.style.display = 'block';
    verso.style.display = 'none';
    hint.textContent = 'Toque para ver o verso';
  }
}

function sincronizarFotoCarteirinha() {
  var avatarImg = document.getElementById('avatar-img');
  var cardImg = document.getElementById('card-photo-img');
  var cardPlaceholder = document.getElementById('card-photo-placeholder');
  if (avatarImg && avatarImg.src && avatarImg.style.display !== 'none') {
    cardImg.src = avatarImg.src;
    cardImg.style.display = 'block';
    cardPlaceholder.style.display = 'none';
  }
}

function atualizarLabelTelaCheia() {
  var label = document.getElementById('fullscreen-btn-label');
  if (!label) return;
  label.textContent = document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia';
}

document.getElementById('senha-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' || e.keyCode === 13) fazerLogin();
});

document.addEventListener('fullscreenchange', atualizarLabelTelaCheia);
document.addEventListener('webkitfullscreenchange', atualizarLabelTelaCheia);
reiniciarAutoRotacao();
