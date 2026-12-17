
document.addEventListener('DOMContentLoaded',()=>{
 const form=document.getElementById('feedback-form');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const name=(d.get('visitor')||'').trim();const result=document.getElementById('form-result');result.hidden=false;result.textContent=`Спасибо${name?' , '+name:''}! Твой отзыв учтён в демонстрации сайта. Чтобы ответы сохранялись для владельца сайта, нужно подключить сервис обработки форм.`;form.reset();});}
 const qr=document.getElementById('qr-image');
 if(qr){const target=encodeURIComponent(window.location.href.replace(/feedback\.html?$/,'index.html'));qr.src='https://api.qrserver.com/v1/create-qr-code/?size=220x220&data='+target;qr.onerror=()=>{qr.alt='QR-код появится после подключения к интернету';};}
});
