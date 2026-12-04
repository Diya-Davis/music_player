const r = require("raylib");
const config = require("./config");
const { updateMusic } = require("./music");
const { loadTrack } = require("./music");
const { handleInputs } = require("./music");
const setup = () => {
    const { screen } = config;
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.InitAudioDevice();
    r.SetTargetFPS(screen.fps);
    loadTrack(0);
};

const running = () => {
    return !r.WindowShouldClose();
};

const drawVolumeBar = () => {
    const { volumeBar, color } = config;
    r.DrawRectangleRec(volumeBar, volumeBar.color);
    r.DrawText("Volume", 50, 570, 20, color.amber);
};

const drawProgressBar = () => {
    const { progressBar } = config;
    r.DrawRectangleRec(progressBar, progressBar.color);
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

const draw = () => {
    const { color } = config;
    r.BeginDrawing();
    r.ClearBackground(color.bg);
    drawProgressBar();
    drawPause();
    drawTrackNavigators();
    drawVolumeBar();
    r.EndDrawing();
};

const update = () => {
    handleInputs();
    updateMusic();
};

const teardown = () => {
    r.CloseWindow();
};

module.exports = {
    setup,
    running,
    draw,
    teardown,
    update,
};
