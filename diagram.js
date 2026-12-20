'use strict';
(() => {
  const fig = document.getElementById('plan');
  if (!fig) return;
  const items = [
    ['plumbing','Смеситель, раковина или фильтр: укажите, что нужно заменить.'],
    ['electrical','Розетка, выключатель или светильник: укажите, сколько точек нужно проверить.'],
    ['appliances','Стиральная машина: напишите модель и опишите место подключения.'],
    ['furniture','Мебель: назовите предмет и деталь, которая требует ремонта.']
  ];
  const btns = [...fig.querySelectorAll('[data-point]')];
  btns.forEach((b,i) => b.addEventListener('click', () => {
    fig.dataset.active = String(i+1);
    btns.forEach((button,j) => button.setAttribute('aria-pressed',String(j===i)));
    document.getElementById('diagram-caption').textContent = items[i][1];
    document.getElementById('plan-link').href = 'request.html?service=' + items[i][0];
  }));
})();
