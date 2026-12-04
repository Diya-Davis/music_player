const r = require("raylib");
const { screen, color } = require("./config");
const setup = () => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.fps);
};

const running = () => {
    return !r.WindowShouldClose();
};

const draw = () => {
    r.BeginDrawing();
    r.ClearBackground(color.bg);
    r.EndDrawing();
};

const update = () => {};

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
