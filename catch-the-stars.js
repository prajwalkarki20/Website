/* Game 5 — Catch the Stars: logic */
(function () {
    'use strict';

    const arena = document.getElementById('arena');
    const net = document.getElementById('net');
    const scoreEl = document.getElementById('score');
    const livesEl = document.getElementById('lives');
    const overlay = document.getElementById('overlay');
    const overScore = document.getElementById('finalScore');
    const playAgain = document.getElementById('playAgain');

    const TOTAL_LIVES = 3;
    let score = 0;
    let lives = TOTAL_LIVES;
    let running = false;
    let stars = [];
    let netX = 0;          // net center in px within arena
    let arenaRect;

    function update() { arenaRect = arena.getBoundingClientRect(); }

    /* sounds */
    let ctx = null;
    function beep(f0, f1, dur, type) {
        try {
            ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = type || 'triangle';
            o.frequency.setValueAtTime(f0, ctx.currentTime);
            o.frequency.exponentialRampToValueAtTime(f1, ctx.currentTime + dur);
            g.gain.setValueAtTime(0.2, ctx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
            o.connect(g); g.connect(ctx.destination);
            o.start(); o.stop(ctx.currentTime + dur);
        } catch (e) {}
    }

    function spawnStar() {
        const s = document.createElement('div');
        s.className = 'star';
        s.textContent = '⭐';
        const x = 30 + Math.random() * (arenaRect.width - 60);
        s.style.left = x + 'px';
        s.style.top = '-60px';
        arena.appendChild(s);
        stars.push({ el: s, x: x, y: -60, speed: 1.6 + Math.random() * 1.6 });
    }

    function catchStar(star) {
        score++;
        scoreEl.textContent = score;
        beep(660, 990, 0.18);
        const sp = document.createElement('div');
        sp.className = 'sparkle';
        sp.textContent = '✨';
        sp.style.left = star.x + 'px';
        sp.style.top = (star.y - 30) + 'px';
        arena.appendChild(sp);
        setTimeout(function () { sp.remove(); }, 700);
        star.el.remove();
        stars = stars.filter(function (s) { return s !== star; });
    }

    function missStar(star) {
        star.el.remove();
        stars = stars.filter(function (s) { return s !== star; });
        lives--;
        renderLives();
        beep(180, 90, 0.3);
        if (lives <= 0) {
            running = false;
            overScore.textContent = score;
            overlay.classList.remove('hidden');
        }
    }

    function renderLives() {
        livesEl.textContent = '❤️'.repeat(Math.max(0, lives)) + '🖤'.repeat(Math.max(0, TOTAL_LIVES - lives));
    }

    function gameLoop() {
        requestAnimationFrame(gameLoop);
        if (!running) return;
        const ar = arenaRect;
        const netTop = ar.height - 100;
        const netLeft = netX - 35;
        const netRight = netX + 35;
        for (const star of stars) {
            star.y += star.speed;
            star.el.style.top = star.y + 'px';
            // check overlap with net
            if (star.y > netTop - 30 && star.y < netTop + 30) {
                if (star.x > netLeft - 20 && star.x < netRight + 20) {
                    catchStar(star);
                }
            }
            if (star.y > ar.height + 40) {
                missStar(star);
            }
        }
    }

    /* movement input */
    function moveNet(clientX) {
        const ar = arenaRect;
        const rel = clientX - ar.left;
        netX = Math.max(40, Math.min(ar.width - 40, rel));
        net.style.left = netX + 'px';
    }
    arena.addEventListener('pointermove', function (e) { moveNet(e.clientX); });
    arena.addEventListener('pointerdown', function (e) { moveNet(e.clientX); });

    /* keyboard arrows */
    let keys = {};
    document.addEventListener('keydown', function (e) { keys[e.key] = true; });
    document.addEventListener('keyup', function (e) { keys[e.key] = false; });
    setInterval(function () {
        if (!running) return;
        if (keys['ArrowLeft'] || keys['a']) { netX = Math.max(40, netX - 14); }
        if (keys['ArrowRight'] || keys['d']) { netX = Math.min(arenaRect.width - 40, netX + 14); }
        net.style.left = netX + 'px';
    }, 16);

    /* start */
    function start() {
        score = 0; lives = TOTAL_LIVES; stars = [];
        scoreEl.textContent = '0';
        renderLives();
        arena.querySelectorAll('.star, .sparkle').forEach(function (el) { el.remove(); });
        overlay.classList.add('hidden');
        update();
        netX = arenaRect.width / 2;
        net.style.left = netX + 'px';
        running = true;
    }

    playAgain.addEventListener('click', start);
    window.addEventListener('resize', update);

    start();
    setInterval(function () {
        if (running) spawnStar();
    }, 550);
    requestAnimationFrame(gameLoop);
})();