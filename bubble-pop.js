/* Game 4 — Bubble Pop: logic */
(function () {
    'use strict';

    const arena = document.getElementById('arena');
    const scoreEl = document.getElementById('score');
    let score = 0;
    const MAX_ALIVE = 15;

    let ctx = null;
    function popSound(size) {
        try {
            ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(500 + size * 300, ctx.currentTime);
            o.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.16);
            g.gain.setValueAtTime(0.2, ctx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
            o.connect(g); g.connect(ctx.destination);
            o.start(); o.stop(ctx.currentTime + 0.2);
        } catch (e) {}
    }

    function spawnBubble() {
        const b = document.createElement('div');
        b.className = 'bubble';
        const size = 30 + Math.random() * 60; // 30-90px
        b.style.width = size + 'px';
        b.style.height = size + 'px';
        b.style.left = (2 + Math.random() * 92) + '%';
        b.style.animationDuration = (4 + Math.random() * 4) + 's';

        b.addEventListener('click', function (ev) {
            ev.stopPropagation();
            popBubble(b, size);
        });
        b.addEventListener('animationend', function () { b.remove(); });

        arena.appendChild(b);
        return b;
    }

    function popBubble(b, size) {
        popSound(size);
        score++;
        scoreEl.textContent = score;

        const rect = b.getBoundingClientRect();
        const ar = arena.getBoundingClientRect();
        const s = document.createElement('div');
        s.className = 'splash';
        s.style.left = (rect.left - ar.left + (rect.width / 2) - 45) + 'px';
        s.style.top = (rect.top - ar.top + (rect.height / 2) - 45) + 'px';
        arena.appendChild(s);
        setTimeout(function () { s.remove(); }, 650);
        b.remove();
    }

    function start() {
        score = 0;
        scoreEl.textContent = '0';
        arena.innerHTML = '';
    }

    setInterval(function () {
        if (arena.querySelectorAll('.bubble').length < MAX_ALIVE) {
            spawnBubble();
        }
    }, 350);

    start();
    for (let i = 0; i < 9; i++) setTimeout(spawnBubble, i * 200);
})();