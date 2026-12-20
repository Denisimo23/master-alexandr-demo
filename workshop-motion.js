"use strict";
(() => {
  const stage = document.querySelector(".hero-stage");
  if (!stage) return;
  const hero = stage.closest(".hero");
  const photo = hero.querySelector(".hero-photo");
  const scene = stage.querySelector("#bench-motion-composite");
  const tape = stage.querySelector("#bench-tape-slide");
  const driver = stage.querySelector("#bench-driver");
  const screw = stage.querySelector("#bench-screw");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const smooth = (p, a, b) => {
    const t = Math.min(1, Math.max(0, (p-a)/(b-a)));
    return t*t*(3-2*t);
  };
  let frame = 0, last = -1;
  function paint() {
    frame = 0;
    if (reduced.matches || !photo.naturalWidth) return;
    const distance = Math.min(250,hero.clientHeight*.49);
    const p = Math.min(1,Math.max(0,(window.scrollY - 5)/Math.max(1,distance)));
    stage.classList.toggle("is-ready",p > 0);
    if (!p || p === last) return;
    last = p;
    const retract = smooth(p,.00,.79);
    const slide = smooth(p,.09,.63);
    const seat = smooth(p,.39,.86);
    const turn = smooth(p,.78,.9)-smooth(p,.9,1);
    scene.setAttribute("opacity",smooth(p,0,.065).toFixed(3));
    tape.setAttribute("transform",`translate(${(205*retract).toFixed(2)} ${(-80*retract).toFixed(2)})`);
    screw.setAttribute("transform",`translate(${(-168*slide).toFixed(2)} ${(95*slide).toFixed(2)}) rotate(${(-14*slide + 8*turn).toFixed(2)} 788 508)`);
    driver.setAttribute("transform",`translate(${(-8*seat).toFixed(2)} ${(-87*seat).toFixed(2)}) rotate(${(3.2*turn).toFixed(2)} 632 695)`);
  }
  function tick() {
    if (!frame && !reduced.matches) frame = requestAnimationFrame(paint);
  }
  reduced.addEventListener("change",tick);
  photo.addEventListener("load",tick,{once:true});
  window.addEventListener("scroll",tick,{passive:true});
  window.addEventListener("resize",tick,{passive:true});
  tick();
})();
