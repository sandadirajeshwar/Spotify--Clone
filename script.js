console.log("Welcome to the Spotify");
// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let songs = [
    {songName: "Warriyo - Mortals [NCS Release]", filePath: "2.mp3", coverPath: "1.jpg"},
    {songName: "Cielo - Huma-Huma", filePath: "3.mp3", coverPath: "6.jpg"},
    {songName: "DEAF KEV - Invincible", filePath: "4.mp3", coverPath: "1.jpg"},
    {songName: "Six Days", filePath: "5.mp3", coverPath: "5.jpg"},
    {songName: "7 Years Old", filePath: "6.mp3", coverPath: "6.jpg"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "7.mp3", coverPath: "5.jpg"},
    {songName: "Perfect", filePath: "8.mp3", coverPath: "6.jpg"},
]

// Update song items
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;

});

// Handle play/pause click
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.replace('fa-play-circle', 'fa-pause-circle');

        // Reset all song icons to play first
        Array.from(document.getElementsByClassName('songPlay')).forEach((el) => {
            el.classList.replace('fa-pause-circle', 'fa-play-circle');
        });

        // Set the currently playing song's icon to pause
        if (songIndex != null) {
            const activeSong = document.getElementById(songIndex.toString());
            if (activeSong) {
                activeSong.classList.replace('fa-play-circle', 'fa-pause-circle');
            }
        }
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.replace('fa-pause-circle', 'fa-play-circle');
        // Set all song icons to play
        Array.from(document.getElementsByClassName('songPlay')).forEach((el) => {
            el.classList.replace('fa-pause-circle', 'fa-play-circle');
        });
        gif.style.opacity = 0;
    }
});


// Listen to Events
audioElement.addEventListener('timeupdate', () =>{
    console.log('timeupdate');
    // Update Seekbar
    let progress = (audioElement.currentTime/audioElement.duration)*100;
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('change', () =>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})

makeAllPlays = () =>{
    Array.from(document.getElementsByClassName('songPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}

Array.from(document.getElementsByClassName('songPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        const newSongIndex = parseInt(e.target.id);

        if (songIndex !== newSongIndex) {
            songIndex = newSongIndex;
            audioElement.src = `${songIndex+2}.mp3`;
            audioElement.play();
            makeAllPlays();
            e.target.classList.remove('fa-play-circle');
            e.target.classList.add('fa-pause-circle');
            gif.style.opacity = 1;
            masterPlay.classList.remove('fa-play-circle');
            masterPlay.classList.add('fa-pause-circle');
        } else {
            if (audioElement.paused) {
                audioElement.play();
                e.target.classList.remove('fa-play-circle');
                e.target.classList.add('fa-pause-circle');
                gif.style.opacity = 1;
                masterPlay.classList.remove('fa-play-circle');
                masterPlay.classList.add('fa-pause-circle');
            } else {
                audioElement.pause();
                e.target.classList.remove('fa-pause-circle');
                e.target.classList.add('fa-play-circle');
                gif.style.opacity = 0;
                masterPlay.classList.remove('fa-pause-circle');
                masterPlay.classList.add('fa-play-circle');
            }
        }
    });
});

document.getElementById("next").addEventListener("click", () =>{
    if(songIndex >= 7){
        songIndex = 0;
    }else{
        songIndex += 1;
    }
    audioElement.src = `${songIndex+2}.mp3`;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
})

document.getElementById("previous").addEventListener("click", () =>{
    if(songIndex < 0){
        songIndex = 0;
    }else{
        songIndex -= 1;
    }
    audioElement.src = `${songIndex+2}.mp3`;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
})