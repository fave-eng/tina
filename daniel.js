(() => {
  'use strict';
  const synth = window.speechSynthesis;
  const unavailable = 'Браузер не предоставил британский голос Daniel. На Mac или iPhone добавьте Daniel в настройках речи (English UK), затем снова откройте страницу. Для занятия можно раскрыть текст.';
  let generation = 0;
  let playing = null;
  function findVoice() {
    const voices = synth?.getVoices() || [];
    return voices.find(v => v.voiceURI === 'com.apple.voice.compact.en-GB.Daniel')
      || voices.find(v => /^en[-_]GB$/i.test(v.lang) && (/^Daniel(?:$|\s*\()/i.test(v.name) || /[.]Daniel$/i.test(v.voiceURI)));
  }
  function stop() {
    generation++;
    if (playing || synth?.speaking || synth?.pending) synth?.cancel();
    playing = null;
  }
  async function play(text, report = () => {}) {
    stop();
    const ticket = generation;
    if (!text?.trim()) return;
    let voice = findVoice();
    if (!voice && synth && !synth.getVoices().length) {
      await new Promise(resolve => {
        const done = () => { clearTimeout(timer); synth.removeEventListener('voiceschanged', done); resolve(); };
        const timer = setTimeout(done, 1200);
        synth.addEventListener('voiceschanged', done);
      });
      voice = findVoice();
    }
    if (ticket !== generation) return;
    if (!voice) { report(unavailable); return; }
    const chunks = text.match(/[^.!?]+[.!?]*\s*/g) || [text];
    function next(i) {
      if (ticket !== generation) return;
      if (i === chunks.length) { playing = null; report(''); return; }
      const u = new SpeechSynthesisUtterance(chunks[i].trim());
      u.voice = voice; u.lang = 'en-GB'; u.rate = .91;
      playing = u;
      u.onend = () => next(i + 1);
      u.onerror = () => { if (ticket === generation) { playing = null; report('Не удалось воспроизвести Daniel. Повторите попытку или откройте текст.'); } };
      synth.speak(u);
    }
    report(''); next(0);
  }
  const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function control(text, label = 'Послушать · Daniel') {
    return '<span class="daniel-control"><button type="button" class="btn btn-outline" data-daniel="'+escape(text)+'">'+escape(label)+'</button> <button type="button" class="btn btn-outline" data-daniel-stop aria-label="Остановить озвучку">Стоп</button><small role="status"></small></span>';
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-daniel],[data-daniel-stop]');
    if (!button) return;
    const status=button.parentNode.querySelector('[role=status]');
    if (button.hasAttribute('data-daniel-stop')) { stop(); status.textContent=''; return; }
    play(button.dataset.daniel, msg=>{status.textContent=msg});
  });
  for(const event of ['pagehide','hashchange','popstate'])window.addEventListener(event,stop);
  synth?.getVoices();
  window.OGE_DANIEL={play,stop,control};
})();
