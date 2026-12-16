(() => {
  const cards = Array.from(document.querySelectorAll('.hub-card'));
  const grid = document.getElementById('hubGrid');
  const search = document.getElementById('hubSearch');
  const clear = document.getElementById('hubClear');
  const filters = document.querySelectorAll('.hub-filters button');
  const layout = document.createElement('button');
  layout.type = 'button';
  layout.className = 'layout-switch';
  layout.textContent = '列表视图';
  layout.setAttribute('aria-controls','hubGrid');
  document.querySelector('.hub-toolbar').append(layout);
  let group = 'all';
  function apply() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    cards.forEach(card => {
      card.hidden = (group !== 'all' && card.dataset.group !== group) ||
        !card.textContent.toLowerCase().includes(query);
      if (!card.hidden) count++;
    });
    document.querySelector('.dc-banner').hidden = group !== 'medical' || count === 0;
    document.getElementById('hubCount').textContent = count + ' / ' + cards.length + ' 个类目';
    document.getElementById('hubEmpty').hidden = count > 0;
    clear.hidden = !search.value;
    filters.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.group === group)));
  }
  layout.onclick = () => {
    layout.textContent = grid.classList.toggle('is-list') ? '网格视图' : '列表视图';
  };
  search.addEventListener('input',apply);
  filters.forEach(button => button.addEventListener('click',() => { group = button.dataset.group; apply(); }));
  clear.onclick = () => { search.value = ''; apply(); search.focus(); };
  document.getElementById('hubReset').onclick = () => { search.value = ''; group = 'all'; apply(); };
  apply();
})();
