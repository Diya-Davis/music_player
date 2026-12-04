const r = require("raylib");
const { songs, musicStates, inputs } = require("./config");

const loadTrack = (index) => {
    if (musicStates.currentMusic !== null) {
        r.StopMusicStream(musicStates.currentMusic);
        r.UnloadMusicStream(musicStates.currentMusic);
    }
    musicStates.currentIndex = index;
    musicStates.currentMusic = r.LoadMusicStream(songs[index].source);
    r.SetMusicVolume(musicStates.currentMusic, musicStates.volume);
    r.PlayMusicStream(musicStates.currentMusic);
    musicStates.isPaused = false;
};

function pauseResume() {
    if (musicStates.isPaused) {
        r.ResumeMusicStream(musicStates.currentMusic);
        musicStates.isPaused = false;
        return;
    }
    r.PauseMusicStream(musicStates.currentMusic);
    musicStates.isPaused = true;
}

function nextTrack() {
    const nextIndex = (musicStates.currentIndex + 1) % songs.length;
    loadTrack(nextIndex);
}

function previousTrack() {
    const previousIndex =
        (musicStates.currentIndex - 1 + songs.length) % songs.length;
    loadTrack(previousIndex);
}

function changeVolume(amount) {
    musicStates.volume += amount;
    if (musicStates.volume > 1) musicStates.volume = 1;
    if (musicStates.volume < 0) musicStates.volume = 0;
    r.SetMusicVolume(musicStates.currentMusic, musicStates.volume);
}

function updateMusic() {
    r.UpdateMusicStream(musicStates.currentMusic);
    const played = r.GetMusicTimePlayed(musicStates.currentMusic);
    const total = r.GetMusicTimeLength(musicStates.currentMusic);
    //!musicStates.isPaused &&
    if (total > 0 && played >= total) {
        nextTrack();
    }
}

const handleInputs = () => {
    if (r.IsKeyPressed(inputs.volume_up)) {
        changeVolume(0.1);
        return;
    }
    if (r.IsKeyPressed(inputs.volume_down)) {
        changeVolume(-0.1);
        return;
    }
    if (r.IsKeyPressed(inputs.pausePlay)) {
        pauseResume();
        return;
    }
    if (r.IsKeyPressed(inputs.next_track)) {
        nextTrack();
        return;
    }
    if (r.IsKeyPressed(inputs.previous_track)) {
        previousTrack();
        return;
    }
};

module.exports = {
    loadTrack,
    pauseResume,
    updateMusic,
    handleInputs,
};
