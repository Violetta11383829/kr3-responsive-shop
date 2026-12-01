// Меню, модальное окно, демо-отправка форм, фильтры (без внешних библиотек)
document.documentElement.classList.add('js');

// Мобильная навигация
const burger = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (burger && nav) {
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      burger.focus();
    }
  });
}

// Модальное окно (<dialog>: Esc закрывает, фокус остаётся внутри окна)
const dialog = document.getElementById('order-dialog');
let lastTrigger = null;
if (dialog) {
  document.querySelectorAll('[data-order]').forEach((button) => {
    button.addEventListener('click', () => {
      lastTrigger = button;
      const name = dialog.querySelector('#dialog-product');
      if (name) name.textContent = button.dataset.order;
      dialog.showModal();
    });
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (lastTrigger) lastTrigger.focus(); });
}

// Демонстрационная отправка форм
document.querySelectorAll('form[data-demo]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (status) {
      status.textContent = 'Спасибо! Заявка отправлена (демо-режим).';
      status.hidden = false;
    }
    form.reset();
    if (dialog && dialog.contains(form)) setTimeout(() => dialog.close(), 1200);
  });
});

// Фильтры каталога: на десктопе раскрыты всегда, на мобильном свёрнуты
const filters = document.querySelector('details.filters');
if (filters) {
  const query = window.matchMedia('(min-width: 1024px)');
  const sync = () => { filters.open = query.matches; };
  sync();
  query.addEventListener('change', sync);
}
