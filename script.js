const video = document.querySelector(".viewer");

const toggle = document.querySelector(".toggle");

const progress = document.querySelector(".progress");
const progressFilled = document.querySelector(".progress__filled");

const volume = document.querySelector(".volume");

const playbackSpeed = document.querySelector(".playbackSpeed");

const rewind = document.querySelector(".rewind");

const skip = document.querySelector(".skip");


// PLAY / PAUSE
function togglePlay() {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}


// Change button symbol
function updateButton() {
    toggle.innerText = video.paused ? "►" : "❚ ❚";
}


// UPDATE PROGRESS BAR
function updateProgress() {
    const percent = (video.currentTime / video.duration) * 100;

    progressFilled.style.width = `${percent}%`;
}


// CHANGE VIDEO POSITION
function scrub(e) {
    const scrubTime =
        (e.offsetX / progress.offsetWidth) * video.duration;

    video.currentTime = scrubTime;
}


// VOLUME
function handleVolume() {
    video.volume = volume.value;
}


// PLAYBACK SPEED
function handleSpeed() {
    video.playbackRate = playbackSpeed.value;
}


// REWIND 10 SECONDS
function rewindVideo() {
    video.currentTime -= 10;
}


// FORWARD 25 SECONDS
function skipVideo() {
    video.currentTime += 25;
}


// EVENT LISTENERS

toggle.addEventListener("click", togglePlay);

video.addEventListener("play", updateButton);
video.addEventListener("pause", updateButton);

video.addEventListener("timeupdate", updateProgress);

progress.addEventListener("click", scrub);

volume.addEventListener("input", handleVolume);

playbackSpeed.addEventListener("input", handleSpeed);

rewind.addEventListener("click", rewindVideo);

skip.addEventListener("click", skipVideo);