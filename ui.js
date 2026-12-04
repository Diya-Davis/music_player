const r = require("raylib");
const config = require("./config");

const drawTitle = () => {
    r.DrawText("MUSIC PLAYER", 100, 100, 50, config.color.amber);
    r.DrawText(
        "Your personal music space",
        100,
        150,
        20,
        config.color.offWhite,
    );
};

const drawSelection = (index) => {
    const { musicStates, color } = config;
    if (index === musicStates.selectedIndex) {
        r.DrawRectangleLines(
            730,
            160 + (index - musicStates.playlistStartIndex) * 70,
            280,
            60,
            color.amber,
        );
    }
};

const drawPlaylist = () => {
    const { songs, musicStates, color } = config;
    const maxTracks = 6;
    const playlist = {
        x: 680,
        y: 120,
        width: 350,
        height: 460,
        color: config.color.offWhite,
    };

    r.DrawRectangleRec(playlist, playlist.color);
    r.DrawText("Playlist", playlist.x, playlist.y - 40, 30, color.amber);

    songs
        .slice(
            musicStates.playlistStartIndex,
            musicStates.playlistStartIndex + maxTracks,
        )
        .forEach((song, index) => {
            const actualIndex = musicStates.playlistStartIndex + index;

            drawSelection(actualIndex);

            r.DrawText(song.name, 750, 170 + index * 70, 20, r.BLACK);
            r.DrawText(song.artist, 750, 195 + index * 70, 15, r.GRAY);
        });
};

const drawMusicImage = (musicImage) => {
    const image = {
        x: 190,
        y: 250,
        width: 300,
        height: 300,
        color: config.color.offWhite,
    };
    r.DrawRectangleRec(image, image.color);
    r.DrawTextureEx(musicImage, image, 0, 1, r.WHITE);
};

const drawVolumeBar = () => {
    const { volumeBar, color, musicStates } = config;
    r.DrawRectangleRec(volumeBar, volumeBar.color);
    r.DrawRectangle(
        volumeBar.x,
        volumeBar.y + volumeBar.height - volumeBar.height * musicStates.volume,
        volumeBar.width,
        volumeBar.height * musicStates.volume,
        color.amber,
    );
    r.DrawText("Volume", 50, 570, 20, color.amber);
};

const drawProgressBar = () => {
    const { progressBar, color, musicStates } = config;
    const played = r.GetMusicTimePlayed(musicStates.currentMusic);
    const total = r.GetMusicTimeLength(musicStates.currentMusic);
    const progress = total > 0 ? played / total : 0;
    r.DrawRectangleRec(progressBar, progressBar.color);
    r.DrawRectangle(
        progressBar.x,
        progressBar.y,
        progressBar.width * progress,
        progressBar.height,
        color.amber,
    );
};

const drawPause = () => {
    const { circle, icon, musicStates } = config;
    const symbol = musicStates.isPaused ? "|>" : "||";
    r.DrawCircle(circle.x, circle.y, circle.radius, circle.color);
    r.DrawText(symbol, icon.x, icon.y, icon.size, icon.color);
};

const drawTrackNavigators = () => {
    const { rightTrack, leftTrack } = config;
    r.DrawText(
        leftTrack.symbol,
        leftTrack.x,
        leftTrack.y,
        leftTrack.size,
        leftTrack.color,
    );
    r.DrawText(
        rightTrack.symbol,
        rightTrack.x,
        rightTrack.y,
        rightTrack.size,
        rightTrack.color,
    );
};

const drawInstructions = () => {
    r.DrawText("[space] - Pause / Play", 50, 700, 20, config.color.amber);
    r.DrawText("[+  -] - Volume", 50, 740, 20, config.color.amber);
    r.DrawText(
        "[ Up  or Down arrow ] - Playlist Navigation",
        350,
        700,
        20,
        config.color.amber,
    );
    r.DrawText(
        "[ Right and Left arrow ] - Next and previous Tracks ",
        350,
        740,
        20,
        config.color.amber,
    );
};

const drawUI = (image) => {
    drawTitle();
    drawPlaylist();
    drawMusicImage(image);
    drawPause();
    drawProgressBar();
    drawTrackNavigators();
    drawVolumeBar();
    drawInstructions();
};

module.exports = {
    drawUI,
};
