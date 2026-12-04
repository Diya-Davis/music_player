const r = require("raylib");
const config = require("./config");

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
    const { circle, icon } = config;
    const symbol = "|>";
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

const drawUI = () => {
    drawPause();
    drawProgressBar();
    drawTrackNavigators();
    drawVolumeBar();
};

module.exports = {
    drawUI,
};
