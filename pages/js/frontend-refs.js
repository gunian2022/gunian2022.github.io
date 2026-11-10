/* ==========================================================================
   行业参考站点收藏 — 交互
   独立作用域（ref- 前缀），不触碰 .hub-card / .dc-* / 密码门
   纯原生 JS，零外部依赖，file:// 直开可用
   ========================================================================== */
(function () {
  'use strict';

  var section = document.getElementById('refSection');
  if (!section) return;

  var cards = [].slice.call(section.querySelectorAll('.ref-card'));
  var search = document.getElementById('refSearch');
  var clear = document.getElementById('refClear');
  var filters = [].slice.call(section.querySelectorAll('.ref-filters button'));
  var countEl = document.getElementById('refCount');
  var noteEl = document.getElementById('refCountNote');
  var empty = document.getElementById('refEmpty');
  var reset = document.getElementById('refReset');
  var toast = document.getElementById('refToast');

  var industries = {};
  cards.forEach(function (card) { industries[card.getAttribute('data-industry')] = 1; });
  var industryCount = Object.keys(industries).length;
  var total = cards.length;
  var group = 'all';
  var toastTimer = null;

  function notify(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('is-on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 1800);
  }

  function apply() {
    var query = (search && search.value ? search.value : '').trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var inGroup = (group === 'all' || card.getAttribute('data-industry') === group);
      var inQuery = !query || card.textContent.toLowerCase().indexOf(query) !== -1;
      var show = inGroup && inQuery;
      card.hidden = !show;
      if (show) visible++;
    });
    if (countEl) countEl.textContent = String(visible);
    if (noteEl) noteEl.textContent = '个站点 / 共 ' + total + ' 个 · ' + industryCount + ' 个行业';
    if (empty) empty.hidden = visible > 0;
    if (clear) clear.hidden = !query;
    filters.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-industry') === group));
    });
  }

  if (search) search.addEventListener('input', apply);
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      group = button.getAttribute('data-industry') || 'all';
      apply();
    });
  });
  if (clear) clear.addEventListener('click', function () {
    if (search) { search.value = ''; search.focus(); }
    apply();
  });
  if (reset) reset.addEventListener('click', function () {
    if (search) search.value = '';
    group = 'all';
    apply();
    if (search) search.focus();
  });

  /* 复制链接：优先 Clipboard API，file:// 下失败则降级到 execCommand */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyUrl(url) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        notify('链接已复制');
      }).catch(function () {
        notify(legacyCopy(url) ? '链接已复制' : '复制失败，请手动选中链接');
      });
    } else {
      notify(legacyCopy(url) ? '链接已复制' : '复制失败，请手动选中链接');
    }
  }

  section.addEventListener('click', function (event) {
    var btn = event.target.closest ? event.target.closest('[data-copy]') : null;
    if (!btn) return;
    copyUrl(btn.getAttribute('data-copy'));
  });

  apply();
})();
