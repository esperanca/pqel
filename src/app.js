// PQEL - Application initialization and event handling
// Modularized for maintainability

// ============ DOM Utilities ============
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const esc = (str) => str.replace(/[&<>"]/g, (char) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;'
}[char]));

const byId = (id) => books.find((b) => b.id === id);

// ============ Asset Mappings ============
const coverFiles = {
  essentialismo: 'essencialismo.jpg',
  apanhador: 'o-apanhador-no-campo-de-centeio.jpg',
  inferno: 'inferno-dan-brown.jpg',
  endurance: 'endurance-lansing.jpg',
  torto: 'torto-arado.jpg',
  goosebumps: 'night-of-the-living-dummy.jpg',
  morte: 'a-morte-e-um-dia-que-vale-a-pena-viver.jpg',
  alma: 'a-alma-da-lideranca.jpg',
  peso: 'o-peso-do-passaro-morto.jpg',
  robo: 'eu-robo.jpg',
  oracao: 'oracao-para-desaparecer.jpg',
  defeito: 'um-defeito-de-cor.jpg'
};

const portraits = {
  essentialismo: { file: 'greg-mckeown.jpg', credit: 'Fonte não registrada' },
  goosebumps: { file: 'r-l-stine.jpg', credit: 'Fonte não registrada' },
  morte: { file: 'ana-claudia-quintana-arantes.jpg', credit: 'Behemoth-GC · CC0' },
  peso: { file: 'aline-bei.jpg', credit: 'Mastrangelo Reino / Estadão' },
  torto: { file: 'itamar-vieira-junior.jpg', credit: 'André Koehne · CC BY-SA 4.0' },
  apanhador: { file: 'j-d-salinger.jpg', credit: 'Lotte Jacobi · domínio público' },
  inferno: { file: 'dan-brown.jpg', credit: 'Web Summit · CC BY 2.0' },
  alma: { file: 'deepak-chopra.jpg', credit: 'lifescript · CC BY 2.0' },
  robo: { file: 'isaac-asimov.jpg', credit: 'Phillip Leonian · domínio público' },
  oracao: { file: 'socorro-acioli.jpg', credit: 'Cromulo13 · CC BY-SA 3.0' },
  defeito: { file: 'ana-maria-goncalves.png', credit: 'Foto fornecida pelo usuário' }
};

// ============ Book Manager ============
const BookManager = (() => {
  function renderBooks(list = books) {
    $('#book-grid').innerHTML = list.map((b) => `
      <a href="${b.url}" class="book" data-book="${b.id}">
        <div class="cover${b.cover ? ' has-cover' : ''}" style="--cover:${b.color}">
          ${b.cover
            ? `<img src="assets/capas/${b.cover}" alt="Capa de ${b.title}" loading="lazy">`
            : b.title
          }
        </div>
        <div class="book-meta">
          <span>${b.person}</span>
          <span>${b.year}</span>
        </div>
        <h3>${b.title}</h3>
        <p>${b.author}</p>
      </a>
    `).join('');
  }

  function openBook(id) {
    const book = byId(id);
    const human = humanDescriptions[id];

    const description = human
      ? `<blockquote class="book-quote">"${esc(human.quote)}"</blockquote>
         <p class="description-credit">
           ${esc(human.credit.split(' · ')[0])} ·
           <a href="${esc(human.url)}">${esc(human.credit.split(' · ').slice(1).join(' · ') || 'Fonte')}</a>
         </p>`
      : '';

    $('#dialog-content').innerHTML = `
      <h2 id="dialog-title" class="dialog-title">${esc(book.title)}</h2>
      <div class="book-metadata">
        <p class="book-author">${esc(book.author)}</p>
        <p class="book-facts">
          <span>${book.year}</span>
          <span>${esc(book.genre)}</span>
        </p>
      </div>
      <div class="book-intro">
        <p class="book-description">${esc(book.synopsis)}</p>
        <ul class="topic-tags" aria-label="Temas do livro">
          ${book.themes.map((theme) => `<li>${esc(theme)}</li>`).join('')}
        </ul>
        ${description}
      </div>
    `;

    $('#book-dialog').showModal();
  }

  return { renderBooks, openBook };
})();

