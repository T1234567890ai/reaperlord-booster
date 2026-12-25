/* =========================================================
   我爱说实话 · 打手工作台
   Data + rendering + interactions (vanilla JS, no build step)
   ========================================================= */
(() => {
  'use strict';

  const PROFILE = {
    name: 'Reaperlord',
    rank: '招牌英杰',
    status: '离线',
    roles: ['重装', '输出', '支援'],
    roleNote: '55＋66模式均可接',
    bio: '国服三位置百强 · nexon韩服英杰支援 · 多赛季三位置留榜',
    cnId: 'Reaperlord#5113',
    krId: '韩国棒子再叫撕冯#8196',
    totalOrders: 886,
    rating: '99.7%',
    afterSales: 2,
    wallet: 0,
    earned: 283505,
    withdrawn: 283015
  };

  const RANK_COLORS = {
    quick: '#8ed36b',
    platinum: '#63d3d1',
    emerald: '#58d59d',
    diamond: '#6fb9ff',
    master: '#b393ff',
    grandmaster: '#ff8e69',
    hero: '#f4d28d',
    placement: '#f99e1a',
    drive3000: '#5dc9ee',
    drive4000: '#9e8cff'
  };

  const HERO_CUSTOM = {
    id: 'hero-custom',
    title: '英杰定制',
    subtitle: '私聊客服 · 三区通用',
    priceLabel: '私聊客服',
    unitLabel: '三区通用',
    orders: 1,
    afterSales: 0,
    rank: 'hero',
    code: 'CUSTOM-HERO',
    shared: true,
    isCustom: true
  };

  const REGIONS = {
    companion: {
      key: 'companion',
      index: '01',
      label: '陪玩',
      en: 'DUO PLAY',
      color: '#f99e1a',
      unit: '/小时',
      unitLong: '每小时',
      aftersales: 2,
      ruleLabel: '陪玩规则',
      items: [
        { id: 'duo-quick', title: '快速及下三段', subtitle: '快速 / 下三段', price: 90, orders: 31, afterSales: 0, rank: 'quick', code: 'DUO-01' },
        { id: 'duo-plat-53', title: '白金 5-3', subtitle: '白金段位', price: 110, orders: 14, afterSales: 0, rank: 'platinum', code: 'DUO-02' },
        { id: 'duo-plat-21', title: '白金 2-1', subtitle: '白金段位', price: 125, orders: 10, afterSales: 0, rank: 'platinum', code: 'DUO-03' },
        { id: 'duo-emerald-53', title: '翡翠 5-3', subtitle: '翡翠段位', price: 140, orders: 8, afterSales: 0, rank: 'emerald', code: 'DUO-04' },
        { id: 'duo-emerald-21', title: '翡翠 2-1', subtitle: '翡翠段位', price: 155, orders: 9, afterSales: 0, rank: 'emerald', code: 'DUO-05' },
        { id: 'duo-diamond-53', title: '钻石 5-3', subtitle: '钻石段位', price: 170, orders: 103, afterSales: 0, rank: 'diamond', code: 'DUO-06' },
        { id: 'duo-diamond-21', title: '钻石 2-1', subtitle: '钻石段位', price: 200, orders: 108, afterSales: 0, rank: 'diamond', code: 'DUO-07' },
        { id: 'duo-master-53', title: '大师 5-3', subtitle: '大师段位', price: 225, orders: 113, afterSales: 1, rank: 'master', code: 'DUO-08' },
        { id: 'duo-master-21', title: '大师 2-1', subtitle: '大师段位', price: 265, orders: 110, afterSales: 1, rank: 'master', code: 'DUO-09' },
        { id: 'duo-gm-53', title: '宗师 5-3', subtitle: '宗师段位', price: 300, orders: 6, afterSales: 0, rank: 'grandmaster', code: 'DUO-10' },
        { id: 'duo-gm-31', title: '宗师 3-1', subtitle: '宗师段位', price: 350, orders: 4, afterSales: 0, rank: 'grandmaster', code: 'DUO-11' }
      ]
    },
    placement: {
      key: 'placement',
      index: '02',
      label: '定级赛',
      en: 'PLACEMENT',
      color: '#5dc9ee',
      unit: '/10把',
      unitLong: '每 10 把',
      aftersales: 0,
      ruleLabel: '定级赛规则',
      items: [
        { id: 'place-low', title: '下三段', subtitle: '10 把定级赛', price: 225, orders: 3, afterSales: 0, rank: 'quick', code: 'PLC-01' },
        { id: 'place-plat', title: '白金', subtitle: '10 把定级赛', price: 250, orders: 2, afterSales: 0, rank: 'platinum', code: 'PLC-02' },
        { id: 'place-emerald', title: '翡翠', subtitle: '10 把定级赛', price: 325, orders: 2, afterSales: 0, rank: 'emerald', code: 'PLC-03' },
        { id: 'place-diamond', title: '钻石', subtitle: '10 把定级赛', price: 425, orders: 44, afterSales: 0, rank: 'diamond', code: 'PLC-04' },
        { id: 'place-master', title: '大师', subtitle: '10 把定级赛', price: 550, orders: 40, afterSales: 0, rank: 'master', code: 'PLC-05' },
        { id: 'place-gm', title: '宗师', subtitle: '10 把定级赛', price: 700, orders: 1, afterSales: 0, rank: 'grandmaster', code: 'PLC-06' }
      ]
    },
    competitive: {
      key: 'competitive',
      index: '03',
      label: '竞逐',
      en: 'DRIVE',
      color: '#9e8cff',
      unit: '/竞技点档',
      unitLong: '每个竞技点档位',
      aftersales: 0,
      ruleLabel: '竞逐规则',
      brackets: [
        {
          key: '3000',
          label: '3000竞技点',
          color: '#5dc9ee',
          title: '3000 竞技点档位',
          items: [
            { id: 'drive3000-low', title: '下三段', subtitle: '3000 竞技点', price: 200, orders: 5, afterSales: 0, rank: 'drive3000', unit: '/3000竞技点', code: 'DR3-01' },
            { id: 'drive3000-plat', title: '白金', subtitle: '3000 竞技点', price: 300, orders: 4, afterSales: 0, rank: 'platinum', unit: '/3000竞技点', code: 'DR3-02' },
            { id: 'drive3000-emerald', title: '翡翠', subtitle: '3000 竞技点', price: 325, orders: 3, afterSales: 0, rank: 'emerald', unit: '/3000竞技点', code: 'DR3-03' },
            { id: 'drive3000-diamond', title: '钻石', subtitle: '3000 竞技点', price: 400, orders: 3, afterSales: 0, rank: 'diamond', unit: '/3000竞技点', code: 'DR3-04' },
            { id: 'drive3000-master', title: '大师', subtitle: '3000 竞技点', price: 500, orders: 2, afterSales: 0, rank: 'master', unit: '/3000竞技点', code: 'DR3-05' },
            { id: 'drive3000-gm', title: '宗师', subtitle: '3000 竞技点', price: 600, orders: 1, afterSales: 0, rank: 'grandmaster', unit: '/3000竞技点', code: 'DR3-06' }
          ]
        },
        {
          key: '4000',
          label: '4000竞技点',
          color: '#9e8cff',
          title: '4000 竞技点档位',
          items: [
            { id: 'drive4000-low', title: '下三段', subtitle: '4000 竞技点', price: 250, orders: 3, afterSales: 0, rank: 'drive4000', unit: '/4000竞技点', code: 'DR4-01' },
            { id: 'drive4000-plat', title: '白金', subtitle: '4000 竞技点', price: 350, orders: 2, afterSales: 0, rank: 'platinum', unit: '/4000竞技点', code: 'DR4-02' },
            { id: 'drive4000-emerald', title: '翡翠', subtitle: '4000 竞技点', price: 375, orders: 5, afterSales: 0, rank: 'emerald', unit: '/4000竞技点', code: 'DR4-03' },
            { id: 'drive4000-diamond', title: '钻石', subtitle: '4000 竞技点', price: 450, orders: 121, afterSales: 0, rank: 'diamond', unit: '/4000竞技点', code: 'DR4-04' },
            { id: 'drive4000-master', title: '大师', subtitle: '4000 竞技点', price: 550, orders: 127, afterSales: 0, rank: 'master', unit: '/4000竞技点', code: 'DR4-05' },
            { id: 'drive4000-gm', title: '宗师', subtitle: '4000 竞技点', price: 700, orders: 1, afterSales: 0, rank: 'grandmaster', unit: '/4000竞技点', code: 'DR4-06' }
          ]
        }
      ]
    }
  };

  const TAB_ORDER = ['companion', 'placement', 'competitive'];
  const RUPEE = '¥';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const formatNumber = (value) => Number(value).toLocaleString('en-US');
  const sum = (items, key) => items.reduce((total, item) => total + Number(item[key] || 0), 0);

  function getRegularItems(region) {
    return region.brackets ? region.brackets.flatMap((bracket) => bracket.items) : region.items;
  }

  function regionStats(key) {
    const region = REGIONS[key];
    const regular = getRegularItems(region);
    const orders = sum(regular, 'orders');
    const afterSales = sum(regular, 'afterSales');
    const tiers = regular.length;
    return { region, regular, orders, afterSales, tiers };
  }

  const STATS = Object.fromEntries(TAB_ORDER.map((key) => [key, regionStats(key)]));
  const TOTAL_REGULAR = TAB_ORDER.reduce((total, key) => total + STATS[key].orders, 0);
  const TOTAL_ORDERS = TOTAL_REGULAR + HERO_CUSTOM.orders;
  const TOTAL_AFTERSALES = TAB_ORDER.reduce((total, key) => total + STATS[key].afterSales, 0);

  /* Data integrity guards: the UI depends on the totals supplied by the shop owner. */
  if (TOTAL_ORDERS !== PROFILE.totalOrders) console.warn('Order total mismatch:', TOTAL_ORDERS, PROFILE.totalOrders);
  if (TOTAL_AFTERSALES !== PROFILE.afterSales) console.warn('After-sales total mismatch:', TOTAL_AFTERSALES, PROFILE.afterSales);

  const state = {
    activeTab: 'companion',
    onlyAfterSales: false,
    lastFocus: null,
    loginTouched: { id: false, code: false }
  };

  const AUTH_STORAGE_KEY = 'woaishuoshihua.booster.auth.v1';
  const BOOSTER_CREDENTIALS = Object.freeze({
    id: 'Reaperlord',
    password: 'ljc20060626'
  });

  function credentialsValid(id, code) {
    return id === BOOSTER_CREDENTIALS.id && code === BOOSTER_CREDENTIALS.password;
  }

  function hasStoredAuth() {
    try {
      return window.localStorage.getItem(AUTH_STORAGE_KEY) === BOOSTER_CREDENTIALS.id;
    } catch (error) {
      return false;
    }
  }

  function storeAuth() {
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, BOOSTER_CREDENTIALS.id);
    } catch (error) {
      /* Storage can be unavailable in hardened browsers; the current session still works. */
    }
  }

  function clearStoredAuth() {
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (error) {
      /* Nothing else to clear. */
    }
  }

  function setPasswordVisibility(visible) {
    const input = $('#loginCode');
    const toggle = $('#passwordToggle');
    if (!input || !toggle) return;
    input.type = visible ? 'text' : 'password';
    toggle.setAttribute('aria-label', visible ? '隐藏密码' : '显示密码');
    const use = $('use', toggle);
    if (use) use.setAttribute('href', visible ? '#i-eye-off' : '#i-eye');
  }

  function updateLoginUI(options = {}) {
    const idInput = $('#loginId');
    const codeInput = $('#loginCode');
    if (!idInput || !codeInput) return;

    const id = idInput.value;
    const code = codeInput.value;
    const idOk = id === BOOSTER_CREDENTIALS.id;
    const codeOk = code === BOOSTER_CREDENTIALS.password;
    const valid = idOk && codeOk;
    const forceErrors = Boolean(options.forceErrors);
    const idInvalid = (forceErrors || state.loginTouched.id) && id.length > 0 && !idOk;
    const codeInvalid = (forceErrors || state.loginTouched.code) && code.length > 0 && !codeOk;

    const idField = $('#loginIdField');
    const codeField = $('#loginCodeField');
    if (idField) {
      idField.classList.toggle('is-valid', idOk);
      idField.classList.toggle('is-invalid', idInvalid);
    }
    if (codeField) {
      codeField.classList.remove('is-valid');
      codeField.classList.toggle('is-invalid', codeInvalid);
    }

    const idOkIcon = $('#loginIdOk');
    if (idOkIcon) idOkIcon.hidden = !idOk;

    const reveal = $('#loginReveal');
    if (reveal) reveal.hidden = !valid;
    const mobileReveal = $('#loginMobileReveal');
    if (mobileReveal) mobileReveal.hidden = !valid;

    const submit = $('#loginSubmit');
    if (submit) submit.disabled = !valid;

    const error = $('#loginError');
    if (!error) return;
    if (options.clearError || valid) {
      error.textContent = '';
      error.classList.remove('is-error');
      return;
    }

    const shouldShow = forceErrors || idInvalid || codeInvalid;
    if (!shouldShow) {
      error.textContent = '';
      error.classList.remove('is-error');
      return;
    }

    error.textContent = (!id || !code)
      ? '请输入完整的打手 ID 和密码。'
      : '打手 ID 或密码不正确，请重新输入。';
    if (forceErrors) {
      error.classList.remove('is-error');
      void error.offsetWidth;
      error.classList.add('is-error');
    }
  }

  function resetLoginForm() {
    const form = $('#loginForm');
    if (form) form.reset();
    state.loginTouched = { id: false, code: false };
    setPasswordVisibility(false);
    updateLoginUI({ clearError: true });
  }

  function attemptLogin() {
    const id = $('#loginId')?.value || '';
    const code = $('#loginCode')?.value || '';
    if (!credentialsValid(id, code)) {
      state.loginTouched = { id: true, code: true };
      updateLoginUI({ forceErrors: true });
      const focusTarget = id === BOOSTER_CREDENTIALS.id ? $('#loginCode') : $('#loginId');
      focusTarget?.focus();
      return false;
    }
    enterAsBooster();
    return true;
  }

  function icon(name, className = '') {
    return `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  /* ---------------------------------------------------------
     Pricing renderers
     --------------------------------------------------------- */
  function regionOverviewMarkup() {
    return TAB_ORDER.map((key) => {
      const s = STATS[key];
      return `
        <button class="region-card" type="button" data-region-jump="${key}" style="--region-color:${s.region.color}" aria-label="查看${s.region.label}价目，常规档位 ${s.orders} 单，售后 ${s.afterSales} 次">
          <span class="region-main">
            <span class="region-index"><i></i>${s.region.index} / ${s.region.en}</span>
            <h3>${s.region.label}</h3>
            <p>${s.tiers} 个常规档位 + 英杰定制</p>
          </span>
          <span class="region-numbers">
            <span class="region-total"><strong>${s.orders}</strong><span>常规接单</span></span>
            <span class="region-after ${s.afterSales === 0 ? 'is-zero' : ''}"><b>${s.afterSales}</b><span>售后次数</span></span>
          </span>
          <span class="region-arrow">${icon('arrow')}</span>
        </button>`;
    }).join('');
  }

  function ruleMarkup(key) {
    const region = REGIONS[key];
    let body = '';

    if (key === 'companion') {
      body = `
        <div class="rule-text">
          <span><span class="rule-highlight">单h全败＋打手战绩不佳</span>售后</span>
          <span class="rule-sep">/</span>
          <span><span class="rule-highlight">≥1h全败或者打手战绩不佳</span>私信客服售后</span>
        </div>`;
    } else if (key === 'placement') {
      body = `
        <div class="rule-text">
          <span class="rule-chip is-key">10把定级赛</span>
          <span class="rule-chip">大师以下保8胜</span>
          <span class="rule-chip">大师7胜</span>
          <span class="rule-chip">宗师6胜</span>
          <span class="rule-chip">英杰私聊</span>
          <span class="rule-chip is-key">胜场不够一场补一个小段</span>
        </div>`;
    } else {
      body = `
        <div class="rule-text">
          <span class="rule-highlight">竞逐没有规则</span>
          <span class="rule-chip">无售后规则</span>
        </div>`;
    }

    return `
      <span class="rule-icon">${icon(key === 'companion' ? 'shield' : key === 'placement' ? 'star' : 'spark')}</span>
      <span class="rule-label">${region.ruleLabel}</span>
      <span class="rule-divider"></span>
      ${body}`;
  }

  function priceCardMarkup(item, region, options = {}) {
    const isCustom = Boolean(item.isCustom);
    const after = Number(item.afterSales || 0);
    const wide = Boolean(options.wide);
    const color = RANK_COLORS[item.rank] || '#8e99a6';
    const unit = item.unit || region.unit;
    const classes = ['price-card', isCustom ? 'is-custom' : '', after > 0 ? 'has-after' : '', wide ? 'is-wide' : ''].filter(Boolean).join(' ');
    const aria = isCustom
      ? `${item.title}，${item.priceLabel}，三区合计 ${item.orders} 单，售后 ${after} 次`
      : `${item.title}，${item.price} 元${unit}，累计接单 ${item.orders} 单，售后 ${after} 次`;

    const main = isCustom
      ? `<span class="price-value">${item.priceLabel}</span><span class="price-unit">${item.unitLabel}</span>`
      : `<span class="price-currency">${RUPEE}</span><span class="price-value">${item.price}</span><span class="price-unit">${unit}</span>`;

    const bottom = isCustom
      ? `<span class="order-total"><span>三区合计</span><strong>${item.orders}</strong><em>单</em></span><span class="price-id">HERO CUSTOM</span>`
      : `<span class="order-total"><span>累计接单</span><strong>${item.orders}</strong><em>单</em></span><span class="price-id">${item.code}</span>`;

    return `
      <article class="${classes}" style="--rank:${color}" data-service="${item.id}" data-after="${after}" aria-label="${escapeHtml(aria)}">
        <div class="price-top">
          <div class="price-title-wrap">
            <span class="rank-dot" aria-hidden="true"></span>
            <div class="price-title">
              <h4>${item.title}</h4>
              <small>${item.subtitle}</small>
            </div>
          </div>
          <span class="after-badge">售后 ${after} 次</span>
        </div>
        <div class="price-main">${main}</div>
        <div class="price-bottom">${bottom}</div>
      </article>`;
  }

  function emptyStateMarkup(region) {
    return `
      <div class="empty-state">
        <span class="empty-ico">${icon('check')}</span>
        <h3>${region.label}区暂无售后档位</h3>
        <p>关闭「仅看有售后」可查看该分区全部 ${STATS[region.key].tiers} 个常规档位。</p>
      </div>`;
  }

  function renderPricing() {
    const active = state.activeTab;
    const region = REGIONS[active];
    const index = TAB_ORDER.indexOf(active);

    $$('.pricing-tab').forEach((tab) => {
      const isActive = tab.dataset.tab === active;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });
    const glider = $('#tabGlider');
    if (glider) glider.style.transform = `translateX(${index * 100}%)`;

    const panel = $('#pricingContent');
    const banner = $('#ruleBanner');
    if (panel) {
      panel.setAttribute('aria-labelledby', `tab-${active}`);
      panel.setAttribute('aria-live', 'polite');
    }
    if (banner) banner.innerHTML = ruleMarkup(active);

    $$('.region-card').forEach((card) => {
      card.classList.toggle('is-current', card.dataset.regionJump === active);
    });

    if (!panel) return;

    if (state.onlyAfterSales) {
      let matches = [];
      if (region.brackets) {
        matches = region.brackets.flatMap((bracket) => bracket.items).filter((item) => item.afterSales > 0);
      } else {
        matches = region.items.filter((item) => item.afterSales > 0);
      }
      panel.innerHTML = matches.length
        ? `<div class="price-grid">${matches.map((item) => priceCardMarkup(item, region)).join('')}</div>`
        : emptyStateMarkup(region);
      return;
    }

    if (active === 'competitive') {
      const blocks = region.brackets.map((bracket) => `
        <section class="bracket-block" style="--bracket-color:${bracket.color}" aria-label="${bracket.title}">
          <div class="bracket-head">
            <span class="bracket-pill"><i></i>${bracket.label}</span>
            <span class="bracket-title">${bracket.title} · 共 ${bracket.items.length} 个段位</span>
            <span class="bracket-line"></span>
            <span class="bracket-sum">常规接单 <b>${sum(bracket.items, 'orders')}</b> 单</span>
          </div>
          <div class="price-grid">${bracket.items.map((item) => priceCardMarkup(item, region)).join('')}</div>
        </section>`).join('');

      panel.innerHTML = `
        ${blocks}
        <div class="price-grid bracket-custom">${priceCardMarkup(HERO_CUSTOM, region, { wide: true })}</div>`;
      return;
    }

    const cards = [...region.items, HERO_CUSTOM];
    panel.innerHTML = `<div class="price-grid">${cards.map((item) => priceCardMarkup(item, region)).join('')}</div>`;
  }

  /* ---------------------------------------------------------
     Order analytics renderers
     --------------------------------------------------------- */
  function orderBreakdown() {
    return [
      { key: 'companion', name: '陪玩', sub: '常规档位', orders: STATS.companion.orders, color: '#f99e1a' },
      { key: 'placement', name: '定级赛', sub: '常规档位', orders: STATS.placement.orders, color: '#5dc9ee' },
      { key: 'competitive', name: '竞逐', sub: '3000 + 4000 竞技点', orders: STATS.competitive.orders, color: '#9e8cff' },
      { key: 'hero', name: '英杰定制', sub: '三区合计', orders: HERO_CUSTOM.orders, color: '#eee7d8' }
    ];
  }

  function renderOrders() {
    const data = orderBreakdown();
    const total = data.reduce((acc, item) => acc + item.orders, 0);
    let cursor = 0;
    const stops = [];
    data.forEach((item) => {
      const start = cursor;
      const end = cursor + (item.orders / total) * 100;
      stops.push(`${item.color} ${start.toFixed(3)}% ${end.toFixed(3)}%`);
      cursor = end;
    });

    const donut = $('#orderDonut');
    if (donut) {
      donut.style.background = `conic-gradient(${stops.join(', ')})`;
      donut.setAttribute('aria-label', `订单结构环形图：${data.map((item) => `${item.name}${item.sub} ${item.orders} 单`).join('，')}`);
    }

    const legend = $('#orderLegend');
    if (legend) {
      legend.innerHTML = data.map((item) => {
        const percent = (item.orders / total) * 100;
        return `
          <div class="legend-item" style="--legend-color:${item.color}">
            <div class="legend-row">
              <span class="legend-dot"></span>
              <span class="legend-name">${item.name}<small>${item.sub}</small></span>
              <span class="legend-value">${formatNumber(item.orders)}<em>单</em></span>
              <span class="legend-percent">${percent >= 0.1 ? percent.toFixed(1) : percent.toFixed(2)}%</span>
            </div>
            <div class="legend-bar"><i style="width:${Math.max(percent, 0.6)}%"></i></div>
          </div>`;
      }).join('');
    }

    const rankedItems = [];
    rankedItems.push(...STATS.companion.regular.map((item) => ({
      name: item.title,
      category: '陪玩',
      orders: item.orders,
      afterSales: item.afterSales
    })));
    rankedItems.push(...STATS.placement.regular.map((item) => ({
      name: item.title,
      category: '定级赛',
      orders: item.orders,
      afterSales: item.afterSales
    })));
    REGIONS.competitive.brackets.forEach((bracket) => {
      bracket.items.forEach((item) => {
        rankedItems.push({
          name: item.title,
          category: `竞逐 ${bracket.label}`,
          orders: item.orders,
          afterSales: item.afterSales
        });
      });
    });
    rankedItems.sort((a, b) => b.orders - a.orders);
    const top = rankedItems.slice(0, 5);
    const maxOrders = top[0]?.orders || 1;

    const topList = $('#topList');
    if (topList) {
      topList.innerHTML = top.map((item, idx) => `
        <li class="top-item">
          <span class="top-rank">${String(idx + 1).padStart(2, '0')}</span>
          <div class="top-main">
            <div class="top-name">
              <strong>${item.name}</strong>
              <span>${item.category}</span>
              ${item.afterSales > 0 ? `<span class="top-alert">售后 ${item.afterSales}</span>` : ''}
            </div>
            <div class="top-bar"><i style="width:${(item.orders / maxOrders) * 100}%"></i></div>
          </div>
          <div class="top-numbers"><strong>${item.orders}</strong><small>累计单</small></div>
        </li>`).join('');
    }

    const highlightIcons = { companion: 'crosshair', placement: 'star', competitive: 'spark' };
    const highlights = $('#orderHighlights');
    if (highlights) {
      highlights.innerHTML = TAB_ORDER.map((key) => {
        const s = STATS[key];
        const topItem = [...s.regular].sort((a, b) => b.orders - a.orders)[0];
        const topLabel = key === 'competitive'
          ? `${REGIONS.competitive.brackets.find((b) => b.items.includes(topItem))?.label || ''} · ${topItem.title}`
          : topItem.title;
        return `
          <article class="highlight-card" style="--hl-color:${s.region.color}">
            <span class="highlight-icon">${icon(highlightIcons[key])}</span>
            <div class="highlight-copy">
              <small>${s.region.label}常规档位 · ${s.tiers} 档</small>
              <strong>${s.orders}<em>累计单</em></strong>
            </div>
            <div class="highlight-top"><span>最高档位</span><b>${topLabel} · ${topItem.orders} 单</b></div>
          </article>`;
      }).join('');
    }
  }

  /* ---------------------------------------------------------
     After-sales renderer
     --------------------------------------------------------- */
  function renderAfterSales() {
    const records = [];
    TAB_ORDER.forEach((key) => {
      const region = REGIONS[key];
      getRegularItems(region)
        .filter((item) => item.afterSales > 0)
        .forEach((item) => records.push({ region, item }));
    });

    const target = $('#afterRecords');
    if (!target) return;
    target.innerHTML = records.map(({ region, item }, idx) => {
      const unit = item.unit || region.unit;
      return `
        <article class="after-record" data-index="${String(idx + 1).padStart(2, '0')}" aria-label="${region.label}区 ${item.title}，售后 ${item.afterSales} 次">
          <div class="after-record-head">
            <span class="after-tag"><i></i>售后记录</span>
            <span class="after-code">AFTER-SALES // ${String(idx + 1).padStart(2, '0')}</span>
          </div>
          <div class="after-record-main">
            <div class="after-record-title">
              <small>${region.label}区 · ${region.en} · 累计 ${item.orders} 单</small>
              <h3>${item.title.replace(/\s+/, ' <span>')}${item.title.includes(' ') ? '</span>' : ''}</h3>
            </div>
            <div class="after-price">
              <strong>${RUPEE}${item.price}</strong>
              <span>${unit} · ${region.unitLong}</span>
            </div>
          </div>
          <div class="after-record-stats">
            <span class="after-pill">所在档位累计 <b>${item.orders} 单</b></span>
            <span class="after-pill is-alert">该档售后 <b>${item.afterSales} 次</b></span>
            <span class="after-pill">分区 <b>${region.label}</b></span>
            <span class="after-pill">售后记录 <b>${idx + 1} / ${records.length}</b></span>
          </div>
        </article>`;
    }).join('');
  }

  /* ---------------------------------------------------------
     UI helpers + interactions
     --------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    const text = $('#toastText');
    if (!toast || !text) return;
    text.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* Use the legacy fallback below on file:// or restricted browsers. */
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      area.style.pointerEvents = 'none';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  function updateWithdrawUI() {
    const input = $('#withdrawAmount');
    if (!input) return;
    const wrap = $('#withdrawAmountWrap');
    const hint = $('#withdrawHint');
    const hintText = hint?.querySelector('span');
    const submit = $('#withdrawSubmit');
    const raw = input.value.trim();
    const amount = raw === '' ? NaN : Number(raw);
    const balance = Number(PROFILE.wallet || 0);
    const defaultHint = `当前钱包余额为 ¥${formatNumber(balance)}，暂无可提现金额。`;
    const numberInvalid = raw !== '' && (!Number.isFinite(amount) || amount <= 0);
    const exceedsBalance = Number.isFinite(amount) && amount > balance;
    const canWithdraw = Number.isFinite(amount) && amount > 0 && amount <= balance;

    if (submit) submit.disabled = !canWithdraw;

    if (raw === '' || (raw !== '' && amount === 0 && balance === 0)) {
      wrap?.classList.remove('is-invalid');
      if (hint) hint.className = 'withdraw-hint';
      if (hintText) hintText.textContent = defaultHint;
      return;
    }

    if (numberInvalid) {
      wrap?.classList.add('is-invalid');
      if (hint) hint.className = 'withdraw-hint is-error';
      if (hintText) hintText.textContent = '请输入正确的提现金额。';
      return;
    }

    if (exceedsBalance) {
      wrap?.classList.add('is-invalid');
      if (hint) hint.className = 'withdraw-hint is-error';
      if (hintText) hintText.textContent = `输入金额超过钱包余额 ¥${formatNumber(balance)}，暂不可提现。`;
      return;
    }

    wrap?.classList.remove('is-invalid');
    if (hint) hint.className = 'withdraw-hint is-ok';
    if (hintText) hintText.textContent = `将从中国工商银行 6215****6994 提现 ¥${Number(amount).toFixed(2)}。`;
  }

  function handleWithdrawSubmit(event) {
    event?.preventDefault();
    const raw = $('#withdrawAmount')?.value.trim() || '';
    const amount = raw === '' ? NaN : Number(raw);
    const balance = Number(PROFILE.wallet || 0);
    if (!Number.isFinite(amount) || amount <= 0 || amount > balance) {
      updateWithdrawUI();
      if (Number.isFinite(amount) && amount > balance) {
        showToast(`余额不足，当前可提现 ¥${formatNumber(balance)}`);
      }
      return;
    }
    showToast(`提现申请已提交：¥${amount.toFixed(2)} 将转入工商银行 6215****6994`);
  }

  const SECTION_TITLES = {
    profile: '个人主页',
    pricing: '价目中心',
    orders: '订单统计',
    aftersales: '售后记录',
    withdraw: '提现'
  };

  function setActiveNav(target) {
    $$('.nav-item').forEach((item) => item.classList.toggle('is-active', item.dataset.target === target));
    const title = $('#pageTitle');
    if (title && SECTION_TITLES[target]) title.textContent = SECTION_TITLES[target];
  }

  let navScrollLockUntil = 0;

  function scrollToSection(target) {
    const section = document.getElementById(target);
    if (!section) return;
    navScrollLockUntil = Date.now() + 1400;
    section.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    setActiveNav(target);
    closeSidebar();
    window.setTimeout(() => {
      if (Date.now() >= navScrollLockUntil - 30) updateActiveSection();
    }, 1450);
  }

  function openSidebar() {
    const sidebar = $('#sidebar');
    const backdrop = $('#sidebarBackdrop');
    if (!sidebar || !backdrop) return;
    sidebar.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.classList.add('nav-open');
  }

  function closeSidebar() {
    const sidebar = $('#sidebar');
    const backdrop = $('#sidebarBackdrop');
    if (!sidebar || !backdrop) return;
    sidebar.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  }

  function openModal() {
    const modal = $('#accountModal');
    if (!modal) return;
    state.lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    window.setTimeout(() => $('#reloginBtn')?.focus(), 30);
  }

  function closeModal() {
    const modal = $('#accountModal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') state.lastFocus.focus();
  }

  function showLoginScreen(options = {}) {
    document.documentElement.classList.remove('auth-restored');
    const app = $('#app');
    const login = $('#loginScreen');
    if (app) app.hidden = true;
    if (login) login.hidden = false;
    document.body.classList.remove('modal-open', 'nav-open');
    closeSidebar();
    resetLoginForm();
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (options.focus !== false) window.setTimeout(() => $('#loginId')?.focus(), 40);
  }

  function logoutToLogin() {
    closeModal();
    clearStoredAuth();
    showLoginScreen({ focus: true });
  }

  function enterAsBooster(message = '欢迎回来，Reaperlord · 已以打手身份登录') {
    document.documentElement.classList.add('auth-restored');
    const app = $('#app');
    const login = $('#loginScreen');
    storeAuth();
    if (app) app.hidden = false;
    if (login) login.hidden = true;
    document.body.classList.remove('modal-open', 'nav-open');
    resetLoginForm();
    closeSidebar();
    setActiveNav('profile');
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.requestAnimationFrame(updateActiveSection);
    showToast(message);
  }

  function restoreAuthState() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('login') === '1') {
      clearStoredAuth();
      showLoginScreen({ focus: false });
      return;
    }
    if (hasStoredAuth()) {
      document.documentElement.classList.add('auth-restored');
      const app = $('#app');
      const login = $('#loginScreen');
      if (app) app.hidden = false;
      if (login) login.hidden = true;
      resetLoginForm();
      setActiveNav('profile');
      window.requestAnimationFrame(updateActiveSection);
      return;
    }
    showLoginScreen({ focus: false });
  }

  function switchTab(key, options = {}) {
    if (!REGIONS[key]) return;
    state.activeTab = key;
    renderPricing();
    if (options.focus) {
      const tab = document.querySelector(`.pricing-tab[data-tab="${key}"]`);
      tab?.focus();
    }
  }

  let scrollTicking = false;
  function updateActiveSection() {
    if (Date.now() < navScrollLockUntil) {
      scrollTicking = false;
      return;
    }
    const sections = $$('[data-section]');
    const marker = window.scrollY + 140;
    let current = 'profile';
    sections.forEach((section) => {
      if (section.offsetTop <= marker) current = section.dataset.section;
    });
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6) {
      current = 'withdraw';
    }
    setActiveNav(current);
    scrollTicking = false;
  }

  function bindEvents() {
    $$('.nav-item').forEach((item) => {
      item.addEventListener('click', () => scrollToSection(item.dataset.target));
    });

    $$('[data-scroll]').forEach((item) => {
      item.addEventListener('click', () => scrollToSection(item.dataset.scroll));
    });

    $('#menuBtn')?.addEventListener('click', openSidebar);
    $('#sidebarClose')?.addEventListener('click', closeSidebar);
    $('#sidebarBackdrop')?.addEventListener('click', closeSidebar);

    $$('.pricing-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchTab(tab.dataset.tab));
      tab.addEventListener('keydown', (event) => {
        const currentIndex = TAB_ORDER.indexOf(state.activeTab);
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % TAB_ORDER.length;
        if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = TAB_ORDER.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        switchTab(TAB_ORDER[nextIndex], { focus: true });
      });
    });

    $('#onlyAfterSales')?.addEventListener('change', (event) => {
      state.onlyAfterSales = event.target.checked;
      renderPricing();
    });

    $('#pricingContent')?.addEventListener('click', (event) => {
      const jump = event.target.closest('[data-region-jump]');
      if (jump) switchTab(jump.dataset.regionJump);
    });

    $('#regionOverview')?.addEventListener('click', (event) => {
      const jump = event.target.closest('[data-region-jump]');
      if (!jump) return;
      switchTab(jump.dataset.regionJump);
      $('#pricing .pricing-shell')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    });

    document.addEventListener('click', async (event) => {
      const copyTarget = event.target.closest('[data-copy]');
      if (!copyTarget) return;
      const value = copyTarget.dataset.copy;
      const ok = await copyText(value);
      showToast(ok ? `已复制：${value}` : '复制失败，请手动选择文本');
    });

    $('#accountChip')?.addEventListener('click', openModal);
    $('#sidebarAccountBtn')?.addEventListener('click', openModal);
    $('#reloginBtn')?.addEventListener('click', () => {
      closeModal();
      showToast('已确认打手身份：Reaperlord');
    });
    $('#logoutBtn')?.addEventListener('click', logoutToLogin);
    $$('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));

    const idInput = $('#loginId');
    const codeInput = $('#loginCode');
    idInput?.addEventListener('input', () => updateLoginUI());
    idInput?.addEventListener('blur', () => {
      state.loginTouched.id = true;
      updateLoginUI();
    });
    codeInput?.addEventListener('input', () => updateLoginUI());
    codeInput?.addEventListener('blur', () => {
      state.loginTouched.code = true;
      updateLoginUI();
    });
    [idInput, codeInput].forEach((input) => {
      input?.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter') return;
        event.preventDefault();
        attemptLogin();
      });
    });
    $('#passwordToggle')?.addEventListener('click', () => {
      const visible = codeInput?.type === 'text';
      setPasswordVisibility(!visible);
      codeInput?.focus();
    });
    $('#loginForm')?.addEventListener('submit', (event) => {
      event.preventDefault();
      attemptLogin();
    });
    $('#loginBrand')?.addEventListener('click', (event) => event.preventDefault());

    const withdrawInput = $('#withdrawAmount');
    withdrawInput?.addEventListener('input', () => {
      let value = withdrawInput.value.replace(/[^\d.]/g, '');
      const firstDot = value.indexOf('.');
      if (firstDot !== -1) {
        value = value.slice(0, firstDot + 1) + value.slice(firstDot + 1).replace(/\./g, '');
      }
      const parts = value.split('.');
      if (parts[1] !== undefined) value = `${parts[0]}.${parts[1].slice(0, 2)}`;
      withdrawInput.value = value;
      updateWithdrawUI();
    });
    $('#withdrawAll')?.addEventListener('click', () => {
      if (!withdrawInput) return;
      withdrawInput.value = Number(PROFILE.wallet || 0).toFixed(2);
      updateWithdrawUI();
      withdrawInput.focus();
    });
    $('#withdrawForm')?.addEventListener('submit', handleWithdrawSubmit);

    window.addEventListener('scroll', () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(updateActiveSection);
    }, { passive: true });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) closeSidebar();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      const modal = $('#accountModal');
      if (modal && !modal.hidden) {
        closeModal();
        return;
      }
      closeSidebar();
    });
  }

  function init() {
    const navPriceCount = $('#navPriceCount');
    const totalServices = TAB_ORDER.reduce((total, key) => total + STATS[key].tiers, 0) + 1;
    if (navPriceCount) navPriceCount.textContent = String(totalServices);

    const overview = $('#regionOverview');
    if (overview) overview.innerHTML = regionOverviewMarkup();

    renderPricing();
    renderOrders();
    renderAfterSales();
    updateWithdrawUI();
    bindEvents();
    restoreAuthState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
