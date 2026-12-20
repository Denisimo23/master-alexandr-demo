"use strict";
(() => {
  const photo = document.querySelector(".hero-photo");
  if (photo) {
    const ready = () => { if (photo.naturalWidth) photo.classList.add("is-loaded"); };
    photo.addEventListener("load", ready, {once:true});
    if (photo.complete) ready();
  }

  const fig = document.getElementById("plan");
  if (!fig) return;
  const items = {
    1: ["plumbing", "Смеситель, раковина или фильтр: укажите, что нужно заменить."],
    2: ["electrical", "Светильник, розетка или выключатель: напишите, что нужно установить или проверить и в каком количестве."],
    3: ["appliances", "Стиральная машина: напишите модель и опишите место подключения."],
    4: ["furniture", "Шкаф или другая мебель: назовите предмет и укажите, нужна сборка или ремонт."]
  };
  const buttons = fig.querySelectorAll("button[data-point]");
  const caption = document.getElementById("diagram-caption");
  const link = document.getElementById("plan-link");
  fig.addEventListener("click", event => {
    const button = event.target.closest("button[data-point]");
    if (!button || !fig.contains(button)) return;
    const id = button.dataset.point;
    if (!items[id] || fig.dataset.active === id) return;
    fig.dataset.active = id;
    for (const other of buttons) other.setAttribute("aria-pressed", String(other.dataset.point === id));
    caption.textContent = items[id][1];
    link.href = "request.html?service=" + items[id][0];
  });
})();
