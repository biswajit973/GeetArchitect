// Shared utility — plays a short satisfying "pop" click sound via Web Audio API
export const playClick = () => {
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();

        // Brief sine pop — like a soft bubble/tap
        const osc = ctx.createOscillator();
        const amp = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.08);
        amp.gain.setValueAtTime(0.35, ctx.currentTime);
        amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        osc.connect(amp);
        amp.connect(ctx.destination);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.15);
    } catch (_) { }
};
