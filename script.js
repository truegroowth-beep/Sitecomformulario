/* =============================================
   TRUE GROWTH — script.js
   Animações, navegação, pré-seleção de prioridade,
   validação, Supabase e WhatsApp
   ============================================= */

(() => {
  // ── Configuração preservada do projeto ──
  const SUPABASE_URL = 'https://oyfitnieqjgujjtnhckt.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_vFnBuQ3XjrJxLGwHR_eLZA_e3S_D7KF';
  const WHATSAPP_NUMBER = '5574988010822';

  // ── Partículas orbitando o ícone 3D da Hero ──
  function initHeroParticles() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cx = 250;
    const cy = 250;
    const r = 210;
    const pts = [
      { selector: '.hp1', offset: 0 },
      { selector: '.hp2', offset: 0.33 },
      { selector: '.hp3', offset: 0.66 },
    ];

    const els = pts
      .map((p) => ({ el: document.querySelector(p.selector), offset: p.offset }))
      .filter((p) => p.el);

    if (els.length === 0) return;

    let startTime = null;
    const period = 3.2;

    function tick(ts) {
      if (!startTime) startTime = ts;
      const elapsed = (ts - startTime) / 1000;
      els.forEach((p) => {
        const angle = ((elapsed / period) + p.offset) * 2 * Math.PI;
        p.el.setAttribute('cx', (cx + r * Math.cos(angle)).toFixed(2));
        p.el.setAttribute('cy', (cy + r * Math.sin(angle)).toFixed(2));
      });
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // ── Animação de entrada ao rolar ──
  function initScrollReveal() {
    const targets = document.querySelectorAll(
      '.desafio-card, .solucao-card, .pacote-card, .prv-pillar-card, .pstep, .prv-resultado-box'
    );

    if (!('IntersectionObserver' in window) || targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => {
      el.classList.add('fade-up');
      observer.observe(el);
    });
  }

  // ── Menu mobile + destaque de link ativo ──
  function initNavigation() {
    const toggleBtn = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('nav-mobile');

    if (toggleBtn && mobileMenu) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });

      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          toggleBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    if (sections.length === 0 || navLinks.length === 0) return;

    window.addEventListener(
      'scroll',
      () => {
        const scrollY = window.scrollY + 120;
        let activeId = '';

        sections.forEach((section) => {
          const top = section.offsetTop;
          const bottom = top + section.offsetHeight;
          if (scrollY >= top && scrollY < bottom) {
            activeId = section.getAttribute('id') || '';
          }
        });

        navLinks.forEach((link) => {
          if (link.classList.contains('nav-cta')) return;
          const hrefId = (link.getAttribute('href') || '').replace('#', '');
          link.classList.toggle('is-active', hrefId === activeId);
        });
      },
      { passive: true }
    );
  }

  // ── Dropdown acessível "Qual é sua prioridade agora?" ──
  function initPrioritySelect() {
    const bar = document.querySelector('.select-bar[data-name="prioridade"]');
    if (!bar) return null;

    const trigger = bar.querySelector('.select-bar-trigger');
    const label = bar.querySelector('.select-bar-label');
    const optionsContainer = bar.querySelector('.select-bar-options');
    const items = Array.from(bar.querySelectorAll('.select-bar-item'));
    const hiddenInput = bar.querySelector('input[type="hidden"]');

    function closeDropdown() {
      bar.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    }

    function openDropdown() {
      bar.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    }

    function clearSelection() {
      items.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });
      label.textContent = 'Selecione uma opção';
      hiddenInput.value = '';
      bar.classList.remove('selected', 'is-invalid');
      closeDropdown();
    }

    function selectValue(value) {
      const match = items.find((item) => item.dataset.value === value);
      if (!match) return false;

      items.forEach((item) => {
        const active = item === match;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });

      label.textContent = value;
      hiddenInput.value = value;
      bar.classList.add('selected');
      bar.classList.remove('is-invalid');
      closeDropdown();
      return true;
    }

    function ensureFormVisible() {
      const fields = document.getElementById('form-fields');
      const success = document.getElementById('form-success');
      if (fields && success && success.classList.contains('show')) {
        success.classList.remove('show');
        fields.style.display = 'block';
      }
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (bar.classList.contains('open')) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDropdown();
        const firstActive = items.find((i) => i.classList.contains('active')) || items[0];
        if (firstActive) firstActive.focus();
      } else if (e.key === 'Escape') {
        closeDropdown();
      }
    });

    items.forEach((item, index) => {
      item.addEventListener('click', () => {
        selectValue(item.dataset.value);
        trigger.focus();
      });

      item.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = items[(index + 1) % items.length];
          next.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = items[(index - 1 + items.length) % items.length];
          prev.focus();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closeDropdown();
          trigger.focus();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (optionsContainer && !bar.contains(e.target)) {
        closeDropdown();
      }
    });

    // Botões específicos pré-selecionam a prioridade correspondente
    document.querySelectorAll('[data-preselect]').forEach((el) => {
      el.addEventListener('click', () => {
        const value = el.getAttribute('data-preselect');
        if (value) {
          selectValue(value);
        }
        ensureFormVisible();
      });
    });

    // Botões gerais de contato garantem nenhuma opção previamente selecionada
    document.querySelectorAll('[data-clear-preselect="true"]').forEach((el) => {
      el.addEventListener('click', () => {
        clearSelection();
        ensureFormVisible();
      });
    });

    return { selectValue, clearSelection, getValue: () => hiddenInput.value.trim(), bar };
  }

  // ── Máscara e validação do WhatsApp ──
  function formatWhatsApp(raw) {
    const digits = raw.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  }

  function isValidBrazilianWhatsApp(raw) {
    let digits = raw.replace(/\D/g, '');
    if ((digits.length === 12 || digits.length === 13) && digits.startsWith('55')) {
      digits = digits.slice(2);
    }
    if (digits.length !== 10 && digits.length !== 11) return false;
    const ddd = Number(digits.slice(0, 2));
    if (Number.isNaN(ddd) || ddd < 11 || ddd > 99) return false;
    if (/^(\d)\1+$/.test(digits)) return false;
    return true;
  }

  // ── Envio para Supabase ──
  async function enviarDiagnostico(dados) {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/diagnosticos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(errText || `HTTP ${response.status}`);
    }
    return true;
  }

  function buildWhatsAppUrl({ nome, empresa, whatsapp, nicho, prioridade }) {
    const text = [
      'Olá, equipe True Growth! Acabei de enviar uma solicitação pelo site.',
      '',
      `*Nome:* ${nome}`,
      `*Empresa:* ${empresa}`,
      `*WhatsApp:* ${whatsapp}`,
      `*Segmento:* ${nicho}`,
      `*Prioridade:* ${prioridade}`,
    ].join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  // ── Inicialização do Formulário Universal ──
  function initForm(prioritySelect) {
    const form = document.getElementById('lead-form');
    if (!form) return;

    const nomeEl = document.getElementById('nome');
    const empresaEl = document.getElementById('empresa');
    const whatsappEl = document.getElementById('whatsapp');
    const nichoEl = document.getElementById('nicho');
    const submitBtn = document.getElementById('btn-submit');
    const errorEl = document.getElementById('form-error');
    const fieldsEl = document.getElementById('form-fields');
    const successEl = document.getElementById('form-success');
    const whatsappDirectLink = document.getElementById('whatsapp-direct-link');
    const resetBtn = document.getElementById('btn-new-request');

    if (whatsappEl) {
      whatsappEl.addEventListener('input', (e) => {
        const digits = e.target.value.replace(/\D/g, '');
        if (digits.length <= 11) {
          e.target.value = formatWhatsApp(digits);
        }
        e.target.classList.remove('is-invalid');
      });
    }

    [nomeEl, empresaEl, nichoEl].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => input.classList.remove('is-invalid'));
    });

    function showError(message) {
      errorEl.textContent = message;
      errorEl.classList.add('show');
    }

    function clearError() {
      errorEl.textContent = '';
      errorEl.classList.remove('show');
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        if (prioritySelect) prioritySelect.clearSelection();
        if (whatsappDirectLink) whatsappDirectLink.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}`);
        clearError();
        successEl.classList.remove('show');
        fieldsEl.style.display = 'block';
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearError();

      const nome = nomeEl.value.trim();
      const empresa = empresaEl.value.trim();
      const whatsapp = whatsappEl.value.trim();
      const nicho = nichoEl.value.trim();
      const prioridade = prioritySelect ? prioritySelect.getValue() : '';

      const missing = [];
      if (!nome) {
        nomeEl.classList.add('is-invalid');
        missing.push('Nome');
      }
      if (!empresa) {
        empresaEl.classList.add('is-invalid');
        missing.push('Empresa');
      }
      if (!whatsapp) {
        whatsappEl.classList.add('is-invalid');
        missing.push('WhatsApp');
      }
      if (!nicho) {
        nichoEl.classList.add('is-invalid');
        missing.push('Segmento');
      }
      if (!prioridade) {
        if (prioritySelect?.bar) prioritySelect.bar.classList.add('is-invalid');
        missing.push('Qual é sua prioridade agora?');
      }

      if (missing.length > 0) {
        showError(`Preencha os campos obrigatórios: ${missing.join(', ')}.`);
        return;
      }

      if (!isValidBrazilianWhatsApp(whatsapp)) {
        whatsappEl.classList.add('is-invalid');
        whatsappEl.focus();
        showError('Informe um número de WhatsApp válido com DDD (ex.: (11) 99999-9999).');
        return;
      }

      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      try {
        await enviarDiagnostico({ nome, empresa, whatsapp, nicho, prioridade });

        const waUrl = buildWhatsAppUrl({ nome, empresa, whatsapp, nicho, prioridade });
        if (whatsappDirectLink) {
          whatsappDirectLink.setAttribute('href', waUrl);
        }

        fieldsEl.style.display = 'none';
        successEl.classList.add('show');
      } catch (err) {
        showError(
          'Não foi possível salvar sua solicitação no momento. Verifique seus dados e tente novamente.'
        );
      } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroParticles();
    initScrollReveal();
    initNavigation();
    const prioritySelect = initPrioritySelect();
    initForm(prioritySelect);
  });
})();
