/* Game 7 — Shape Match: logic */
(function () {
    'use strict';

    const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6'];

    // define each shape as SVG markup (fill injected via color)
    const SHAPES = {
        circle: { name: 'Circle', svg: function (c) {
            return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="' + c + '"/></svg>'; } },
        square: { name: 'Square', svg: function (c) {
            return '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="8" fill="' + c + '"/></svg>'; } },
        triangle: { name: 'Triangle', svg: function (c) {
            return '<svg viewBox="0 0 100 100"><polygon points="50,10 92,90 8,90" fill="' + c + '"/></svg>'; } },
        star: { name: 'Star', svg: function (c) {
            return '<svg viewBox="0 0 100 100"><polygon points="50,5 61,38 96,38 68,60 79,93 50,72 21,93 32,60 4,38 39,38" fill="' + c + '"/></svg>'; } },
        heart: { name: 'Heart', svg: function (c) {
            return '<svg viewBox="0 0 100 100"><path d="M50 88 C20 66 8 46 14 30 C19 16 34 12 43 22 L50 31 L57 22 C66 12 81 16 86 30 C92 46 80 66 50 88 Z" fill="' + c + '"/></svg>'; } },
        diamond: { name: 'Diamond', svg: function (c) {
            return '<svg viewBox="0 0 100 100"><polygon points="50,6 94,50 50,94 6,50" fill="' + c + '"/></svg>'; } }
    };
    const KEYS = Object.keys(SHAPES);

    const targetEl = document.getElementById('targetShape');
    const optionsEl = document.getElementById('options');
    const feedbackEl = document.getElementById('feedback');
    const roundEl = document.getElementById('round');
    let round = 0;
    let correctCount = 0;

    function sayShape(key) {
        try {
            if (!('speechSynthesis' in window)) return;
            speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(SHAPES[key].name);
            u.rate = 0.85;
            speechSynthesis.speak(u);
        } catch (e) {}
    }
    function ding(freq) {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'triangle';
            o.frequency.value = freq;
            g.gain.setValueAtTime(0.2, ctx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
            o.connect(g); g.connect(ctx.destination);
            o.start(); o.stop(ctx.currentTime + 0.2);
        } catch (e) {}
    }

    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
        return arr;
    }

    function renderShape(key, color) {
        return '<div class="shape">' + SHAPES[key].svg(color) + '</div>';
    }

    function newRound() {
        round++;
        roundEl.textContent = round;
        const targetKey = pick(KEYS);
        const color = pick(COLORS);
        // 4 options: target + 3 different shapes
        const others = KEYS.filter(function (k) { return k !== targetKey; });
        const optsKeys = shuffle([targetKey].concat(sample(others, 3)));

        targetEl.innerHTML = renderShape(targetKey, pick(COLORS));
        sayShape(targetKey);

        optionsEl.innerHTML = '';
        optsKeys.forEach(function (key) {
            const btn = document.createElement('div');
            btn.className = 'opt-btn';
            btn.innerHTML = renderShape(key, pick(COLORS));
            btn.addEventListener('click', function () {
                choose(key, targetKey, btn, optionsEl.querySelectorAll('.opt-btn'));
            });
            optionsEl.appendChild(btn);
        });
        feedbackEl.textContent = '';
    }

    function sample(arr, n) {
        const c = arr.slice(), out = [];
        while (out.length < n && c.length) {
            const i = Math.floor(Math.random() * c.length);
            out.push(c.splice(i, 1)[0]);
        }
        return out;
    }

    function choose(pickedKey, targetKey, btn, btns) {
        if (pickedKey === targetKey) {
            correctCount++;
            feedbackEl.textContent = 'You found the ' + SHAPES[targetKey].name + '! 🎉';
            btn.classList.add('correct');
            ding(780);
            speak('Great job! ' + SHAPES[targetKey].name + '!');
            setTimeout(newRound, 900);
        } else {
            feedbackEl.textContent = 'Hmm, that is a ' + SHAPES[pickedKey].name + '. Find the ' + SHAPES[targetKey].name + '!';
            btn.classList.add('wrong');
            ding(200);
            setTimeout(function () { btn.classList.remove('wrong'); }, 400);
        }
    }

    function speak(text) {
        try {
            if (!('speechSynthesis' in window)) return;
            speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.rate = 0.9;
            speechSynthesis.speak(u);
        } catch (e) {}
    }

    newRound();
})();