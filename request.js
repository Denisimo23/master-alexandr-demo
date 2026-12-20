'use strict';
const byId=id=>document.getElementById(id);
const service=byId('service'),area=byId('area'),task=byId('task'),when=byId('when');
const photo=byId('photo');
const output=byId('output'),copy=byId('copy'),status=byId('status');
const selected=new URLSearchParams(location.search).get('service');
if(selected&&[...service.options].some(option=>option.value===selected))service.value=selected;
function render(){
  const shownService=service.value?service.selectedOptions[0].textContent:'';
  const lines=[
    shownService&&'Услуга: '+shownService,
    area.value&&'Район: '+area.value,
    task.value.trim()&&'Задача: '+task.value.trim(),
    when.value.trim()&&'Когда удобно: '+when.value.trim(),
    photo.checked&&'При необходимости приложу фото в этом чате.'
  ].filter(Boolean);
  output.value=lines.length?'Здравствуйте. Хотелось бы уточнить возможность выезда.\n\n'+lines.join('\n'):'Выберите услугу, район или опишите задачу. Здесь появится текст.';
  copy.disabled=!(service.value||task.value.trim());
  status.textContent='';
}
for(const field of [service,area,task,when,photo])field.addEventListener('input',render);
copy.addEventListener('click',async()=>{
  try{
    await navigator.clipboard.writeText(output.value);
    status.textContent='Текст скопирован.';
  }catch{
    output.focus();
    output.select();
    status.textContent='Текст выделен. Скопируйте его через меню или Ctrl+C.';
  }
});
render();