// ============ Connections Manager ============
const ConnectionsManager = (() => {
  const links = [
    ['A liderança como prática coletiva', 'Endurance', 'A Alma da Liderança', 'Sobreviver, decidir e sustentar um grupo em meio à incerteza.'],
    ['Quando a técnica pede responsabilidade', 'Eu, Robô', 'Inferno', 'Dois alertas ficcionais sobre consequências que excedem quem cria.'],
    ['O que a memória transmite', 'Torto Arado', 'Oração para Desaparecer', 'Ancestralidade, família e o trabalho de dizer o que a ausência tenta apagar.'],
    ['Finitude sem atalho', 'O Peso do Pássaro Morto', 'A Morte É um Dia que Vale a Pena Viver', 'Duas perspectivas para falar de perda, cuidado e o tempo que resta.']
  ];

  const analyses = [
    ['endurance', 'alma', 'Liderar é cuidar de outras pessoas. Em Endurance, decisões sustentam a sobrevivência do grupo; em A Alma da Liderança, a atenção ao outro se torna uma prática.'],
    ['robo', 'inferno', 'Uma máquina pode cumprir regras e ainda produzir consequências inesperadas? Asimov e Brown colocam a técnica diante da pergunta: quem responde pelo que é criado?'],
    ['torto', 'oracao', 'Uma família guarda histórias mesmo quando faltam palavras. Torto Arado e Oração para Desaparecer aproximam memória, ausência e aquilo que passa de uma geração a outra.'],
    ['peso', 'morte', 'Um romance e um relato sobre cuidado olham a perda de lugares diferentes. Juntos, convidam a pensar como a finitude transforma nossos vínculos e a maneira de viver.']
  ];

  let currentIndex = 0;

  function render() {
    const [bookIdA, bookIdB, description] = analyses[currentIndex];
    const first = byId(bookIdA);
    const second = byId(bookIdB);

    $('#connection-map').innerHTML = `
      <article class="analysis">
        <p class="analysis-pair">
          <button data-book="${bookIdA}">${first.title}</button>
          <span class="pair-connector" aria-hidden="true">&amp;</span>
          <button data-book="${bookIdB}">${second.title}</button>
        </p>
        <p class="analysis-description">${description}</p>
        <p class="analysis-people">${esc(first.person)} + ${esc(second.person)}</p>
      </article>
    `;

    $('#analysis-pages').innerHTML = analyses.map((_, index) => `
      <button type="button" data-analysis="${index}" aria-label="Conexão ${index + 1}" ${index === currentIndex ? 'aria-current="true"' : ''}>
        ${index + 1}
      </button>
    `).join('');
  }

  function setIndex(index) {
    currentIndex = index;
    render();
  }

  return { render, setIndex, analyses };
})();

// ============ Timeline Manager ============
const TimelineManager = (() => {
  function render() {
    $('#timeline-chart').innerHTML = [...books]
      .sort((a, b) => a.year - b.year)
      .map((b) => `
        <button class="time-item" data-book="${b.id}" aria-label="${esc(b.title)}, ${esc(b.author)}, ${b.year}. Abrir ficha.">
          <span class="timeline-year">${b.year}</span>
          ${portraits[b.id]
            ? `<img class="author-portrait" src="assets/autores/${portraits[b.id].file}" alt="" loading="lazy">`
            : `<span class="portrait-placeholder" aria-hidden="true">${b.author.split(' ').map((x) => x[0]).slice(0, 2).join('')}</span>`
          }
          <span class="timeline-author">${esc(b.author)}</span>
          <strong>${esc(b.title)}</strong>
        </button>
      `).join('');
  }

  return { render };
})();

