/* Game 1 — Pop the Balloons: logic */
(function () {
    'use strict';

    const arena = document.getElementById('arena');
    const scoreEl = document.getElementById('score');
    const restartBtn = document.getElementById('restart');

    const COLORS = ['#ff5b6e', '#ff8f3f', '#ffd13f', '#3fdc84', '#3fb8ff', '#a45cff', '#ff5bd8'];
    let score = 0;
    const MAX_ALIVE = 12;

    /* ---- sound: a quick "pop" ---- */
    let ctx = null;
    function popSound() {
        try {
            ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(420, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.25, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.2);
        } catch (e) {}
    }

    /* ---- spawn a balloon ---- */
    function spawnBalloon() {
        const b = document.createElement('div');
        b.className = 'balloon';
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        b.style.setProperty('--c', color);
        b.style.left = (4 + Math.random() * 88) + '%';
        // vary rise duration 4-7s
        b.style.animationDuration = (4 + Math.random() * 3) + 's';

        const body = document.createElement('div');
        body.className = 'body';
        const knot = document.createElement('div');
        knot.className = 'knot';
        b.appendChild(knot);
        b.appendChild(body);

        b.addEventListener('click', function (ev) {
            ev.stopPropagation();
            popBalloon(b);
        });

        // remove after animation (balloon floated away)
        b.addEventListener('animationend', function () {
            b.remove();
        });

        arena.appendChild(b);
        return b;
    }

    function popBalloon(b) {
        popSound();
        score++;
        scoreEl.textContent = score;

        const rect = b.getBoundingClientRect();
        const arenaRect = arena.getBoundingClientRect();
        const burst = document.createElement('div');
        burst.className = 'pop-burst';
        burst.innerHTML = '&#128165;'; // 💥
        burst.style.left = (rect.left - arenaRect.left) + 'px';
        burst.style.top = (rect.top - arenaRect.top) + 'px';
        arena.appendChild(burst);
        setTimeout(function () { burst.remove(); }, 650);

        b.remove();
    }

    function start() {
        score = 0;
        scoreEl.textContent = '0';
        arena.innerHTML = '';
        for (let i = 0; i < 8; i++) {
            setTimeout(spawnBalloon, i * 250);
        }
    }

    // keep a continuous supply
    setInterval(function () {
        if (arena.querySelectorAll('.balloon').length < MAX_ALIVE) {
            spawnBalloon();
        }
    }, 400);

    restartBtn.addEventListener('click', start);
    start();
})();