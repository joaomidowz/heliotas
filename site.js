// HELIOTAS — site: monta a viagem pelo Sistema Solar a partir de dados.js e anima o scroll.
(() => {
  const D = window.HELIOTAS;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const suave = x => 1 - Math.pow(1 - x, 3);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  // Texto do bestiário: **negrito** vira <b>.
  const rico = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const fmt = (n, casas) => n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const guardiao = Object.fromEntries(D.viagem.map(g => [g.id, g]));

  // Título da aba, igual ao do jogo: um astro diferente a cada segundo.
  const icones = ['☀️', '🌍', '🌕', '🪐', '☄️', '🌑'];
  let tick = 0;
  const titulo = () => { document.title = `${icones[tick++ % icones.length]} Heliotas - Game`; };
  titulo();
  setInterval(titulo, 1000);

  // ---------------------------------------------------------------- distâncias
  const UA_KM = 149597871;  // 1 UA em km
  const UA_LUZ = 499.005;   // segundos que a luz leva para andar 1 UA
  const uaTexto = ua => ua < 0.0005 ? '0 UA' : ua < 0.1 ? `${fmt(ua, 4)} UA` : `${fmt(ua, ua < 10 ? 2 : 1)} UA`;
  const kmTexto = ua => {
    const km = ua * UA_KM;
    if (km < 1) return 'aqui';
    if (km < 1e6) return `≈ ${fmt(km / 1000, 0)} mil km`;
    if (km < 1e9) return `≈ ${fmt(km / 1e6, 0)} milhões de km`;
    return `≈ ${fmt(km / 1e9, 1)} bilhões de km`;
  };
  const luzTexto = ua => {
    const s = ua * UA_LUZ;
    if (s < 0.05) return 'luz: instantâneo';
    if (s < 60) return `luz: ${fmt(s, s < 10 ? 2 : 0)} s`;
    const t = Math.round(s);
    if (t < 3600) return `luz: ${Math.floor(t / 60)} min ${t % 60} s`;
    return `luz: ${Math.floor(t / 3600)} h ${Math.round((t % 3600) / 60)} min`;
  };
  const distancias = g => `
    <div class="distancias rise" style="--i:2">
      <p class="dist sol"><span class="dist-l">DO SOL</span><b>${uaTexto(g.ua)}</b><span>${g.ua ? `${kmTexto(g.ua)} · ${luzTexto(g.ua)}` : 'o centro do sistema'}</span></p>
      <p class="dist terra"><span class="dist-l">DA TERRA</span><b>${uaTexto(g.da_terra)}</b><span>${g.da_terra ? `${kmTexto(g.da_terra)} · ${luzTexto(g.da_terra)}` : 'você está aqui'}</span></p>
    </div>`;

  // ---------------------------------------------------------------- números da capa
  const NUMEROS = [['guardioes', 'Guardiões'], ['habilidades', 'habilidades'], ['inimigos', 'inimigos'],
    ['fases', 'fases'], ['capitulos', 'capítulos'], ['cenarios', 'cenários']];
  $('numeros').innerHTML = NUMEROS.map(([k, nome]) =>
    `<div class="stat"><p class="num" data-alvo="${D.numeros[k]}">${calmo ? D.numeros[k] : 0}</p><p class="lbl">${nome}</p></div>`).join('');

  function contar(bloco) {
    bloco.querySelectorAll('[data-alvo]').forEach(n => {
      const alvo = +n.dataset.alvo, t0 = performance.now();
      const passo = agora => {
        const p = clamp((agora - t0) / 1200, 0, 1);
        n.textContent = Math.round(alvo * suave(p));
        if (p < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    });
  }

  // ---------------------------------------------------------------- régua do Sistema Solar (escala logarítmica)
  const LOG_MIN = Math.log10(0.3), LOG_MAX = Math.log10(90);
  const naRegua = ua => (Math.log10(ua) - LOG_MIN) / (LOG_MAX - LOG_MIN) * 100;
  $('regua').innerHTML = `
    <span class="regua-sol" title="Sol"></span>
    <span class="regua-linha"></span>
    ${[1, 10].map(ua => `<span class="regua-marca" style="left:${naRegua(ua)}%"><i>${ua} UA</i></span>`).join('')}
    ${D.viagem.filter(g => g.ua > 0 && g.id !== 'lua').map((g, i) => `
      <span class="regua-astro ${i % 2 ? 'baixo' : ''}" style="left:${naRegua(g.ua)}%; --c:${g.cor}; --i:${i}">
        <i>${esc(g.nome)}</i></span>`).join('')}`;

  // ---------------------------------------------------------------- blocos de texto fixos da viagem
  const ATOS = {
    mercurio: ['ATO I · RUPTURA', 'Primeiro ajudamos. Depois perguntamos.'],
    ceres: ['ATO II · TRAVESSIA', 'Júpiter, você não precisa segurar tudo sozinho.'],
    netuno: ['ATO III · FRONTEIRA', 'Netuno, a gente não veio brigar. Viemos buscar a Terra.'],
  };
  const ROTA_EXTRA = { lua: 'A Lua acompanha a Terra, a 384 mil km dela.' };
  const TIPO = { Ataque: 'k-atk', Apoio: 'k-apo', Ultimate: 'k-ult', Passiva: 'k-pas' };

  const FUNCOES = [
    ['Protegem', 'Puxam os golpes com Provocação e aguentam o tranco.', ['jupiter', 'marte']],
    ['Curam e apoiam', 'Curam, dão Escudo, purificam e fortalecem a equipe.', ['lua', 'ceres', 'mercurio']],
    ['Causam dano', 'Derrubam inimigos, em um alvo ou em área.', ['sol', 'venus', 'terra', 'plutao']],
    ['Controlam', 'Congelam, confundem e viram o jogo com efeitos.', ['netuno', 'eris', 'urano']],
    ['Invocam', 'Criam luas que atacam e protegem sozinhas.', ['saturno']],
  ];
  const PODERES = [
    ['Dano em 1 alvo ou em área', 'Golpes diretos em um inimigo ou em todos de uma vez.', 'glossario/em_area.png'],
    ['Dano a cada rodada', 'Queimadura, Envenenamento e Enraizamento tiram vida no fim da vez.', 'glossario/dano_rodada.png'],
    ['Controle', 'Congelamento, Provocação, Clarão e Discórdia mudam o que o inimigo faz.', 'status/congelamento.png'],
    ['Proteção', 'Escudo, Proteção e Imunidade seguram o dano antes da vida.', 'glossario/escudo.png'],
    ['Cura e purificação', 'Devolvem vida e tiram o pior efeito negativo primeiro.', 'glossario/cura.png'],
    ['Cargas e invocações', 'Poderes que crescem com o tempo ou ficam no campo: fases da Lua, luas de Saturno.', 'moon_phases/lua_crescente.png'],
  ];

  function comoSeJoga() {
    const s = document.createElement('section');
    s.className = 'faixa como';
    s.id = 'como-jogar';
    s.innerHTML = `
      <div class="shade-even"></div>
      <div class="miolo">
        <div class="head">
          <p class="eyebrow rise">PRÓLOGO · COMO SE JOGA</p>
          <h2 class="rise" style="--i:1">Combate por turnos</h2>
          <p class="body rise" style="--i:2">No Prólogo, a Terra e a Lua ensinam o básico: escolher a habilidade, escolher o alvo e encher a barra de Alinhamento.</p>
        </div>
        <div class="grid3">
          <div class="panel rise" style="--i:3"><p class="prob-t">A rodada</p><p class="sub24">Primeiro é a vez dos Guardiões, depois a dos inimigos. A Velocidade decide quem age antes. Tocar num termo destacado abre o glossário.</p></div>
          <div class="panel rise" style="--i:4"><p class="prob-t">Três habilidades e uma passiva</p>
            <p class="sub24"><span class="pill k-atk">Ataque</span> dano em um ou em todos · <span class="pill k-apo">Apoio</span> cura, escudo e proteção ·
            <span class="pill k-ult">Ultimate</span> o golpe mais forte · <span class="pill k-pas">Passiva</span> funciona sozinha.</p></div>
          <div class="panel gold rise" style="--i:5"><p class="prob-t">Alinhamento</p>
            <p class="sub24">A equipe enche a barra junta: +12 por Ataque que acerta, +8 por Apoio. Com 100, a Ultimate fica disponível.</p>
            <div class="alinhamento"><span></span></div></div>
        </div>
        <h3 class="rise">Funções na equipe</h3>
        <div class="funcoes">${FUNCOES.map(([t, txt, ids], i) => `
          <div class="panel rise" style="--i:${i}">
            <div class="mini">${ids.map(id => `<img class="px" src="img/guardioes/${id}.webp" alt="${esc(guardiao[id].nome)}" title="${esc(guardiao[id].nome)}" loading="lazy">`).join('')}</div>
            <p class="prob-t">${t}</p><p class="sub24">${txt}</p></div>`).join('')}
        </div>
        <h3 class="rise">Tipos de poder</h3>
        <div class="grid3">${PODERES.map(([t, txt, ico], i) => `
          <div class="ico-row rise" style="--i:${i}"><img class="px" src="img/icones/${ico}" alt="" loading="lazy"><div><p class="prob-t">${t}</p><p class="sub24">${txt}</p></div></div>`).join('')}
        </div>
      </div>`;
    return s;
  }

  // ---------------------------------------------------------------- paradas (Guardiões) e chefes
  const ATRIB = [['vida', 'Vida', 'f-vida'], ['ataque', 'Ataque', 'f-atk'], ['armadura', 'Armadura', 'f-arm'], ['velocidade', 'Velocidade', 'f-vel']];
  const maxDe = lista => Object.fromEntries(ATRIB.map(([k]) => [k, Math.max(...lista.map(x => x.atributos[k]))]));
  const maxGuardiao = maxDe(D.viagem), maxVilao = maxDe(D.viloes);
  const barras = (x, max) => ATRIB.map(([k, nome, cor]) => `
    <div class="st"><span class="st-l">${nome}</span>
      <span class="st-t"><span class="st-f ${cor}" style="--v:${Math.round(x.atributos[k] / max[k] * 100)}%"></span></span>
      <span class="st-n">${(x.faixa && x.faixa[k]) || x.atributos[k]}</span></div>`).join('');

  function rumo(eyebrow, num, texto, citacao) {
    const r = document.createElement('section');
    r.className = 'trajeto rumo';
    r.innerHTML = `
      <p class="eyebrow rise">${eyebrow}</p>
      ${num ? `<p class="num rise" style="--i:1">${num}</p>` : ''}
      ${citacao ? `<p class="quote rise" style="--i:1">“${esc(citacao)}”</p>` : ''}
      <p class="body rise" style="--i:2">${esc(texto)}</p>`;
    return r;
  }

  function parada(g, i) {
    const s = document.createElement('section');
    s.className = 'parada' + (i % 2 ? ' inverso' : '');
    s.id = `astro-${g.id}`;
    s.dataset.ua = g.ua;
    s.dataset.terra = g.da_terra;
    s.style.setProperty('--cor', g.cor);
    s.style.setProperty('--lado', i % 2 ? -1 : 1);
    s.innerHTML = `
      <div class="cena">
        <img class="bg px" src="img/cenarios/guardioes/${g.id}.webp" alt="" loading="lazy">
        <div class="shade"></div>
        <div class="cena-grade">
          <div class="ficha">
            <p class="eyebrow rise">PARADA ${i + 1} DE ${D.viagem.length} · ${esc(g.categoria.toUpperCase())} · ${esc(g.localizacao.toUpperCase())}</p>
            <h2 class="rise" style="--i:1">${esc(g.nome)}</h2>
            <p class="g-title rise" style="--i:1">${esc(g.titulo)}</p>
            ${distancias(g)}
            <dl class="ciencia panel rise" style="--i:3">
              <dt>DESCOBERTA</dt><dd>${esc(g.descoberta)}</dd>
              <dt>VOCÊ SABIA?</dt><dd>${esc(g.voce_sabia)}</dd>
            </dl>
            <div class="no-jogo rise" style="--i:4">
              <div class="passiva panel gold">
                <p class="label">NO JOGO · ${esc(g.papel.toUpperCase())}</p>
                <p class="prob-t">${esc(g.passiva.nome)}</p>
                <p>${esc(g.passiva.texto)}</p>
              </div>
              <div class="g-stats">${barras(g, maxGuardiao)}</div>
            </div>
          </div>
          <div class="astro-lugar"><div class="astro"><img class="px bob" src="img/guardioes/${g.id}.webp" alt="${esc(g.nome)}, ${esc(g.titulo)}"></div></div>
        </div>
      </div>`;
    return s;
  }

  // Destaques de como o chefe luta: as regras com nome próprio (sem as regras gerais de todo chefe).
  const destaques = v => v.como_luta.filter(l => l.includes('**') && !/\*\*Defesa\*\*/.test(l)).slice(0, 3)
    .map(l => l.replace(/\s*\([^)]*\)/g, '').split(/(?<=\.)\s/)[0]);

  function chefe(v, i, final) {
    const s = document.createElement('section');
    s.className = 'parada chefe' + (i % 2 ? ' inverso' : '') + (final ? ' final' : '');
    s.id = `chefe-${v.id}`;
    s.style.setProperty('--cor', final ? 'var(--gold)' : 'var(--enemy)');
    s.style.setProperty('--lado', i % 2 ? -1 : 1);
    const onde = v.capitulos.length ? `CAPÍTULO ${v.capitulos[0]} · «${v.fase.toUpperCase()}»` : '';
    s.innerHTML = `
      <div class="cena">
        <img class="bg px" src="img/cenarios/chefes/${v.id}.webp" alt="" loading="lazy">
        <div class="shade"></div>
        <div class="cena-grade">
          <div class="ficha">
            <p class="alerta rise">${final ? '⚠ CHEFE FINAL' : '⚠ ALERTA · CHEFE'}</p>
            <p class="eyebrow rise" style="--i:1">${onde}</p>
            <h2 class="rise" style="--i:1">${esc(v.nome)}</h2>
            ${final ? `<p class="quote rise" style="--i:2">“Um planeta azul, com oceanos e vida. Exatamente o que faltava ao meu sistema.”</p>` : ''}
            <div class="panel rise" style="--i:2"><p class="label">CURIOSIDADE</p><p class="body">${esc(v.curiosidade)}</p></div>
            <div class="panel enemy rise" style="--i:3">
              <p class="label">GOLPE · ${esc(v.golpe.nome.toUpperCase())}</p>
              <p class="sub24">${esc(v.golpe.texto)}</p>
              <ul class="luta">${destaques(v).map(l => `<li>${rico(l)}</li>`).join('')}</ul>
            </div>
            <div class="g-stats rise" style="--i:4">${barras(v, maxVilao)}</div>
          </div>
          <div class="astro-lugar"><div class="astro"><img class="px bob" src="img/inimigos/${v.id}.webp" alt="${esc(v.nome)}"></div></div>
        </div>
      </div>`;
    return s;
  }

  const viagem = $('viagem');
  const chefesEm = corpo => D.viloes.filter(v => v.categoria === 'Chefe' && v.corpo === corpo);
  let nChefe = 0;
  D.viagem.forEach((g, i) => {
    if (i > 0) {
      const ato = ATOS[g.id];
      viagem.append(rumo(ato ? `${ato[0]} · PRÓXIMA PARADA` : 'PRÓXIMA PARADA', uaTexto(g.ua),
        ROTA_EXTRA[g.id] || `${g.nome} · ${g.localizacao}`, ato && ato[1]));
    }
    viagem.append(parada(g, i));
    if (g.id === 'lua') viagem.append(comoSeJoga());
    for (const v of chefesEm(g.id)) viagem.append(chefe(v, nChefe++, false));
  });

  // ---------------------------------------------------------------- spoilers: aviso, Ato IV e arquivo
  const spoilers = $('spoilers');
  spoilers.append(rumo('ATO IV · ALÉM DO SISTEMA', '', 'Doze Guardiões atravessam a última fronteira, além da Nuvem de Oort.',
    'Marte, cuide das Âncoras. Júpiter, proteja os outros. Eu vou buscar a Terra.'));
  for (const v of chefesEm('alem')) spoilers.append(chefe(v, nChefe++, false));
  spoilers.append(chefe(D.viloes.find(v => v.categoria === 'Chefe final'), nChefe++, true));
  spoilers.append($('arquivo'));

  function abrirSpoilers(rolar) {
    spoilers.hidden = false;
    $('aviso').classList.add('aberto');
    try { localStorage.setItem('heliotas-spoilers', '1'); } catch (e) { /* sem armazenamento: só nesta visita */ }
    medir();
    pedir();
    if (rolar) spoilers.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' });
  }
  $('ver-spoilers').addEventListener('click', () => abrirSpoilers(true));

  // ---------------------------------------------------------------- arquivo completo
  const ordemGuardioes = ['terra', 'lua', 'sol', 'mercurio', 'venus', 'marte', 'ceres', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao', 'eris'];
  const escolha = $('escolha-guardiao'), ficha = $('ficha-guardiao');
  escolha.innerHTML = ordemGuardioes.map(id => `
    <button type="button" data-id="${id}" aria-label="${esc(guardiao[id].nome)}" title="${esc(guardiao[id].nome)}">
      <img class="px" src="img/guardioes/${id}.webp" alt="" loading="lazy"><span>${esc(guardiao[id].nome)}</span></button>`).join('');
  function mostrarGuardiao(id) {
    const g = guardiao[id];
    escolha.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
    const hab = (h, tipo, icone) => `
      <div class="abl">
        <div class="abl-icon">${icone ? `<img class="px" src="${icone}" alt="" loading="lazy">` : ''}</div>
        <div class="abl-text">
          <div class="abl-head"><p class="abl-name">${esc(h.nome)}</p><span class="pill ${TIPO[tipo]}">${tipo}</span>${h.alvo ? `<span class="sub24">${esc(h.alvo)}</span>` : ''}</div>
          <p class="abl-txt">${esc(h.texto)}</p></div></div>`;
    ficha.innerHTML = `
      <div class="g-left">
        <img class="px bob g-retrato" src="img/guardioes/${id}.webp" alt="${esc(g.nome)}">
        <div><h3>${esc(g.nome)}</h3><p class="g-title">${esc(g.titulo)}</p><p class="lbl">${esc(g.papel)}</p></div>
        <div class="g-stats">${barras(g, maxGuardiao)}</div>
      </div>
      <div class="g-right">
        ${hab({ nome: g.passiva.nome, texto: g.passiva.texto, alvo: '' }, 'Passiva', 'img/icones/glossario/passiva.png')}
        ${g.habilidades.map(h => hab(h, h.tipo, h.icone)).join('')}
      </div>`;
    ficha.classList.remove('trocou');
    void ficha.offsetWidth;
    ficha.classList.add('trocou');
  }
  escolha.addEventListener('click', e => { const b = e.target.closest('button'); if (b) mostrarGuardiao(b.dataset.id); });
  mostrarGuardiao('terra');

  const CAT = { Comum: 'k-com', Grande: 'k-big', Elite: 'k-elite', Chefe: 'k-boss', 'Chefe final': 'k-ult' };
  $('lista-chefes').innerHTML = D.viloes.filter(v => v.categoria.startsWith('Chefe')).map(v => `
    <article class="boss ${v.categoria === 'Chefe final' ? 'final' : ''}">
      <img class="boss-bg px" src="img/cenarios/chefes/${v.id}.webp" alt="" loading="lazy">
      <div class="boss-shade"></div>
      <img class="boss-sprite px" src="img/inimigos/${v.id}.webp" alt="" loading="lazy">
      <div class="boss-txt">
        <p class="label">${v.categoria === 'Chefe final' ? 'CHEFE FINAL' : `CAPÍTULO ${v.capitulos[0]}`}</p>
        <p class="prob-t">${esc(v.nome)}</p>
        <p class="sub24"><b>${esc(v.golpe.nome)}:</b> ${esc(v.golpe.texto)}</p>
      </div>
      <details><summary>Como luta</summary><ul class="luta">${v.como_luta.map(l => `<li>${rico(l)}</li>`).join('')}</ul></details>
    </article>`).join('');
  $('lista-inimigos').innerHTML = D.viloes.filter(v => !v.categoria.startsWith('Chefe')).map(v => `
    <article class="en panel">
      <img class="px" src="img/inimigos/${v.id}.webp" alt="" loading="lazy">
      <div>
        <p class="en-name">${esc(v.nome)}</p>
        <span class="pill ${CAT[v.categoria]}">${v.categoria}</span>
        <p class="sub24"><b>${esc(v.golpe.nome)}:</b> ${esc(v.golpe.texto)}</p>
        <p class="en-cap">Capítulos ${v.capitulos.join(', ')}</p>
      </div>
    </article>`).join('');

  // Painel: um ponto por astro, clicável.
  $('orbita').innerHTML = D.viagem.map(g => `<li><a href="#astro-${g.id}" style="--c:${g.cor}">${esc(g.nome)}</a></li>`).join('');
  const pontos = [...document.querySelectorAll('#orbita a')];

  // ---------------------------------------------------------------- entrada dos blocos
  const ver = new IntersectionObserver(itens => itens.forEach(it => {
    if (!it.isIntersecting) return;
    it.target.classList.add('ativa');
    if (it.target.id === 'ideia') contar(it.target);
    ver.unobserve(it.target);
  }), { rootMargin: '0px 0px -18% 0px' });
  document.querySelectorAll('main section, #rodape').forEach(b => ver.observe(b));
  $('inicio').classList.add('ativa');

  // ---------------------------------------------------------------- scroll
  const cenas = [...document.querySelectorAll('.parada')];
  let medidas = [], ancoras = [], fimViagem = 0;
  function medir() {
    const vh = innerHeight;
    medidas = cenas.filter(s => s.offsetParent !== null).map(s => ({ s, top: s.offsetTop, h: s.offsetHeight }));
    ancoras = medidas.filter(m => m.s.dataset.ua !== undefined).map(m => ({ ...m, ua: +m.s.dataset.ua, terra: +m.s.dataset.terra,
      chegada: m.top + vh * 0.5 + (m.h - vh) * 0.25 }));
    const ultima = ancoras[ancoras.length - 1];
    fimViagem = ultima.top + ultima.h;
  }

  const topo = $('topo'), barra = $('barra'), painel = $('painel');
  const campos = { sol: [$('distancia'), $('km'), $('luz')], terra: [$('d-terra'), $('km-terra'), $('luz-terra')] };
  let pendente = false;
  function quadro() {
    pendente = false;
    const y = scrollY, vh = innerHeight;
    topo.classList.toggle('solido', y > vh * 0.5);
    barra.style.width = `${clamp(y / (document.documentElement.scrollHeight - vh), 0, 1) * 100}%`;

    for (const m of medidas) {
      if (y + vh < m.top || y > m.top + m.h) continue;
      const t = clamp((y - m.top) / Math.max(1, m.h - vh), 0, 1);
      const a = clamp((y - (m.top - vh)) / (vh + (m.h - vh) * 0.3), 0, 1);
      m.s.style.setProperty('--t', t.toFixed(3));
      m.s.style.setProperty('--a', calmo ? 1 : suave(a).toFixed(3));
    }

    // Distâncias: entre a chegada de uma parada e a da próxima, os números andam junto com o scroll.
    const meio = y + vh / 2;
    let sol = 0, terra = 1, atual = 0;
    for (let i = 0; i < ancoras.length; i++) {
      const a = ancoras[i], b = ancoras[i + 1];
      if (meio < a.chegada) break;
      atual = i; sol = a.ua; terra = a.terra;
      if (b && meio < b.chegada) {
        const p = (meio - a.chegada) / (b.chegada - a.chegada);
        sol = a.ua + (b.ua - a.ua) * p;
        terra = a.terra + (b.terra - a.terra) * p;
      }
    }
    painel.classList.toggle('visivel', meio > ancoras[0].top && y < fimViagem - vh * 0.3);
    const [ds, ks, ls] = campos.sol, [dt, kt, lt] = campos.terra;
    ds.textContent = uaTexto(sol); ks.textContent = sol ? kmTexto(sol) : 'no centro do sistema'; ls.textContent = sol ? luzTexto(sol) : '';
    dt.textContent = uaTexto(terra); kt.textContent = terra ? kmTexto(terra) : 'você está aqui'; lt.textContent = terra ? luzTexto(terra) : '';
    pontos.forEach((p, i) => { p.classList.toggle('atual', i === atual); p.classList.toggle('passou', i < atual); });
  }
  const pedir = () => { if (!pendente) { pendente = true; requestAnimationFrame(quadro); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', () => { medir(); montarCeu(); pedir(); });
  addEventListener('load', () => { medir(); pedir(); });
  medir();
  quadro();

  // Quem já abriu os spoilers antes não vê o aviso de novo.
  let viuAntes = false;
  try { viuAntes = localStorage.getItem('heliotas-spoilers') === '1'; } catch (e) { /* idem */ }
  if (viuAntes) abrirSpoilers(false);

  // Link direto para uma parada (ex.: #astro-marte): as seções nascem depois do carregamento, então rola até ela aqui.
  const alvo = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (alvo) {
    if (spoilers.contains(alvo)) abrirSpoilers(false);
    requestAnimationFrame(() => { alvo.scrollIntoView(); medir(); pedir(); });
  }

  // ---------------------------------------------------------------- céu de pixels
  // Três camadas de estrelas (como o menu do jogo): derivam devagar, piscam, esticam quando o scroll acelera.
  const ceu = $('ceu'), ctx = ceu.getContext('2d');
  const CAMADAS = [[70, 0.12, 1], [40, 0.3, 2], [16, 0.6, 3]];
  const CORES = ['#F5F7FF', '#F5F7FF', '#F5F7FF', '#A6D9F8', '#FFE37A'];
  let estrelas = [], cadente = null, W = 0, H = 0, ultimoY = scrollY, rapidez = 0, proxCadente = 4000;
  function montarCeu() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    ceu.width = Math.round(W * dpr); ceu.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const area = Math.max(0.6, (W * H) / (1280 * 720));
    estrelas = [];
    for (const [n, vel, tam] of CAMADAS)
      for (let i = 0; i < Math.round(n * area * 1.5); i++)
        estrelas.push({ x: Math.random() * W, y: Math.random() * H, vel, tam, fase: Math.random() * 6.3,
          cor: CORES[Math.floor(Math.random() * CORES.length)] });
  }
  function desenhar(ms) {
    const dy = calmo ? 0 : scrollY - ultimoY;
    ultimoY = scrollY;
    rapidez += (dy - rapidez) * 0.25;
    ctx.clearRect(0, 0, W, H);
    for (const e of estrelas) {
      e.y -= dy * e.vel + (calmo ? 0 : 0.04 * e.vel);
      if (e.y < -140) e.y += H + 280; else if (e.y > H + 140) e.y -= H + 280;
      ctx.globalAlpha = calmo ? 0.85 : 0.5 + 0.5 * Math.abs(Math.sin(ms * 0.0012 * (0.5 + e.vel) + e.fase));
      ctx.fillStyle = e.cor;
      const rastro = Math.min(Math.abs(rapidez) * e.vel * 1.2, 90);
      ctx.globalAlpha *= 1 - Math.min(0.5, rastro / 180);
      ctx.fillRect(Math.round(e.x), Math.round(rapidez > 0 ? e.y : e.y - rastro), e.tam, e.tam + Math.round(rastro));
    }
    // Estrela cadente de vez em quando.
    if (!calmo) {
      if (!cadente && ms > proxCadente) {
        cadente = { x: Math.random() * W * 0.8, y: Math.random() * H * 0.4, vida: 0 };
        proxCadente = ms + 6000 + Math.random() * 8000;
      }
      if (cadente) {
        cadente.vida += 1;
        ctx.globalAlpha = 1 - cadente.vida / 50;
        ctx.fillStyle = '#FFE37A';
        for (let k = 0; k < 8; k++)
          ctx.fillRect(Math.round(cadente.x + cadente.vida * 9 - k * 6), Math.round(cadente.y + cadente.vida * 4 - k * 3), 3, 3);
        if (cadente.vida >= 50) cadente = null;
      }
      requestAnimationFrame(desenhar);
    }
    ctx.globalAlpha = 1;
  }
  montarCeu();
  requestAnimationFrame(desenhar);
  if (calmo) addEventListener('scroll', () => requestAnimationFrame(desenhar), { passive: true });
})();