// ============ Export Manager ============
const ExportManager = (() => {
  async function exportData(type) {
    let data = '';

    if (type === 'json') {
      data = JSON.stringify(books, null, 2);
    } else if (type === 'markdown') {
      data = books.map((b) => `## ${b.title}
- Autor: ${b.author}
- Indicação: ${b.person}
- Ano: ${b.year}
- Gênero: ${b.genre}
- Temas: ${b.themes.join(', ')}
- Sinopse: ${b.synopsis}
- Contexto: ${b.context}`).join('\n\n');
    } else if (type === 'csv') {
      const csvCell = (v) => '"' + String(v).replaceAll('"', '""') + '"';
      data = [
        'Pessoa,Título,Autor,Ano,Gênero,Temas,Sinopse,Contexto',
        ...books.map((b) =>
          [b.person, b.title, b.author, b.year, b.genre, b.themes.join('; '), b.synopsis, b.context]
            .map(csvCell)
            .join(',')
        )
      ].join('\n');

      const blob = new Blob(['﻿' + data], { type: 'text/csv;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'pqel-dados.csv';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      $('#export-status').textContent = 'CSV baixado.';
      return;
    } else if (type === 'prompt') {
      data = creationPrompt;
    }

    try {
      await navigator.clipboard.writeText(data);
      $('#export-status').textContent = 'Conteúdo copiado.';
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = data;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.append(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      textarea.remove();
      $('#export-status').textContent = copied ? 'Conteúdo copiado.' : 'Não foi possível copiar neste navegador.';
    }
  }

  return { exportData };
})();

// ============ Research Manager ============
const ResearchManager = (() => {
  function renderResearch(id) {
    const reviews = readerReviews[id] || [];
    const people = perspectives[id] || [];

    const reviewMarkup = reviews.map((r) => `
      <article class="voice-entry">
        <blockquote>"${esc(r.quote)}"</blockquote>
        <p>${esc(r.name)} · ${r.rating} estrelas · ${r.date}<br>
          <a href="${r.url}">Skoob · ${r.where}</a></p>
      </article>
    `).join('');

    const peopleMarkup = people.map((p) => `
      <article class="voice-entry">
        ${p.quote
          ? `<blockquote>"${esc(p.quote)}"</blockquote>`
          : `<p class="perspective-summary">${esc(p.summary)}</p>`
        }
        <p>${esc(p.name)} · ${esc(p.role)}<br>
          <a href="${p.url}">${esc(p.source)}</a></p>
        ${p.portrait
          ? `<figure class="expert-portrait">
              <img src="${p.portrait}" alt="Retrato de ${esc(p.name)}" loading="lazy">
              <figcaption><a href="${p.portraitSource}">${esc(p.portraitCredit)}</a></figcaption>
            </figure>`
          : ''
        }
      </article>
    `).join('');

    return `${people.length ? `<section class="research-section"><div class="voices">${peopleMarkup}</div></section>` : ''}`;
  }

  function enhanceBookDialog(id) {
    const content = $('#dialog-content');
    const tagsList = content.querySelector('.topic-tags');
    if (tagsList) {
      tagsList.insertAdjacentHTML('afterend', renderResearch(id));
    }
    content.insertAdjacentHTML('beforeend', `<p class="dialog-attribution">Indicado por ${esc(byId(id).person)} no dia 04/11</p>`);
  }

  return { enhanceBookDialog };
})();

// ============ Theme Manager ============
const ThemeManager = (() => {
  const themeNames = ['paper', 'ink', 'forest', 'wine', 'solar', 'cobalt'];

  function setTheme(theme) {
    if (!themeNames.includes(theme)) theme = 'paper';
    document.documentElement.dataset.theme = theme;
    $$('button[data-theme]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.theme === theme));
    try {
      localStorage.setItem('pqel-theme', theme);
    } catch {}
  }

  function setFont(font) {
    const validFonts = ['sans', 'mono', 'dm-sans', 'google-sans', 'open-mono'];
    if (!validFonts.includes(font)) font = 'sans';
    document.documentElement.dataset.font = font;
    $$('button[data-font]').forEach((button) => button.setAttribute('aria-pressed', button.dataset.font === font));
    try {
      localStorage.setItem('pqel-font', font);
    } catch {}
  }

  function initializeTheme() {
    try {
      setTheme(localStorage.getItem('pqel-theme') || 'paper');
    } catch {
      setTheme('paper');
    }
  }

  function initializeFont() {
    try {
      setFont(localStorage.getItem('pqel-font') || 'sans');
    } catch {
      setFont('sans');
    }
  }

  function initializeSizeControls() {
    let size = 1;
    $('#increase').onclick = () => {
      size = Math.min(1.35, size + 0.08);
      document.documentElement.style.setProperty('--size', size);
    };
    $('#decrease').onclick = () => {
      size = Math.max(0.9, size - 0.08);
      document.documentElement.style.setProperty('--size', size);
    };
  }

  return { setTheme, setFont, initializeTheme, initializeFont, initializeSizeControls, themeNames };
})();

// ============ UI Menu Handler ============
const UIMenuHandler = (() => {
  function initialize() {
    const utilityMenus = [...$$('.utilities details.themes')];

    function closeUtilityMenus(except) {
      utilityMenus.forEach((menu) => {
        if (menu !== except) menu.open = false;
      });
    }

    utilityMenus.forEach((menu) => {
      menu.querySelector('summary').addEventListener('click', () => closeUtilityMenus(menu));
      menu.querySelectorAll('.theme-menu button').forEach((button) => {
        button.addEventListener('click', () => {
          menu.open = false;
          menu.querySelector('summary').focus();
        });
      });
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.utilities details.themes')) closeUtilityMenus();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      const menu = utilityMenus.find((item) => item.open);
      if (menu) {
        event.preventDefault();
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });

    document.addEventListener('focusin', (event) => {
      const activeMenu = utilityMenus.find((menu) => menu.open);
      if (activeMenu && !activeMenu.contains(event.target)) activeMenu.open = false;
    });
  }

  return { initialize };
})();

// ============ Audio Manager ============
const AudioManager = (() => {
  let soundEnabled = true;
  let audioContext;

  function initialize() {
    const toggleButton = $('#sound-toggle');
    if (!toggleButton) return;

    toggleButton.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      toggleButton.setAttribute('aria-pressed', !soundEnabled);
      toggleButton.setAttribute('aria-label', soundEnabled ? 'Silenciar sons das interações' : 'Ativar sons das interações');
      toggleButton.title = soundEnabled ? 'Silenciar sons' : 'Ativar sons';
    });

    document.addEventListener('click', (event) => {
      if (!soundEnabled || !event.target.closest('button, a, summary')) return;
      playSound(event.target);
    });
  }

  function playSound(target) {
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const time = audioContext.currentTime;
      const isNavigation = Boolean(target.closest('a, .analysis-pair button'));

      oscillator.type = 'sine';
      oscillator.frequency.value = isNavigation ? 660 : 440;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(0.025, time + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);

      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(time);
      oscillator.stop(time + 0.06);
    } catch {}
  }

  return { initialize };
})();

// ============ Event Handlers ============
document.addEventListener('click', (event) => {
  const bookButton = event.target.closest('[data-book]');
  if (bookButton) {
    const id = bookButton.dataset.book;
    BookManager.openBook(id);
    ResearchManager.enhanceBookDialog(id);
  }

  if (event.target.matches('.close')) {
    $('#book-dialog').close();
  }

  const exportButton = event.target.closest('button[data-export]');
  if (exportButton) {
    $('#export-status').textContent = exportButton.dataset.export === 'csv' ? 'Preparando CSV…' : 'Copiando…';
    ExportManager.exportData(exportButton.dataset.export);
  }
});

$('#analysis-pages').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-analysis]');
  if (!button) return;
  const index = Number(button.dataset.analysis);
  ConnectionsManager.setIndex(index);
  $('#analysis-pages').querySelector(`[data-analysis="${index}"]`).focus();
});

