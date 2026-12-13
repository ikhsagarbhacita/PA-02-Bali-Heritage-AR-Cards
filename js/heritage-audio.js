// Narasi koleksi dan efek suara kuis.
(() => {
  "use strict";

  const synth = window.speechSynthesis;
  let current;
  let context;
  let cueMuted = false;

  const notify = speaking => document.dispatchEvent(
    new CustomEvent("heritage-narration", { detail: { speaking } })
  );

  function finish(session, message) {
    if (current !== session) return;
    clearTimeout(session.timer);
    current = null;
    session.update("idle", message);
    notify(false);
  }

  function stop() {
    if (!current) return;
    const session = current;
    finish(session, "");
    synth.cancel();
    if (synth.paused) synth.resume();
  }

  function controls(container, words) {
    const row = document.createElement("div");
    row.className = "narration-controls";
    const status = document.createElement("p");
    status.setAttribute("role", "status");

    function add(label, action) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.onclick = action;
      row.append(button);
      return button;
    }

    const play = add("Putar Narasi", () => {
      if (current?.update === update && current.paused) {
        const session = current;
        session.paused = false;
        notify(true);
        synth.resume();
        const resumeNext = session.resumeNext;
        session.resumeNext = null;
        resumeNext?.();
        update("playing", "Narasi sedang diputar.");
        return;
      }
      stop();
      const voice = synth?.getVoices().find(item => /^id(?:[-_]|$)/i.test(item.lang));
      if (!voice || !window.SpeechSynthesisUtterance) {
        update("idle", "Suara Bahasa Indonesia belum tersedia di perangkat. Teks materi tetap bisa dibaca.");
        return;
      }

      // Satu paragraf per ucapan membantu peramban yang membatasi ucapan panjang.
      const queue = words.filter(Boolean).flatMap(part =>
        part.match(/[^.!?]+[.!?]*/g)?.map(sentence => sentence.trim()) || [part]
      );
      const session = { update, paused: false, queue };
      current = session;
      notify(true);
      update("playing", "Menyiapkan narasi…");
      readNext(session, voice);
    });

    const pause = add("Jeda", () => {
      if (current?.update !== update) return;
      current.paused = true;
      synth.pause();
      notify(false);
      update("paused", "Narasi dijeda.");
    });

    const end = add("Berhenti", stop);
    function update(state, message) {
      play.disabled = state === "playing";
      play.textContent = state === "paused" ? "Lanjutkan Narasi" : "Putar Narasi";
      pause.disabled = state !== "playing";
      end.disabled = state === "idle";
      status.textContent = message;
    }

    row.append(status);
    container.prepend(row);
    update("idle", "");
  }

  function readNext(session, voice) {
    if (current !== session) return;
    if (session.paused) {
      session.resumeNext = () => readNext(session, voice);
      return;
    }
    const next = session.queue.shift();
    if (!next) {
      finish(session, "Narasi selesai.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(next);
    session.utterance = utterance;
    utterance.lang = "id-ID";
    utterance.voice = voice;
    utterance.rate = .92;
    session.timer = setTimeout(() => {
      if (current !== session) return;
      finish(session, "Narasi tidak merespons. Coba putar kembali.");
      synth.cancel();
    }, 10000);
    utterance.onstart = () => {
      clearTimeout(session.timer);
      if (current === session && !session.paused) session.update("playing", "Narasi sedang diputar.");
    };
    utterance.onend = () => {
      clearTimeout(session.timer);
      readNext(session, voice);
    };
    utterance.onerror = () => finish(session, "Narasi gagal diputar. Teks materi tetap tersedia.");
    synth.speak(utterance);
  }

  async function cue(kind) {
    if (cueMuted) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      context ??= new AudioContextClass();
      if (context.state === "suspended") await context.resume();
      if (cueMuted) return;
      const notes = { correct: [523, 659, 784], wrong: [440, 330], finish: [392, 523, 659, 784] };
      const start = context.currentTime + .015;
      notes[kind].forEach((frequency, index) => {
        const at = start + index * .085;
        const oscillator = context.createOscillator();
        const volume = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        volume.gain.setValueAtTime(0, at);
        volume.gain.linearRampToValueAtTime(.085, at + .012);
        volume.gain.exponentialRampToValueAtTime(.001, at + .14);
        oscillator.connect(volume);
        volume.connect(context.destination);
        oscillator.start(at);
        oscillator.stop(at + .145);
        oscillator.onended = () => { oscillator.disconnect(); volume.disconnect(); };
      });
    } catch {
      // Jawaban dan skor tetap tampil jika efek suara tidak tersedia.
    }
  }

  synth?.getVoices();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  window.HeritageAudio = {
    controls, stop, cue,
    toggleCues() {
      cueMuted = !cueMuted;
      return !cueMuted;
    }
  };
})();

