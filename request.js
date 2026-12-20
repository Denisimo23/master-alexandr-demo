'use strict';
(() => {
 const byId = id => document.getElementById(id);
 const service=byId('service'), area=byId('area'), task=byId('task'), when=byId('when'), photo=byId('photo');
 const output=byId('output'), copy=byId('copy'), status=byId('status'), hint=byId('task-hint');
 const empty='Выберите услугу или опишите задачу, чтобы скопировать текст.';
 const tips={plumbing:'Укажите, куплена ли новая деталь и что нужно заменить.',electrical:'Укажите, сколько розеток или светильников требуют внимания.',appliances:'Если знаете модель техники, добавьте её в описание.',furniture:'Напишите, что за мебель и какая деталь требует внимания.'};
 const picked=new URLSearchParams(location.search).get('service');
 if(picked && [...service.options].some(o=>o.value===picked)) service.value=picked;
 function paint() {
   const what=task.value.trim(), time=when.value.trim();
   const hasTask=Boolean(service.value||what);
   const fields=[service.value && 'Направление: '+service.selectedOptions[0].textContent+'.',area.value&&'Район: '+area.value+'.',what,time&&'Когда удобно: '+time,photo.checked&&'Могу приложить фото в чате.'].filter(Boolean);
   output.value=hasTask?'Здравствуйте, Александр.\n\n'+fields.join('\n')+'\n\nПодскажите, сколько это будет стоить и когда возможен выезд?':'';
   copy.disabled=!hasTask;
   const state=hasTask?'Текст можно скопировать.':empty;
   if(status.textContent!==state) status.textContent=state;
   const tip=tips[service.value]||'Укажите, что сломалось или что нужно установить.';
   if(hint.textContent!==tip) hint.textContent=tip;
 }
 [service,area,task,when,photo].forEach(el=>el.addEventListener('input',paint));
 copy.addEventListener('click', async () => {
   if(copy.disabled) return;
   try {
     await navigator.clipboard.writeText(output.value);
     status.textContent='Скопировано. Теперь можно вставить сообщение в чат.';
   } catch {
     output.focus();output.select();
     status.textContent='Текст выделен. Выберите «Скопировать» в меню или нажмите Ctrl+C.';
   }
 });
 paint();
})();
