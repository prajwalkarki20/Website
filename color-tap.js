/* Game 2 — Color Tap: logic */
(function () {
    'use strict';

    const COLOR_LIST = [
        { name: 'Red',    hex: '#ef4444' },
        { name: 'Orange', hex: '#fb923c' },
        { name: 'Yellow', hex: '#facc15' },
        { name: 'Green',  hex: '#22c55e' },
        { name: 'Blue',   hex: '#3b82f6' },
        { name: 'Purple', hex: '#a855f7' },
        { name: 'Pink',   hex: '#ec4899' }
    ];

    const targetEl = document.getElementById('target');
    const targetNameEl = document.getElementById('target-name');
    const optionsEl = document.getElementById('options');
    const feedbackEl = document.getElementById('feedback');
    const scoreEl = document.getElementById('score');
    const timerEl = document.getElementById('timer');
    const endPopup = document.getElementById('endPopup');
    const endScore = document.getElementById('endScore');
    const playAgainBtn = document.getElementById('playAgain');

    const GAME_TIME = 30; // seconds
    let score = 0;
    let timeLeft = GAME_TIME;
    let timerId = null;
    let playing = false;

    /* speech to say the color name */
    function say(text) {
        try {
            if (!('speechSynthesis' in window)) return;
            speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.rate = 0.85;
            u.pitch = 1.1;
            speechSynthesis.speak(u);
        } catch (e) {}
    }
    function ding() {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'triangle';
            o.frequency.value = 780;
            g.gain.setValueAtTime(0.25, ctx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
            o.connect(g); g.connect(ctx.destination);
            o.start(); o.stop(ctx.currentTime + 0.25);
        } catch (e) {}
    }

    function pickRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }
    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
        return arr;
    }
    function chime() { ding(); }

    function newRound() {
        const target = pickRandom(COLOR_LIST);
        // choose 4 options: target + 3 others
        const others = COLOR_LIST.filter(c => c !== target);
        const shuffled = shuffle([target].concat(sample(others, 3)));
        targetEl.style.background = target.hex;
        targetEl.style.boxShadow = '0 0 30px ' + target.hex + 'aa';
        targetNameEl.textContent = target.name.toUpperCase();

        optionsEl.innerHTML = '';
        shuffled.forEach(function (c) {
            const btn = document.createElement('button');
            btn.className = 'opt-btn';
            btn.style.background = c.hex;
            btn.dataset.name = c.name;
            btn.addEventListener('click', function () {
                choose(c, target);
            });
            optionsEl.appendChild(btn);
        });
    }

    function sample(arr, n) {
        const copy = arr.slice();
        const out = [];
        while (out.length < n && copy.length) {
            const idx = Math.floor(Math.random() * copy.length);
            out.push(copy.splice(idx, 1)[0]);
        }
        return out;
    }

    function choose(picked, target) {
        if (!playing) return; // game over, ignore taps
        const btns = optionsEl.querySelectorAll('.opt-btn');
        if (picked.name === target.name) {
            // correct!
            score++;
            scoreEl.textContent = score;
            feedbackEl.textContent = 'Yay! ' + target.name + '! 🎉';
            feedbackEl.classList.add('flash-good');
            chime();
            say(target.name);
            btns.forEach(function (b) {
                if (b.dataset.name === target.name) b.classList.add('correct');
            });
            setTimeout(function () {
                feedbackEl.classList.remove('flash-good');
                newRound();
            }, 900);
        } else {
            feedbackEl.textContent = 'Oops! Find the ' + target.name + '!';
            btns.forEach(function (b) { if (b === pickedEl(picked, btns)) b.classList.add('wrong'); });
            setTimeout(function () {
                btns.forEach(function (b) { b.classList.remove('wrong'); });
            }, 400);
        }
    }

    function pickedEl(color, btns) {
        for (let i = 0; i < btns.length; i++) {
            if (btns[i].dataset.name === color.name) return btns[i];
        }
        return null;
    }

    /* ---------- Timer ---------- */
    function startTimer() {
        clearInterval(timerId);
        timerEl.textContent = GAME_TIME;
        timerEl.parentElement.classList.remove('low');
        timerId = setInterval(function () {
            timeLeft--;
            timerEl.textContent = timeLeft;
            if (timeLeft <= 5) timerEl.parentElement.classList.add('low');
            if (timeLeft <= 0) {
                clearInterval(timerId);
                endGame();
            }
        }, 1000);
    }

    /* ---------- End of game ---------- */
    function endGame() {
        playing = false;
        try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
        say('You scored ' + score + ' points! Good Job!');
        endScore.textContent = 'You scored ' + score + ' points!';
        endPopup.classList.remove('hidden');
    }

    function playAgain() {
        endPopup.classList.add('hidden');
        score = 0;
        timeLeft = GAME_TIME;
        scoreEl.textContent = '0';
        timerEl.textContent = GAME_TIME;
        timerEl.parentElement.classList.remove('low');
        playing = true;
        startTimer();
        newRound();
    }

    playAgainBtn.addEventListener('click', playAgain);

    /* ---------- Start ---------- */
    playing = true;
    startTimer();
    newRound();
})();