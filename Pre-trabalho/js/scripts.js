'use strict';

/**
 * EcoPreserve JS — Inteligência Ambiental e Interação
 */

// =========================================
// MENU MOBILE (ACESSIBILIDADE)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('menu-btn');
  const links = document.getElementById('nav-links');
  
  if (btn && links) {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      links.classList.toggle('open');
      btn.setAttribute('aria-expanded', !isExpanded);
      // O símbolo do menu muda para 'X' quando aberto
      btn.textContent = isExpanded ? '☰' : '✕';
    });

    // Fecha ao clicar num link
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = '☰';
      })
    );
  }
});

// =========================================
// HELPERS
// =========================================
const $ = id => document.getElementById(id);

function mostrarMensagem(id, msg, isError = true) {
  const el = $(id);
  if (el) { 
    el.textContent = msg; 
    el.style.color = isError ? 'var(--clr-error)' : 'var(--clr-success)'; 
  }
}

function limparAlertas() {
  document.querySelectorAll('.error-msg').forEach(e => e.textContent = '');
}

// =========================================
// VALIDAÇÃO DO FORMULÁRIO DE VOLUNTÁRIO
// =========================================
const form = $('mainForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    limparAlertas();
    let valido = true;

    // Nome
    const nome = $('nome').value.trim();
    if (nome.length < 3) {
      mostrarMensagem('erro-nome', 'Introduza o seu nome completo (mín. 3 caracteres).');
      valido = false;
    }

    // Email
    const email = $('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      mostrarMensagem('erro-email', 'Formato de e-mail inválido.');
      valido = false;
    }

    // Telemóvel (Formato simples ou RegExp brasileiro do original)
    const tel = $('tel').value.trim();
    if (!tel) {
      mostrarMensagem('erro-tel', 'Contacto telefónico é necessário.');
      valido = false;
    }

    // Motivo (Textarea)
    const motivo = $('motivo').value.trim();
    if (motivo.length < 20) {
      mostrarMensagem('erro-motivo', 'Conte-nos um pouco mais (mín. 20 caracteres).');
      valido = false;
    }

    // Aceite
    if (!$('aceite').checked) {
      mostrarMensagem('erro-aceite', 'É necessário aceitar o Código de Ética.');
      valido = false;
    }

    if (valido) {
      // Feedback de Sucesso
      const success = $('successMsg');
      if (success) {
        success.style.display = 'block';
        form.reset();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => { success.style.display = 'none'; }, 6000);
      }
    }
  });
}

// =========================================
// GEOLOCALIZAÇÃO (COORDENADAS DE CAMPO)
// =========================================
function obterLocalizacao() {
  const out = $('geo-resultado');
  if (!out) return;

  if (!navigator.geolocation) {
    out.textContent = '❌ GPS não suportado pelo seu navegador.';
    return;
  }

  out.textContent = '🛰️ A localizar estação...';

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      out.innerHTML = `✅ <strong>Localização confirmada:</strong><br>Lat: ${latitude.toFixed(5)} | Long: ${longitude.toFixed(5)}`;
    },
    err => {
      out.textContent = '❌ Erro ao obter sinal GPS: ' + err.message;
    }
  );
}

// =========================================
// CANVAS: MAPA DE CALOR BIOLÓGICO
// =========================================
const canvas = $('meuCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  
  function simularDispersao() {
    // Desenha pequenos círculos verdes aleatórios (simulando mudas)
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#8BC34A';
      ctx.fill();
    }
  }

  function gerarMapaCalor() {
    ctx.fillStyle = 'rgba(211, 47, 47, 0.2)'; // Vermelho transparente
    ctx.fillRect(Math.random() * 200, Math.random() * 100, 150, 100);
  }

  function limparCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// =========================================
// WEB STORAGE (DIÁRIO DO EXPLORADOR)
// =========================================
function salvarStorage() {
  const valor = $('storageInput').value.trim();
  if (valor) {
    localStorage.setItem('ultima_observacao', valor);
    $('storage-resultado').textContent = '✅ Nota guardada no diário!';
    $('storageInput').value = '';
  }
}

function carregarStorage() {
  const nota = localStorage.getItem('ultima_observacao');
  $('storage-resultado').textContent = nota ? `Último avistamento: "${nota}"` : '📓 Diário vazio.';
}

// =========================================
// DRAG & DROP (PLANTIO DE MUDAS)
// =========================================
const mudas = $('drag-source');
const canteiro = $('drop-target');

if (mudas && canteiro) {
  mudas.addEventListener('dragstart', e => {
    e.dataTransfer.setData('text', '🌿 Muda Plantada');
    mudas.style.filter = 'grayscale(1)';
  });

  mudas.addEventListener('dragend', () => mudas.style.filter = 'none');

  canteiro.addEventListener('dragover', e => e.preventDefault());

  canteiro.addEventListener('drop', e => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text');
    canteiro.innerHTML = `<strong>${data} com sucesso!</strong>`;
    canteiro.style.background = 'var(--clr-light)';
    canteiro.style.borderColor = 'var(--clr-success)';
  });
}

// =========================================
// CLIPBOARD API (CÓDIGO DA ÁREA)
// =========================================
async function copiarTexto() {
  const texto = ($('clipboardText') || {textContent:''}).textContent.trim();
  const msg = $('clipboard-msg');
  
  try {
    await navigator.clipboard.writeText(texto);
    if (msg) {
      msg.textContent = '📋 Código copiado!';
      setTimeout(() => msg.textContent = '', 2000);
    }
  } catch (err) {
    console.error('Falha ao copiar:', err);
  }
}