$$('button[data-theme]').forEach((button) => {
  button.onclick = () => {
    ThemeManager.setTheme(button.dataset.theme);
    if (navigator.vibrate) navigator.vibrate(10);
  };
});

$$('button[data-font]').forEach((button) => {
  button.addEventListener('click', () => {
    ThemeManager.setFont(button.dataset.font);
  });
});

// ============ Author Link (stays on page) ============
const authorLink = $('.author-link');
if (authorLink) {
  authorLink.addEventListener('click', (e) => {
    e.preventDefault();
  });
}

// ============ Mobile Utilities Menu ============
function initializeMobileMenu() {
  const utilities = $('.utilities');
  if (!utilities) return;

  if (window.innerWidth <= 600) {
    const menu = document.createElement('div');
    menu.className = 'utilities-menu';

    const buttons = $$('.utilities > button:not(#sound-toggle)');
    const details = $('.utilities > details');

    buttons.forEach(btn => {
      const clone = btn.cloneNode(true);
      menu.appendChild(clone);
    });

    if (details) {
      const clone = details.cloneNode(true);
      menu.appendChild(clone);
    }

    utilities.appendChild(menu);

    utilities.addEventListener('click', (e) => {
      if (e.target.matches('.utilities::after') || e.target.closest('.utilities-menu')) {
        menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
      }
    });
  }
}

// ============ Application Initialization ============
function initializeApp() {
  BookManager.renderBooks();
  ConnectionsManager.render();
  TimelineManager.render();
  ThemeManager.initializeTheme();
  ThemeManager.initializeFont();
  ThemeManager.initializeSizeControls();
  UIMenuHandler.initialize();
  initializeMobileMenu();
  AudioManager.initialize();
}

document.addEventListener('DOMContentLoaded', initializeApp);
// Also run if DOM is already loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}
