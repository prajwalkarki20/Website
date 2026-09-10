/* Game 6 — Feed the Fish: logic */
(function () {
    'use strict';

    const tank = document.getElementById('tank');
    const fish = document.getElementById('fish');
    const scoreEl = document.getElementById('score');
    let score = 0;

    let tankRect;
    function update() { tankRect = tank.getBoundingClientRect(); }

    let fishX = 0, fishY = 0;        // center in px
    let dir = 1;
    let eaten = 0;

    let ctx = null;
    function yum() {
        try {
            ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(400, ctx.currentTime);
            o.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.2);
            g.gain.setValueAtTime(0.2, ctx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
            o.connect(g); g.connect(ctx.destination);
            o.start(); o.stop(ctx.currentTime + 0.25);
        } catch (e) {}
    }

    /* place fish at some starting position */
    function initFish() {
        fishX = tankRect.width / 2;
        fishY = tankRect.height / 2;
        positionFish();
    }
    function positionFish() {
        fish.style.left = fishX + 'px';
        fish.style.top = fishY + 'px';
        fish.style.transform = 'translate(' + (dir > 0 ? '0' : '-100%') + ',-50%) scaleX(' + dir + ')';
    }

    /* tank click drops food */
    tank.addEventListener('pointerdown', function (e) {
        const relX = e.clientX - tankRect.left;
        const relY = e.clientY - tankRect.top;
        dropPellet(relX, relY);
    });

    function dropPellet(x, y) {
        const p = document.createElement('div');
        p.className = 'pellet';
        p.textContent = Math.random() < 0.7 ? '🫙' : '🍪';
        p.style.left = (x - 17) + 'px';
        p.style.top = (y - 17) + 'px';
        p.style.animationDuration = (0.8 + Math.random()) + 's';
        tank.appendChild(p);
    }

    /* bubble effect at fish */
    function fishBubble() {
        const b = document.createElement('div');
        b.className = 'bubble-pop';
        b.textContent = '💦';
        b.style.left = (fishX + 40) + 'px';
        b.style.top = (fishY - 40) + 'px';
        tank.appendChild(b);
        setTimeout(function () { b.remove(); }, 900);
    }

    /* fish swim loop + food magnet */
    function swimTick() {
        // swim horizontally
        fishX += dir * 1.8;
        if (fishX > tankRect.width - 40) dir = -1;
        if (fishX < 40) dir = 1;
        // slight bob
        fishY += Math.sin(Date.now() / 300) * 0.4;
        positionFish();

        // try to eat a pellet
        const pellets = tank.querySelectorAll('.pellet');
        for (const pellet of pellets) {
            const px = parseFloat(pellet.style.left) + 17;
            const py = parseFloat(pellet.style.top) + 17;
            if (Math.abs(px - fishX) < 46 && Math.abs(py - fishY) < 46) {
                pellet.remove();
                eaten++;
                score++;
                scoreEl.textContent = score;
                yum();
                fishBubble();
                break;
            }
        }
        requestAnimationFrame(swimTick);
    }

    window.addEventListener('resize', update);
    update();
    initFish();
    swimTick();
})();