/* The account verifies ownership using its own mailbox. The role buttons never grant access. */
(() => {
  'use strict';
  const form = viewer => `<form data-device-email><label for="device-email">${viewer?'Ваша почта':'Почта существующего аккаунта Кристины'}</label>
    <input class="field" id="device-email" name="email" type="email" autocomplete="email" required>
    <button class="btn btn-outline" type="submit">Получить ссылку для этого устройства</button></form>
    <details><summary>Если письмо открывается в другом браузере</summary>
    <p>Скопируйте адрес кнопки подтверждения из письма и вставьте сюда на своём устройстве. Если в письме указан числовой код, можно ввести код и почту выше.</p>
    <form data-device-verify><label for="device-proof">Ссылка из письма или код</label>
    <input class="field" id="device-proof" type="text" autocomplete="one-time-code" spellcheck="false" required>
    <button class="btn btn-outline" type="submit">Подтвердить устройство</button></form></details>
    <p id="device-status" role="status" aria-live="polite"></p>`;
  function bind(client,viewer) {
    let pending=false;
    document.addEventListener('submit',async event=>{
      const send=event.target.matches('[data-device-email]');
      if(!send&&!event.target.matches('[data-device-verify]'))return;
      event.preventDefault();
      if(pending)return;
      const button=event.target.querySelector('button');
      const say=message=>{const node=document.getElementById('device-status');if(node)node.textContent=message};
      const email=document.getElementById('device-email').value.trim();
      pending=true;button.disabled=true;
      try {
        if(!client)throw Error('Нет связи. Обновите страницу и попробуйте снова.');
        if(send){
          const redirect=new URL(viewer?'viewer.html':'./',location.href);
          const result=await client.auth.signInWithOtp({email,options:{shouldCreateUser:viewer,emailRedirectTo:redirect.href}});
          if(result.error)throw result.error;
          say('Откройте письмо на этом устройстве. Проверьте также папку «Спам».');
        }else{
          const proof=document.getElementById('device-proof').value.trim();
          let args;
          if(/^\d{6,10}$/.test(proof)){
            if(!email)throw Error('Для подтверждения кодом укажите почту выше.');
            args={email,token:proof,type:'email'};
          }else{
            let link;try{link=new URL(proof)}catch{throw Error('Вставьте адрес кнопки из письма или числовой код.')}
            if(link.origin!==new URL(window.OGE_CONFIG.cloud.url).origin||link.pathname!=='/auth/v1/verify'||!['magiclink','signup','email'].includes(link.searchParams.get('type'))||!link.searchParams.get('token'))throw Error('Нужна ссылка подтверждения из письма этого сайта.');
            args={token_hash:link.searchParams.get('token'),type:link.searchParams.get('type')};
          }
          const result=await client.auth.verifyOtp(args);
          if(result.error)throw result.error;
          event.target.reset();
          say('Устройство подтверждено.');
        }
      }catch(e){say('Не удалось подтвердить устройство. '+e.message)}
      finally{pending=false;button.disabled=false}
    });
  }
  window.OGE_DEVICE_LINK={form,bind};
})();
