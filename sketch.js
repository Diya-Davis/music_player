const r = require("raylib");
const config = require("./config");
const { updateMusic } = require("./music");
const { loadTrack } = require("./music");
const { handleInputs } = require("./music");
const { drawUI } = require("./ui");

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

const draw = () => {
    const musicImage = r.LoadTexture("songs/music.png");
    const { color } = config;
    r.BeginDrawing();
    r.ClearBackground(color.bg);
    drawUI(musicImage);
    r.EndDrawing();
};

const update = () => {
    handleInputs();
    updateMusic();
    if (r.IsKeyPressed(r.KEY_A)) {
        r.TakeScreenshot("screen2.png");
    }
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
