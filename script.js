(function () {
  'use strict';

  var WHATSAPP_NUMBER = '5521985234514';

  function waLink(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function parseMoney(raw) {
    if (!raw) return 0;
    var cleaned = String(raw).replace(/[^0-9,.]/g, '').replace(/\./g, '').replace(',', '.');
    var n = parseFloat(cleaned);
    return isNaN(n) ? 0 : n;
  }

  function parseInt10(raw) {
    if (!raw) return 0;
    var n = parseInt(String(raw).replace(/[^0-9]/g, ''), 10);
    return isNaN(n) ? 0 : n;
  }

  function brl(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      siteNav.classList.toggle('is-open', !isOpen);
    });
    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(function (item) {
    var button = item.querySelector('.faq__question');
    var answer = item.querySelector('.faq__answer');
    var sign = item.querySelector('.faq__sign');
    button.addEventListener('click', function () {
      var isOpen = button.getAttribute('aria-expanded') === 'true';
      // Close all
      faqItems.forEach(function (other) {
        other.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq__answer').hidden = true;
        other.querySelector('.faq__sign').textContent = '+';
      });
      // Open this one if it was closed
      if (!isOpen) {
        button.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
        sign.textContent = '−';
      }
    });
  });

  /* ---------- Simulator ---------- */
  var parcelaInput = document.getElementById('s-parcela');
  var qtdInput = document.getElementById('s-qtd');
  var pctButtons = document.querySelectorAll('.pct-btn');
  var simEmpty = document.getElementById('sim-empty');
  var simFilled = document.getElementById('sim-filled');
  var simTotalEl = document.getElementById('sim-total');
  var simEconomyEl = document.getElementById('sim-economy');
  var simPctKicker = document.getElementById('sim-pct-kicker');
  var simWhatsapp = document.getElementById('sim-whatsapp');

  var currentPct = 50;

  function updateSimulator() {
    var parcela = parseMoney(parcelaInput.value);
    var qtd = parseInt10(qtdInput.value);
    var total = parcela * qtd;

    if (total > 0) {
      simEmpty.hidden = true;
      simFilled.hidden = false;
      var economia = total * (currentPct / 100);
      simTotalEl.textContent = brl(total);
      simPctKicker.textContent = 'COM REDUÇÃO DE ' + currentPct + '%, DEIXARIA DE PAGAR';
      simEconomyEl.textContent = brl(economia);
      var msg = 'Olá! Simulei no site: faltam ' + qtd + ' parcelas de ' + brl(parcela) +
        ', o que dá ' + brl(total) + ' até o fim. Gostaria de uma análise gratuita do meu contrato de financiamento.';
      simWhatsapp.setAttribute('href', waLink(msg));
    } else {
      simEmpty.hidden = false;
      simFilled.hidden = true;
    }
  }

  if (parcelaInput && qtdInput) {
    parcelaInput.addEventListener('input', updateSimulator);
    qtdInput.addEventListener('input', updateSimulator);
    pctButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        pctButtons.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        currentPct = parseInt(btn.getAttribute('data-pct'), 10);
        updateSimulator();
      });
    });
  }

  /* ---------- Contact form -> WhatsApp ---------- */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = document.getElementById('f-nome').value.trim();
      var parcela = document.getElementById('f-parcela').value.trim();
      var financiamento = document.getElementById('f-financiamento').value.trim();
      var divida = document.getElementById('f-divida').value.trim();

      var parts = [];
      parts.push('Olá' + (nome ? ', sou ' + nome : '') + '! Estou interessado em uma consultoria gratuita sobre meu financiamento de veículo.');
      if (parcela) parts.push('Valor das parcelas: ' + parcela + '.');
      if (financiamento) parts.push('Valor do financiamento: ' + financiamento + '.');
      if (divida) parts.push('Valor da dívida atual: ' + divida + '.');

      window.open(waLink(parts.join(' ')), '_blank', 'noopener');
    });
  }
})();
