/* Game 3 - Animal Sounds (categorized)
   - Real sounds: local .wav files in /sounds
   - Real photos: fetched live from Wikipedia's pageimage API
   - No speechSynthesis (silent mode).
   - Images use object-contain so the whole animal is visible.
   Categories: wild, domestic, birds */
(function () {
    'use strict';

    const SOUND_BASE = 'sounds/';

    const ANIMALS = [
        // Wild Animals (25)
        { name: 'Lion', emoji: '🦁', cat: 'wild', file: 'lion.wav' },
        { name: 'Tiger', emoji: '🐯', cat: 'wild', file: 'lion2.wav' },
        { name: 'Bear', emoji: '🐻', cat: 'wild', file: 'bear.wav' },
        { name: 'Elephant', emoji: '🐘', cat: 'wild', file: 'elephant.wav' },
        { name: 'Monkey', emoji: '🐒', cat: 'wild', file: 'monkey.wav' },
        { name: 'Gorilla', emoji: '🦍', cat: 'wild', file: 'monkey.wav' },
        { name: 'Dolphin', emoji: '🐬', cat: 'wild', file: 'dolphin.wav' },
        { name: 'Whale', emoji: '🐋', cat: 'wild', file: 'dolphin.wav' },
        { name: 'Shark', emoji: '🦈', cat: 'wild', file: 'dolphin.wav' },
        { name: 'Wolf', emoji: '🐺', cat: 'wild', file: 'dog.wav' },
        { name: 'Fox', emoji: '🦊', cat: 'wild', file: 'dog.wav' },
        { name: 'Panda', emoji: '🐼', wiki: 'Giant panda', cat: 'wild', file: 'bear.wav' },
        { name: 'Koala', emoji: '🐨', cat: 'wild', file: 'bear.wav' },
        { name: 'Crocodile', emoji: '🐊', cat: 'wild', file: 'lion2.wav' },
        { name: 'Leopard', emoji: '🐆', cat: 'wild', file: 'lion2.wav' },
        { name: 'Cheetah', emoji: '🐆', cat: 'wild', file: 'lion2.wav' },
        { name: 'Jaguar', emoji: '🐆', cat: 'wild', file: 'lion2.wav' },
        { name: 'Rhino', emoji: '🦏', wiki: 'Rhinoceros', cat: 'wild', file: 'elephant.wav' },
        { name: 'Hippo', emoji: '🦛', wiki: 'Hippopotamus', cat: 'wild', file: 'elephant.wav' },
        { name: 'Zebra', emoji: '🦓', cat: 'wild', file: 'horse.wav' },
        { name: 'Giraffe', emoji: '🦒', cat: 'wild', file: 'horse.wav' },
        { name: 'Deer', emoji: '🦌', cat: 'wild', file: 'sheep.wav' },
        { name: 'Kangaroo', emoji: '🦘', cat: 'wild', file: 'sheep.wav' },
        { name: 'Bat', emoji: '🦇', cat: 'wild', file: 'monkey.wav' },
        { name: 'Seal', emoji: '🦭', wiki: 'Harbor seal', cat: 'wild', file: 'dolphin.wav' },

        // Domestic Animals (23)
        { name: 'Cat', emoji: '🐱', cat: 'domestic', file: 'cat.wav' },
        { name: 'Dog', emoji: '🐶', cat: 'domestic', file: 'dog.wav' },
        { name: 'Cow', emoji: '🐮', wiki: 'Cattle', cat: 'domestic', file: 'cow.wav' },
        { name: 'Bull', emoji: '🐂', cat: 'domestic', file: 'cow.wav' },
        { name: 'Pig', emoji: '🐷', cat: 'domestic', file: 'pig.wav' },
        { name: 'Sheep', emoji: '🐑', cat: 'domestic', file: 'sheep.wav' },
        { name: 'Goat', emoji: '🐐', cat: 'domestic', file: 'sheep.wav' },
        { name: 'Horse', emoji: '🐴', cat: 'domestic', file: 'horse.wav' },
        { name: 'Donkey', emoji: '🫏', cat: 'domestic', file: 'horse.wav' },
        { name: 'Chicken', emoji: '🐔', cat: 'domestic', file: 'chicken.wav' },
        { name: 'Rooster', emoji: '🐓', cat: 'domestic', file: 'chicken.wav' },
        { name: 'Duck', emoji: '🦆', cat: 'domestic', file: 'duck.wav' },
        { name: 'Turkey', emoji: '🦃', wiki: 'Turkey (bird)', cat: 'domestic', file: 'chicken.wav' },
        { name: 'Goose', emoji: '🦢', cat: 'domestic', file: 'duck.wav' },
        { name: 'Rabbit', emoji: '🐰', cat: 'domestic', file: 'horse.wav' },
        { name: 'Hamster', emoji: '🐹', cat: 'domestic', file: 'cat.wav' },
        { name: 'Mouse', emoji: '🐭', wiki: 'House mouse', cat: 'domestic', file: 'monkey.wav' },
        { name: 'Guinea Pig', emoji: '🐹', wiki: 'Guinea pig', cat: 'domestic', file: 'pig.wav' },
        { name: 'Alpaca', emoji: '🦙', cat: 'domestic', file: 'sheep.wav' },
        { name: 'Buffalo', emoji: '🐃', wiki: 'Water buffalo', cat: 'domestic', file: 'cow.wav' },
        { name: 'Yak', emoji: '🐂', cat: 'domestic', file: 'cow.wav' },
        { name: 'Ferret', emoji: '🦡', cat: 'domestic', file: 'cat.wav' },
        { name: 'Hedgehog', emoji: '🦔', cat: 'domestic', file: 'pig.wav' },

        // Birds (26)
        { name: 'Eagle', emoji: '🦅', cat: 'birds', file: 'hawk.wav' },
        { name: 'Owl', emoji: '🦉', cat: 'birds', file: 'hawk.wav' },
        { name: 'Parrot', emoji: '🦜', cat: 'birds', file: 'chicken.wav' },
        { name: 'Peacock', emoji: '🦚', wiki: 'Peafowl', cat: 'birds', file: 'chicken.wav' },
        { name: 'Flamingo', emoji: '🦩', cat: 'birds', file: 'duck.wav' },
        { name: 'Swan', emoji: '🦢', cat: 'birds', file: 'duck.wav' },
        { name: 'Penguin', emoji: '🐧', cat: 'birds', file: 'dolphin.wav' },
        { name: 'Crow', emoji: '🐦', cat: 'birds', file: 'hawk.wav' },
        { name: 'Raven', emoji: '🐦', wiki: 'Common raven', cat: 'birds', file: 'hawk.wav' },
        { name: 'Sparrow', emoji: '🐦', wiki: 'House sparrow', cat: 'birds', file: 'chicken.wav' },
        { name: 'Robin', emoji: '🐦', wiki: 'European robin', cat: 'birds', file: 'chicken.wav' },
        { name: 'Blue Jay', emoji: '🐦', wiki: 'Blue jay', cat: 'birds', file: 'chicken.wav' },
        { name: 'Cardinal', emoji: '🐦', wiki: 'Northern cardinal', cat: 'birds', file: 'chicken.wav' },
        { name: 'Falcon', emoji: '🦅', cat: 'birds', file: 'hawk.wav' },
        { name: 'Seagull', emoji: '🐦', wiki: 'Gull', cat: 'birds', file: 'hawk.wav' },
        { name: 'Pelican', emoji: '🐦', cat: 'birds', file: 'duck.wav' },
        { name: 'Stork', emoji: '🐦', cat: 'birds', file: 'duck.wav' },
        { name: 'Crane', emoji: '🐦', wiki: 'Crane (bird)', cat: 'birds', file: 'duck.wav' },
        { name: 'Heron', emoji: '🐦', cat: 'birds', file: 'duck.wav' },
        { name: 'Woodpecker', emoji: '🐦', cat: 'birds', file: 'chicken.wav' },
        { name: 'Kingfisher', emoji: '🐦', cat: 'birds', file: 'chicken.wav' },
        { name: 'Hummingbird', emoji: '🐦', cat: 'birds', file: 'chicken.wav' },
        { name: 'Toucan', emoji: '🐦', cat: 'birds', file: 'chicken.wav' },
        { name: 'Ostrich', emoji: '🦤', wiki: 'Common ostrich', cat: 'birds', file: 'duck.wav' },
        { name: 'Vulture', emoji: '🦅', cat: 'birds', file: 'hawk.wav' },
        { name: 'Pigeon', emoji: '🐦', wiki: 'Domestic pigeon', cat: 'birds', file: 'chicken.wav' },
    ];

    const grid = document.getElementById('grid');
    const bigImage = document.getElementById('big-image');
    const bigName = document.getElementById('big-name');
    const bigStatus = document.getElementById('big-status');
    const tabs = document.querySelectorAll('.cat-tab');

    const audio = new Audio();
    audio.preload = 'auto';

    let currentCat = 'wild';
    const photoCache = {};

    function fetchPhoto(a) {
        if (photoCache[a.name]) { render({ name: a.name, emoji: a.emoji }, photoCache[a.name]); return; }
        var url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=thumbnail&pithumbsize=800&redirects=1&origin=*&titles=' + encodeURIComponent(a.wiki || a.name);
        fetch(url)
            .then(function (r) { return r.json(); })
            .then(function (data) {
                var pages = data.query.pages;
                var page = Object.keys(pages)[0];
                var thumb = pages[page] && pages[page].thumbnail;
                var imgUrl = thumb ? thumb.source : null;
                photoCache[a.name] = imgUrl;
                render({ name: a.name, emoji: a.emoji }, imgUrl);
            })
            .catch(function () {
                photoCache[a.name] = null;
                render({ name: a.name, emoji: a.emoji }, null);
            });
    }

    function render(a, url) {
        var holder = document.querySelector('[data-animal="' + a.name + '"] .photo-holder');
        if (!holder) return;
        if (url) {
            holder.innerHTML = '<img class="photo" src="' + url + '" alt="' + a.name + '">';
        } else {
            holder.innerHTML = '<div class="emoji-fallback">' + a.emoji + '</div>';
        }
    }

    function renderGrid(cat) {
        grid.innerHTML = '';
        var list = ANIMALS.filter(function (a) { return a.cat === cat; });
        list.forEach(function (a, i) {
            var card = document.createElement('div');
            card.className = 'animal-card';
            card.dataset.animal = a.name;
            card.style.animationDelay = (i * 40) + 'ms';
            card.innerHTML =
                '<div class="photo-holder"><div class="emoji-fallback">' + a.emoji + '</div></div>' +
                '<div class="label">' + a.name + '</div>' +
                '<div class="play-tag"> 🔔 tap to hear</div>';
            card.addEventListener('click', function () { playAnimal(a, card); });
            grid.appendChild(card);
            fetchPhoto({ name: a.name, emoji: a.emoji });
        });
    }

    function playAnimal(a, card) {
        bigName.textContent = a.name;
        var imgUrl = photoCache[a.name];
        bigImage.innerHTML = imgUrl
            ? '<img class="w-40 h-40 object-contain" src="' + imgUrl + '" alt="' + a.name + '">'
            : '<span class="text-8xl">' + a.emoji + '</span>';
        bigStatus.textContent = '🔔 ' + a.name.toUpperCase();

        try {
            audio.src = SOUND_BASE + a.file;
            var p = audio.play();
            if (p && p.catch) p.catch(function () { bigStatus.textContent = 'Could not play sound!'; });
        } catch (e) {
            bigStatus.textContent = 'Could not play sound!';
        }

        if (card) {
            card.classList.add('active');
            setTimeout(function () { card.classList.remove('active'); }, 500);
        }
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('active'); });
            tab.classList.add('active');
            currentCat = tab.dataset.cat;
            renderGrid(currentCat);
        });
    });

    renderGrid(currentCat);
})();