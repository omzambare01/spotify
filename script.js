document.addEventListener('DOMContentLoaded', function() {
    console.log("welcome to spotify");

    let songs = [
        {songName: "Warriyo - Mortals [NCS Release]", filePath: "songs/1.mp3", coverPath: "covers/1.jpg"},
        {songName: "Cielo - Huma-Huma", filePath: "songs/2.mp3", coverPath: "covers/2.jpg"},
        {songName: "DEAF KEV - Invincible [NCS Release]-320k", filePath: "songs/3.mp3", coverPath: "covers/3.jpg"},
        {songName: "Different Heaven & EH!DE - My Heart [NCS Release]", filePath: "songs/4.mp3", coverPath: "covers/4.jpg"},
        {songName: "Janji-Heroes-Tonight-feat-Johnning-NCS-Release", filePath: "songs/5.mp3", coverPath: "covers/5.jpg"},
        {songName: "Rabba - Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/6.jpg"},
        {songName: "Sakhiyaan - Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/7.jpg"},
        {songName: "Bhula Dena - Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/8.jpg"},
        {songName: "Tumhari Kasam - Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/9.jpg"},
        {songName: "Na Jaana - Salam-e-Ishq", filePath: "songs/4.mp3", coverPath: "covers/10.jpg"},
    ];

    // DOM elements
    const songItemContainer = document.getElementById('songItemContainer');
    const masterPlay = document.getElementById('masterPlay');
    const myProgressBar = document.getElementById('myProgressBar');
    const masterSongName = document.getElementById('masterSongName');
    const gif = document.getElementById('gif');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');

    let audioElement = new Audio(songs[0].filePath);
    let songIndex = 0;

    // Dynamically generate song list
    songItemContainer.innerHTML = songs.map((song, i) => `
        <div class="songItem">
            <img src="${song.coverPath}">
            <span class="songName">${song.songName}</span>
            <span class="songlistplay">
                <span class="timestamp">05:34 
                    <i class="far songItemPlay fa-play-circle" data-index="${i}"></i>
                </span>
            </span>
        </div>
    `).join('');

    // Get all play buttons
    let songItemPlayBtns = Array.from(document.getElementsByClassName('songItemPlay'));

    // Utility to reset all play buttons
    function makeAllPlays() {
        songItemPlayBtns.forEach(btn => {
            btn.classList.remove('fa-pause-circle');
            btn.classList.add('fa-play-circle');
        });
    }

    // Play selected song
    function playSong(idx) {
        songIndex = idx;
        audioElement.src = songs[songIndex].filePath;
        audioElement.currentTime = 0;
        audioElement.play();
        masterSongName.innerText = songs[songIndex].songName;
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        makeAllPlays();
        songItemPlayBtns[songIndex].classList.remove('fa-play-circle');
        songItemPlayBtns[songIndex].classList.add('fa-pause-circle');
    }

    // Pause song
    function pauseSong() {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
        gif.style.opacity = 0;
        makeAllPlays();
    }

    // Master play/pause button
    masterPlay.addEventListener('click', () => {
        if(audioElement.paused || audioElement.currentTime <= 0){
            playSong(songIndex);
        } else {
            pauseSong();
        }
    });

    // Song item play buttons
    songItemPlayBtns.forEach((btn, i) => {
        btn.addEventListener('click', () => {
            if(songIndex === i && !audioElement.paused) {
                pauseSong();
            } else {
                playSong(i);
            }
        });
    });

    // Progress bar update
    audioElement.addEventListener('timeupdate', () => {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100) || 0;
        myProgressBar.value = progress;
    });

    // Seek bar
    myProgressBar.addEventListener('input', () => {
        audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
    });

    // When song ends, reset play buttons
    audioElement.addEventListener('ended', () => {
        pauseSong();
    });

    // Next/Prev buttons
    nextBtn.addEventListener('click', () => {
        let next = (songIndex + 1) % songs.length;
        playSong(next);
    });
    prevBtn.addEventListener('click', () => {
        let prev = (songIndex - 1 + songs.length) % songs.length;
        playSong(prev);
    });

    // Set initial song info
    masterSongName.innerText = songs[0].songName;
    gif.style.opacity = 0;
});