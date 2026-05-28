// ==================== DATOS ====================
const albumCovers = {
    pop: 'https://picsum.photos/seed/pop/300/300',
    rock: 'https://picsum.photos/seed/rock/300/300',
    rap: 'https://picsum.photos/seed/rap/300/300',
    electronica: 'https://picsum.photos/seed/electronica/300/300',
    reggaeton: 'https://picsum.photos/seed/reggaeton/300/300',
    indie: 'https://picsum.photos/seed/indie/300/300',
    jazz: 'https://picsum.photos/seed/jazz/300/300',
    default: 'https://picsum.photos/seed/default/300/300'
};

const songs = [
    { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: 200, genre: 'pop', cover: 'https://picsum.photos/seed/afterhours/300/300', src: 'musica/The Weeknd - Blinding Lights (Lyrics) - (320 Kbps).mp3', lyrics: 'I\'ve been tryna call\nI\'ve been on my own for long enough\nMaybe you can show me how to love\nI\'m going through withdrawals\nYou don\'t even have to do too much\nYou can turn me on with just a touch, baby\n\nI look around and\nSin City\'s cold and empty\nNo one\'s around to judge me\nI can\'t see clearly when you\'re gone\n\nI said, ooh, I\'m blinded by the lights\nNo, I can\'t sleep until I feel your touch\nI said, ooh, I\'m drowning in the night\nOh, when I\'m like this, you\'re the one I trust' },
    { id: 2, title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: 203, genre: 'pop', cover: 'https://picsum.photos/seed/futurenostalgia/300/300', src: 'musica/Dua Lipa - Levitating (Official Lyrics Video) - (320 Kbps).mp3', lyrics: 'If you wanna run away with me, I know a galaxy\nAnd I can take you for a ride\nI had a premonition that we fell into a rhythm\nWhere the music don\'t stop for life\n\nGlitter in the sky, glitter in my eyes\nShining just the way I like\nIf you\'re feeling like you need a little bit of company\nYou met me at the perfect time\n\nYou want me, I want you, baby\nMy sugarboo, I\'m levitating\nThe Milky Way, we\'re renegading\nYeah, yeah, yeah, yeah, yeah' },
    { id: 3, title: 'Bohemian Rhapsody', artist: 'Queen', album: 'A Night at the Opera', duration: 355, genre: 'rock', cover: 'https://picsum.photos/seed/bohemian/300/300', src: 'musica/Bohemian Rhapsody (Remastered 2011).mp4', lyrics: 'Is this the real life?\nIs this just fantasy?\nCaught in a landside,\nNo escape from reality\n\nOpen your eyes,\nLook up to the skies and see,\nI\'m just a poor boy, I need no sympathy,\nBecause I\'m easy come, easy go,\nLittle high, little low,\nAny way the wind blows doesn\'t really matter to me, to me\n\nMama, just killed a man,\nPut a gun against his head, pulled my trigger, now he\'s dead\nMama, life had just begun,\nBut now I\'ve gone and thrown it all away\nMama, ooh, didn\'t mean to make you cry,\nIf I\'m not back again this time tomorrow,\nCarry on, carry on as if nothing really matters' },
    { id: 4, title: 'Hotel California', artist: 'Eagles', album: 'Hotel California', duration: 391, genre: 'rock', cover: 'https://picsum.photos/seed/hotelcalifornia/300/300', src: 'musica/Eagles - Hotel California (2013 Remaster) (lyrics) - (320 Kbps).mp3', lyrics: 'On a dark desert highway, cool wind in my hair\nWarm smell of colitas, rising up through the air\nUp ahead in the distance, I saw a shimmering light\nMy head grew heavy and my sight grew dim\nI had to stop for the night\nThere she stood in the doorway;\nI heard the mission bell\nAnd I was thinking to myself,\n\'This could be Heaven or this could be Hell\'\nThen she lit up a candle and she showed me the way\nThere were voices down the corridor,\nI thought I heard them say...\n\nWelcome to the Hotel California\nSuch a lovely place (Such a lovely place)\nSuch a lovely face\nPlenty of room at the Hotel California\nAny time of year (Any time of year)\nYou can find it here' },
    { id: 6, title: 'Lose Yourself', artist: 'Eminem', album: '8 Mile Soundtrack', duration: 326, genre: 'rap', cover: 'https://picsum.photos/seed/8mile/300/300', src: 'musica/Eminem - Lose Yourself (Lyrics) - (320 Kbps).mp3', lyrics: 'Look, if you had one shot, or one opportunity\nTo seize everything you ever wanted in one moment\nWould you capture it or just let it slip?\n\nHis palms are sweaty, knees weak, arms are heavy\nThere\'s vomit on his sweater already, mom\'s spaghetti\nHe\'s nervous, but on the surface he looks calm and ready\nTo drop bombs, but he keeps on forgettin\'\nWhat he wrote down, the whole crowd goes so loud\nHe opens his mouth, but the words won\'t come out\nHe\'s chokin\', how, everybody\'s jokin\' now\nThe clocks run out, times up, over, blaow!\n\nSnap back to reality, oh there goes gravity\nOh, there goes Rabbit, he choked\nHe\'s so mad, but he won\'t give up that easy? No\nHe won\'t have it, he knows his whole back\'s to these ropes\nIt don\'t matter, he\'s dope, he knows that, but he\'s broke\nHe\'s so stagnant, he knows, when he goes back to this mobile home, that\'s when it\'s\nBack to the lab again, yo, this whole rhapsody\nBetter go capture this moment and hope it don\'t pass him' },
    { id: 7, title: 'Strobe', artist: 'Deadmau5', album: 'For Lack of a Better Name', duration: 632, genre: 'electronica', cover: 'https://picsum.photos/seed/strobe/300/300', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', lyrics: 'Instrumental' },
    { id: 8, title: 'Titanium', artist: 'David Guetta ft. Sia', album: 'Nothing but the Beat', duration: 245, genre: 'electronica', cover: 'https://picsum.photos/seed/titanium/300/300', src: 'musica/David Guetta - Titanium (Lyrics) ft. Sia - (320 Kbps).mp3', lyrics: 'You shout it out,\nBut I can\'t hear a word you say\nI\'m talking loud, not saying much\nI\'m criticized, but all your bullets ricochet\nYou shoot me down, but I get up\n\nI\'m bulletproof, nothing to lose\nFire away, fire away\nRicochet, you take your aim\nFire away, fire away\nYou shoot me down but I won\'t fall\nI am titanium\nYou shoot me down but I won\'t fall\nI am titanium' },
    { id: 9, title: 'Despacito', artist: 'Luis Fonsi ft. Daddy Yankee', album: 'Vida', duration: 229, genre: 'reggaeton', cover: 'https://picsum.photos/seed/despacito/300/300', src: 'musica/Luis Fonsi - Despacito (Letra _ Lyrics) ft. Daddy Yankee - (320 Kbps).mp3', lyrics: 'Sí, sabes que ya llevo un rato mirándote\nTengo que bailar contigo hoy\nVi que tu mirada ya estaba llamándome\nMuéstrame el camino que yo voy\n\nTú, tú eres el imán y yo soy el metal\nMe voy acercando y voy armando el plan\nSolo con pensarlo se acelera el pulso\n\nYa, ya me está gustando más de lo normal\nTodos mis sentidos van pidiendo más\nEsto hay que tomarlo sin ningún apuro\n\nDespacito\nQuiero respirar tu cuello despacito\nDeja que te diga cosas al oído\nPara que te acuerdes si no estás conmigo\nDespacito\nQuiero desnudarte a besos despacito\nFirmo en las paredes de tu laberinto\nY hacer de tu cuerpo todo un manuscrito' },
    { id: 10, title: 'Taki Taki', artist: 'DJ Snake ft. Selena Gomez', album: 'Carte Blanche', duration: 212, genre: 'reggaeton', cover: 'https://picsum.photos/seed/takitaki/300/300', src: 'musica/Selena Gomez - Taki Taki (Solo Version) _ Lyrics - (320 Kbps).mp3', lyrics: 'Báilame como si fuera la última vez\nY enséñame ese pasito que no sé\nUn besito bien suavecito, bebé\nTaki taki, taki taki, rumba\n\nWhen you move like that\nI can\'t help but watch\nI love it when you talk\nTalk to me in Spanish\n\nTaki taki, taki taki, rumba\nTaki taki, taki taki, rumba' },
    { id: 11, title: 'Yellow', artist: 'Coldplay', album: 'Parachutes', duration: 266, genre: 'indie', cover: 'https://picsum.photos/seed/yellow/300/300', src: 'musica/@coldplay - Yellow (Lyrics) - (320 Kbps).mp3', lyrics: 'Look at the stars\nLook how they shine for you\nAnd everything you do\nYeah, they were all yellow\nI came along\nI wrote a song for you\nAnd all the things you do\nAnd it was called "Yellow"\nSo then I took my turn\nOh what a thing to have done\nAnd it was all yellow\n\nYour skin\nOh yeah, your skin and bones\nTurn into something beautiful\nYou know, you know I love you so\nYou know I love you so' },
    { id: 12, title: 'Take Five', artist: 'Dave Brubeck', album: 'Time Out', duration: 324, genre: 'jazz', cover: 'https://picsum.photos/seed/takefive/300/300', src: 'musica/Dave Brubeck - Take Five - (320 Kbps).mp3', lyrics: 'Instrumental' },
    { id: 13, title: 'Billie Jean', artist: 'Michael Jackson', album: 'Thriller', duration: 293, genre: 'pop', cover: 'https://picsum.photos/seed/billiejean/300/300', src: 'musica/Billie Jean - Michael Jackson (Lyrics) - (320 Kbps).mp3', lyrics: 'She was more like a beauty queen from a movie scene\nI said don\'t mind, but what do you mean, I am the one\nWho will dance on the floor in the round\nShe said I am the one, who will dance on the floor in the round\n\nShe told me her name was Billie Jean, as she caused a scene\nThen every head turned with eyes that dreamed of being the one\nWho will dance on the floor in the round\n\nPeople always told me be careful of what you do\nAnd don\'t go around breaking young girls\' hearts\nAnd mother always told me be careful of who you love\nAnd be careful of what you do \'cause the lie becomes the truth\n\nBillie Jean is not my lover\nShe\'s just a girl who claims that I am the one\nBut the kid is not my son\nShe says I am the one, but the kid is not my son' },
    { id: 14, title: 'Thriller', artist: 'Michael Jackson', album: 'Thriller', duration: 357, genre: 'pop', cover: 'https://picsum.photos/seed/thriller/300/300', src: 'musica/Michael Jackson - Thriller (Lyrics) - (320 Kbps).mp3', lyrics: 'It\'s close to midnight and something evil\'s lurking in the dark\nUnder the moonlight you see a sight that almost stops your heart\nYou try to scream but terror takes the sound before you make it\nYou start to freeze as horror looks you right between the eyes,\nYou\'re paralyzed\n\n\'Cause this is thriller, thriller night\nAnd no one\'s gonna save you from the beast about to strike\nYou know it\'s thriller, thriller night\nYou\'re fighting for your life inside a killer, thriller tonight\n\nYou hear the door slam and realize there\'s nowhere left to run\nYou feel the cold hand and wonder if you\'ll ever see the sun\nYou close your eyes and hope that this is just imagination\nBut all the while you hear the creature creepin\' up behind\nYou\'re out of time\n\n\'Cause this is thriller, thriller night\nThere ain\'t no second chance against the thing with forty eyes\nYou know it\'s thriller, thriller night\nYou\'re fighting for your life inside a killer, thriller tonight' }
];

const defaultPlaylists = [
    { name: 'Éxitos Pop', songs: [1,2,13,14], cover: albumCovers.pop },
    { name: 'Rock Clásico', songs: [3,4], cover: albumCovers.rock },
    { name: 'Rap', songs: [5,6], cover: albumCovers.rap }
];

// ==================== ESTADO GLOBAL ====================
let state = {
    queue: [...songs],
    currentIndex: -1,
    isPlaying: false,
    isShuffle: false,
    isRepeat: false,
    volume: 0.7,
    currentTime: 0,
    duration: 0,
    history: [],
    favorites: JSON.parse(localStorage.getItem('spotifyFavorites')) || [],
    customPlaylists: JSON.parse(localStorage.getItem('spotifyCustomPlaylists')) || []
};

const audio = document.getElementById('audioPlayer');
audio.volume = state.volume;
let userScrollingLyrics = false;

// ==================== FUNCIONES DEL REPRODUCTOR ====================
function playSong(index) {
    if (state.queue.length === 0) return;
    if (index < 0) index = state.queue.length - 1;
    if (index >= state.queue.length) index = 0;
    state.currentIndex = index;
    const song = state.queue[index];
    state.duration = song.duration;
    state.currentTime = 0;
    audio.src = song.src;
    audio.load();
    audio.play().catch(e => console.log('Reproducción automática bloqueada:', e));
    updatePlayerUI(song);
    state.history = [song, ...state.history.filter(s => s.id !== song.id)].slice(0, 20);
}

function updatePlayerUI(song) {
    document.getElementById('playerAlbumArt').src = song.cover;
    document.getElementById('playerTrackName').textContent = song.title;
    document.getElementById('playerArtistName').textContent = song.artist;
    document.getElementById('timeElapsed').textContent = '0:00';
    document.getElementById('timeDuration').textContent = formatTime(song.duration);
    document.getElementById('progressBarFill').style.width = '0%';
    const liked = state.favorites.some(f => f.id === song.id);
    document.getElementById('playerLikeBtn').classList.toggle('liked', liked);

    if (document.getElementById('nowPlayingOverlay').classList.contains('open')) {
        document.getElementById('nowPlayingCover').src = song.cover;
        document.getElementById('nowPlayingTitle').textContent = song.title;
        document.getElementById('nowPlayingArtist').textContent = song.artist;
        document.getElementById('nowPlayingTimeDuration').textContent = formatTime(song.duration);
        document.getElementById('nowPlayingProgressFill').style.width = '0%';
        document.getElementById('nowPlayingTimeElapsed').textContent = '0:00';
        document.getElementById('npLikeBtn').classList.toggle('liked', liked);
        renderLyrics(song);
    }
}

// ==================== SISTEMA DE LETRAS (LRC) ====================
let lyricsLinesData = [];

async function loadLyricsForSong(song) {
    const container = document.getElementById('lyricsLines');
    if (!container) return;
    const lyricsSrc = song.lyrics;

    // Texto simple (sin marcas de tiempo)
    if (typeof lyricsSrc === 'string' && !lyricsSrc.startsWith('[') && !lyricsSrc.endsWith('.lrc')) {
        const lines = lyricsSrc.split('\n').filter(l => l.trim() !== '');
        lyricsLinesData = lines.map(text => ({ time: -1, text }));
        renderStaticLyrics(lines);
        return;
    }

    // Archivo .lrc
    if (typeof lyricsSrc === 'string' && lyricsSrc.endsWith('.lrc')) {
        try {
            const response = await fetch(lyricsSrc);
            if (!response.ok) throw new Error('No se encontró el archivo LRC');
            const lrcContent = await response.text();
            parseLRC(lrcContent);
        } catch (e) {
            lyricsLinesData = [{ time: -1, text: 'Letra no disponible (error LRC)' }];
            renderStaticLyrics(['Letra no disponible (error LRC)']);
        }
        return;
    }

    // String con marcas LRC (empieza con [)
    if (typeof lyricsSrc === 'string' && lyricsSrc.startsWith('[')) {
        parseLRC(lyricsSrc);
        return;
    }

    // Fallback
    lyricsLinesData = [{ time: -1, text: 'Letra no disponible' }];
    renderStaticLyrics(['Letra no disponible']);
}

function parseLRC(lrcString) {
    const lines = lrcString.split('\n');
    const parsed = [];
    for (const line of lines) {
        const match = line.match(/^\[(\d{2}):(\d{2})\.(\d{2,3})\](.*)/);
        if (match) {
            const minutes = parseInt(match[1]);
            const seconds = parseInt(match[2]);
            const centiseconds = parseInt(match[3]);
            const totalSeconds = minutes * 60 + seconds + centiseconds / (match[3].length === 2 ? 100 : 1000);
            const text = match[4].trim();
            if (text) parsed.push({ time: totalSeconds, text });
        }
    }
    if (parsed.length > 0) {
        lyricsLinesData = parsed;
        renderStaticLyrics(parsed.map(item => item.text));
    } else {
        lyricsLinesData = [{ time: -1, text: 'Formato LRC no válido' }];
        renderStaticLyrics(['Formato LRC no válido']);
    }
}

function renderStaticLyrics(lines) {
    const container = document.getElementById('lyricsLines');
    if (!container) return;
    container.innerHTML = lines.map(line => `<div class="lyrics-line">${line}</div>`).join('');
    document.getElementById('lyricsContainer').scrollTop = 0;
}

function renderLyrics(song) {
    lyricsLinesData = [];
    loadLyricsForSong(song);
}

function updateActiveLyricLine() {
    const overlay = document.getElementById('nowPlayingOverlay');
    if (!overlay.classList.contains('open')) return;
    if (lyricsLinesData.length === 0) return;
    const lines = document.querySelectorAll('.lyrics-line');
    if (lines.length === 0) return;

    // Sin sincronización (texto estático) -> no resaltar
    if (lyricsLinesData[0].time === -1) return;

    const currentTime = audio.currentTime;
    let activeIndex = -1;
    for (let i = 0; i < lyricsLinesData.length; i++) {
        if (currentTime >= lyricsLinesData[i].time) {
            activeIndex = i;
        } else {
            break;
        }
    }
    lines.forEach(line => line.classList.remove('active'));
    if (activeIndex >= 0 && activeIndex < lines.length) {
        lines[activeIndex].classList.add('active');
        if (!userScrollingLyrics) {
            const container = document.getElementById('lyricsContainer');
            const line = lines[activeIndex];
            const containerHeight = container.offsetHeight;
            const lineTop = line.offsetTop;
            const lineHeight = line.offsetHeight;
            container.scrollTop = lineTop - containerHeight / 2 + lineHeight / 2;
        }
    }
}

function togglePlay() {
    if (state.currentIndex === -1 && state.queue.length > 0) {
        playSong(0);
        return;
    }
    if (state.isPlaying) {
        audio.pause();
    } else {
        audio.play().catch(() => {});
    }
}

function updatePlayButton() {
    const btn = document.getElementById('playPauseBtn');
    const npBtn = document.getElementById('npPlayPauseBtn');
    const icon = state.isPlaying 
        ? '<svg viewBox="0 0 24 24" width="28" height="28" fill="#000"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>'
        : '<svg viewBox="0 0 24 24" width="28" height="28" fill="#000"><path d="M8 5v14l11-7z"/></svg>';
    const npIcon = state.isPlaying 
        ? '<svg viewBox="0 0 24 24" width="36" height="36" fill="#000"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>'
        : '<svg viewBox="0 0 24 24" width="36" height="36" fill="#000"><path d="M8 5v14l11-7z"/></svg>';
    btn.innerHTML = icon;
    npBtn.innerHTML = npIcon;
}

audio.addEventListener('loadedmetadata', () => {
    state.duration = audio.duration;
    document.getElementById('timeDuration').textContent = formatTime(audio.duration);
    document.getElementById('nowPlayingTimeDuration').textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
    state.currentTime = audio.currentTime;
    const percent = (audio.currentTime / audio.duration) * 100 || 0;
    document.getElementById('progressBarFill').style.width = percent + '%';
    document.getElementById('timeElapsed').textContent = formatTime(Math.floor(audio.currentTime));
    if (document.getElementById('nowPlayingOverlay').classList.contains('open')) {
        document.getElementById('nowPlayingProgressFill').style.width = percent + '%';
        document.getElementById('nowPlayingTimeElapsed').textContent = formatTime(Math.floor(audio.currentTime));
        updateActiveLyricLine();
    }
});

audio.addEventListener('ended', () => {
    if (state.isRepeat) {
        audio.currentTime = 0;
        audio.play();
    } else {
        nextSong();
    }
});

audio.addEventListener('play', () => {
    state.isPlaying = true;
    updatePlayButton();
});

audio.addEventListener('pause', () => {
    state.isPlaying = false;
    updatePlayButton();
});

function formatTime(sec) {
    if (isNaN(sec)) return '0:00';
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function nextSong() {
    let next = state.currentIndex + 1;
    if (state.isShuffle) next = Math.floor(Math.random() * state.queue.length);
    if (next >= state.queue.length) next = 0;
    playSong(next);
}

function prevSong() {
    let prev = state.currentIndex - 1;
    if (prev < 0) prev = state.queue.length - 1;
    playSong(prev);
}

// ==================== FAVORITOS ====================
function toggleFavorite(songId) {
    const song = songs.find(s => s.id === songId) || state.queue.find(s => s.id === songId);
    if (!song) return;
    const index = state.favorites.findIndex(f => f.id === songId);
    if (index === -1) {
        state.favorites.push(song);
    } else {
        state.favorites.splice(index, 1);
    }
    localStorage.setItem('spotifyFavorites', JSON.stringify(state.favorites));
    if (state.currentIndex !== -1 && state.queue[state.currentIndex].id === songId) {
        document.getElementById('playerLikeBtn').classList.toggle('liked', index === -1);
        document.getElementById('npLikeBtn').classList.toggle('liked', index === -1);
    }
    if (document.getElementById('favoritesPage').classList.contains('active')) renderFavorites();
}

// ==================== PLAYLISTS ====================
function createPlaylist(name) {
    if (!name.trim()) return;
    state.customPlaylists.push({ name: name.trim(), songs: [], cover: albumCovers.default });
    localStorage.setItem('spotifyCustomPlaylists', JSON.stringify(state.customPlaylists));
    renderSidebarPlaylists();
}

function deletePlaylist(name) {
    state.customPlaylists = state.customPlaylists.filter(p => p.name !== name);
    localStorage.setItem('spotifyCustomPlaylists', JSON.stringify(state.customPlaylists));
    renderSidebarPlaylists();
}

function addToPlaylist(playlistName, songId) {
    const playlist = [...defaultPlaylists, ...state.customPlaylists].find(p => p.name === playlistName);
    if (!playlist) return;
    if (!playlist.songs.includes(songId)) {
        playlist.songs.push(songId);
        if (!defaultPlaylists.includes(playlist)) {
            localStorage.setItem('spotifyCustomPlaylists', JSON.stringify(state.customPlaylists));
        }
    }
}

function removeFromPlaylist(playlistName, songId) {
    const playlist = state.customPlaylists.find(p => p.name === playlistName);
    if (!playlist) return;
    playlist.songs = playlist.songs.filter(id => id !== songId);
    localStorage.setItem('spotifyCustomPlaylists', JSON.stringify(state.customPlaylists));
}

// ==================== INTERFAZ ====================
function navigateTo(pageName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageName + 'Page');
    if (target) target.classList.add('active');
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-page="${pageName}"]`);
    if (navItem) navItem.classList.add('active');
    if (pageName === 'library') renderLibrary();
    if (pageName === 'favorites') renderFavorites();
}

function renderHome() {
    renderQuickAccess();
    renderSection('trendingRow', songs.slice(0, 6));
    renderSection('recommendedRow', songs.slice(8, 14));
}

function renderQuickAccess() {
    const grid = document.getElementById('quickAccessGrid');
    const items = [...defaultPlaylists, ...state.customPlaylists].slice(0, 6);
    grid.innerHTML = items.map(pl => `
        <div class="quick-access-card" data-playlist="${pl.name}">
            <img src="${pl.cover}" alt=""><span>${pl.name}</span>
        </div>`).join('');
    grid.querySelectorAll('.quick-access-card').forEach(card => {
        card.addEventListener('click', () => {
            const pl = [...defaultPlaylists, ...state.customPlaylists].find(p => p.name === card.dataset.playlist);
            if (pl) {
                state.queue = pl.songs.map(id => songs.find(s => s.id === id)).filter(Boolean);
                playSong(0);
            }
        });
    });
}

function renderSection(containerId, songList) {
    const container = document.getElementById(containerId);
    container.innerHTML = songList.map(song => `
        <div class="card" data-song-id="${song.id}">
            <div class="card-img"><img src="${song.cover}" alt=""><div class="card-play-btn"><svg viewBox="0 0 24 24" width="22" height="22" fill="#000"><path d="M8 5v14l11-7z"/></svg></div></div>
            <div class="card-title">${song.title}</div>
            <div class="card-subtitle">${song.artist}</div>
        </div>`).join('');
    container.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.songId);
            const index = state.queue.findIndex(s => s.id === id);
            if (index !== -1) playSong(index);
            else {
                state.queue = [...state.queue, songs.find(s => s.id === id)];
                playSong(state.queue.length - 1);
            }
        });
        card.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            showContextMenu(e, parseInt(card.dataset.songId));
        });
    });
}

function renderLibrary() {
    const grid = document.getElementById('libraryGrid');
    const all = [...defaultPlaylists, ...state.customPlaylists];
    grid.innerHTML = all.map(pl => `
        <div class="card" data-playlist="${pl.name}">
            <div class="card-img"><img src="${pl.cover}" alt=""><div class="card-play-btn"><svg viewBox="0 0 24 24" width="22" height="22" fill="#000"><path d="M8 5v14l11-7z"/></svg></div></div>
            <div class="card-title">${pl.name}</div>
            <div class="card-subtitle">${pl.songs.length} canciones</div>
        </div>`).join('');
    grid.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
            const pl = all.find(p => p.name === card.dataset.playlist);
            if (pl) {
                state.queue = pl.songs.map(id => songs.find(s => s.id === id)).filter(Boolean);
                playSong(0);
            }
        });
    });
}

function renderFavorites() {
    const list = document.getElementById('favoritesList');
    document.getElementById('favoritesCount').textContent = `${state.favorites.length} canciones`;
    list.innerHTML = state.favorites.map(song => `
        <div class="track-row" data-song-id="${song.id}">
            <img src="${song.cover}" alt=""><div class="track-info"><div class="track-name">${song.title}</div><div class="track-artist">${song.artist}</div></div>
        </div>`).join('');
    list.querySelectorAll('.track-row').forEach(row => {
        row.addEventListener('click', () => {
            const id = parseInt(row.dataset.songId);
            const index = state.queue.findIndex(s => s.id === id);
            if (index !== -1) playSong(index);
            else {
                state.queue = [...state.queue, songs.find(s => s.id === id)];
                playSong(state.queue.length - 1);
            }
        });
    });
}

function renderSidebarPlaylists() {
    const container = document.getElementById('sidebarPlaylistList');
    const all = [...defaultPlaylists, ...state.customPlaylists];
    container.innerHTML = all.map(pl => `<div class="sidebar-playlist-item" data-playlist="${pl.name}">${pl.name}</div>`).join('');
    container.querySelectorAll('.sidebar-playlist-item').forEach(item => {
        item.addEventListener('click', () => {
            const pl = all.find(p => p.name === item.dataset.playlist);
            if (pl) {
                state.queue = pl.songs.map(id => songs.find(s => s.id === id)).filter(Boolean);
                playSong(0);
            }
        });
    });
}

function showContextMenu(e, songId) {
    const menu = document.getElementById('contextMenu');
    menu.style.display = 'block';
    menu.style.left = e.clientX + 'px';
    menu.style.top = e.clientY + 'px';
    menu.dataset.songId = songId;
    const favItem = menu.querySelector('[data-action="add-to-favorites"]');
    const isFav = state.favorites.some(f => f.id === songId);
    favItem.textContent = isFav ? '💔 Quitar de favoritos' : '❤️ Agregar a favoritos';
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.context-menu')) {
        document.getElementById('contextMenu').style.display = 'none';
    }
});

document.getElementById('contextMenu').addEventListener('click', (e) => {
    const action = e.target.dataset.action;
    const songId = parseInt(document.getElementById('contextMenu').dataset.songId);
    if (action === 'add-to-favorites') toggleFavorite(songId);
    if (action === 'add-to-playlist') {
        const playlistName = prompt('Nombre de la playlist:');
        if (playlistName) {
            let pl = state.customPlaylists.find(p => p.name === playlistName);
            if (!pl) {
                createPlaylist(playlistName);
            }
            addToPlaylist(playlistName, songId);
        }
    }
    document.getElementById('contextMenu').style.display = 'none';
});

// ==================== EVENT LISTENERS ====================
document.getElementById('playPauseBtn').addEventListener('click', togglePlay);
document.getElementById('nextBtn').addEventListener('click', nextSong);
document.getElementById('prevBtn').addEventListener('click', prevSong);
document.getElementById('shuffleBtn').addEventListener('click', () => {
    state.isShuffle = !state.isShuffle;
    document.getElementById('shuffleBtn').classList.toggle('active', state.isShuffle);
    document.getElementById('npShuffleBtn').classList.toggle('active', state.isShuffle);
});
document.getElementById('repeatBtn').addEventListener('click', () => {
    state.isRepeat = !state.isRepeat;
    document.getElementById('repeatBtn').classList.toggle('active', state.isRepeat);
    document.getElementById('npRepeatBtn').classList.toggle('active', state.isRepeat);
});
document.getElementById('playerLikeBtn').addEventListener('click', () => {
    if (state.currentIndex !== -1) toggleFavorite(state.queue[state.currentIndex].id);
});
document.getElementById('progressBarWrapper').addEventListener('click', (e) => {
    const rect = e.target.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    if (audio.duration) {
        audio.currentTime = percent * audio.duration;
    }
});
document.getElementById('volumeSlider').addEventListener('input', (e) => {
    state.volume = e.target.value / 100;
    audio.volume = state.volume;
});
document.getElementById('queueBtn').addEventListener('click', () => {
    document.getElementById('queuePanel').classList.toggle('open');
    renderQueue();
});
document.getElementById('queueClose').addEventListener('click', () => {
    document.getElementById('queuePanel').classList.remove('open');
});

function renderQueue() {
    const list = document.getElementById('queueList');
    list.innerHTML = state.queue.map((song, idx) => `
        <div class="track-row ${idx === state.currentIndex ? 'active' : ''}" data-index="${idx}">
            <img src="${song.cover}" alt=""><div class="track-info"><div class="track-name">${song.title}</div><div class="track-artist">${song.artist}</div></div>
        </div>`).join('');
    list.querySelectorAll('.track-row').forEach(row => {
        row.addEventListener('click', () => playSong(parseInt(row.dataset.index)));
    });
}

document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const results = songs.filter(s => s.title.toLowerCase().includes(term) || s.artist.toLowerCase().includes(term));
    const container = document.getElementById('searchResults');
    container.innerHTML = results.map(song => `
        <div class="track-row" data-song-id="${song.id}">
            <img src="${song.cover}" alt=""><div class="track-info"><div class="track-name">${song.title}</div><div class="track-artist">${song.artist}</div></div>
        </div>`).join('');
    container.querySelectorAll('.track-row').forEach(row => {
        row.addEventListener('click', () => {
            const id = parseInt(row.dataset.songId);
            const index = state.queue.findIndex(s => s.id === id);
            if (index !== -1) playSong(index);
            else {
                state.queue.push(songs.find(s => s.id === id));
                playSong(state.queue.length - 1);
            }
        });
    });
});

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => navigateTo(item.dataset.page));
});
document.querySelector('.liked-songs-btn').addEventListener('click', () => navigateTo('favorites'));
document.getElementById('createPlaylistBtn').addEventListener('click', () => {
    const name = prompt('Nombre de la playlist:');
    if (name) createPlaylist(name);
});

// ==================== NOW PLAYING OVERLAY ====================
const overlay = document.getElementById('nowPlayingOverlay');
const overlayProgressWrapper = document.getElementById('nowPlayingProgressWrapper');

function openNowPlaying() {
    if (state.currentIndex === -1) return;
    const song = state.queue[state.currentIndex];
    document.getElementById('nowPlayingCover').src = song.cover;
    document.getElementById('nowPlayingTitle').textContent = song.title;
    document.getElementById('nowPlayingArtist').textContent = song.artist;
    document.getElementById('nowPlayingTimeDuration').textContent = formatTime(audio.duration || song.duration);
    document.getElementById('nowPlayingProgressFill').style.width = (audio.currentTime / audio.duration) * 100 + '%';
    document.getElementById('nowPlayingTimeElapsed').textContent = formatTime(audio.currentTime);
    document.getElementById('npLikeBtn').classList.toggle('liked', state.favorites.some(f => f.id === song.id));
    document.getElementById('npShuffleBtn').classList.toggle('active', state.isShuffle);
    document.getElementById('npRepeatBtn').classList.toggle('active', state.isRepeat);
    renderLyrics(song);
    overlay.classList.add('open');
}

function closeNowPlaying() {
    overlay.classList.remove('open');
}

document.getElementById('playerAlbumArt').addEventListener('click', openNowPlaying);
document.getElementById('nowPlayingClose').addEventListener('click', closeNowPlaying);
document.getElementById('npPlayPauseBtn').addEventListener('click', togglePlay);
document.getElementById('npNextBtn').addEventListener('click', nextSong);
document.getElementById('npPrevBtn').addEventListener('click', prevSong);
document.getElementById('npShuffleBtn').addEventListener('click', () => {
    state.isShuffle = !state.isShuffle;
    document.getElementById('shuffleBtn').classList.toggle('active', state.isShuffle);
    document.getElementById('npShuffleBtn').classList.toggle('active', state.isShuffle);
});
document.getElementById('npRepeatBtn').addEventListener('click', () => {
    state.isRepeat = !state.isRepeat;
    document.getElementById('repeatBtn').classList.toggle('active', state.isRepeat);
    document.getElementById('npRepeatBtn').classList.toggle('active', state.isRepeat);
});
document.getElementById('npLikeBtn').addEventListener('click', () => {
    if (state.currentIndex !== -1) toggleFavorite(state.queue[state.currentIndex].id);
});

overlayProgressWrapper.addEventListener('click', (e) => {
    const rect = overlayProgressWrapper.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    if (audio.duration) {
        audio.currentTime = percent * audio.duration;
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
        closeNowPlaying();
    }
});

// ==================== DETECTAR SCROLL MANUAL EN LETRAS ====================
const lyricsContainer = document.getElementById('lyricsContainer');
if (lyricsContainer) {
    lyricsContainer.addEventListener('scroll', () => {
        userScrollingLyrics = true;
        clearTimeout(window.lyricsScrollTimeout);
        window.lyricsScrollTimeout = setTimeout(() => {
            userScrollingLyrics = false;
        }, 2000);
    });
}

// Inicialización
renderHome();
renderSidebarPlaylists();