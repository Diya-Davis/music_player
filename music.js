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

const pauseResume = () => {
    if (musicStates.isPaused) {
        r.ResumeMusicStream(musicStates.currentMusic);
        musicStates.isPaused = false;
        return;
    }
    r.PauseMusicStream(musicStates.currentMusic);
    musicStates.isPaused = true;
};

const nextTrack = () => {
    const nextIndex = (musicStates.currentIndex + 1) % songs.length;
    loadTrack(nextIndex);
};

const previousTrack = () => {
    const previousIndex =
        (musicStates.currentIndex - 1 + songs.length) % songs.length;
    loadTrack(previousIndex);
};

const changeVolume = (amount) => {
    musicStates.volume += amount;
    if (musicStates.volume > 1) musicStates.volume = 1;
    if (musicStates.volume < 0) musicStates.volume = 0;
    r.SetMusicVolume(musicStates.currentMusic, musicStates.volume);
};

const updateMusic = () => {
    r.UpdateMusicStream(musicStates.currentMusic);
    const played = r.GetMusicTimePlayed(musicStates.currentMusic);
    const total = r.GetMusicTimeLength(musicStates.currentMusic);
    if (total > 0 && played >= total) {
        nextTrack();
    }
};

function moveSelectionUp() {
    if (inputs.previous_selection && musicStates.selectedIndex > 0) {
        musicStates.selectedIndex--;

        if (musicStates.selectedIndex < musicStates.playlistStartIndex) {
            musicStates.playlistStartIndex--;
        }
    }
}

function moveSelectionDown() {
    if (inputs.next_selection && musicStates.selectedIndex < songs.length - 1) {
        musicStates.selectedIndex++;

        if (musicStates.selectedIndex >= musicStates.playlistStartIndex + 5) {
            musicStates.playlistStartIndex++;
        }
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
    if (r.IsKeyPressed(inputs.next_selection)) {
        moveSelectionDown();
    }
    if (r.IsKeyPressed(inputs.previous_selection)) {
        moveSelectionUp();
    }
    console.log(musicStates.selectedIndex);
    if (r.IsKeyPressed(inputs.selectMusic)) {
        loadTrack(musicStates.selectedIndex);
    }
};

module.exports = {
    loadTrack,
    pauseResume,
    updateMusic,
    handleInputs,
};
