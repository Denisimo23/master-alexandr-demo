const figure=document.querySelector('[data-active]');
const buttons=[...figure.querySelectorAll('button[data-point]')];
const caption=figure.querySelector('#diagram-caption');
for(const button of buttons)button.addEventListener('click',()=>{
  figure.dataset.active=button.dataset.point;
  for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
  caption.textContent=button.dataset.caption;
});
