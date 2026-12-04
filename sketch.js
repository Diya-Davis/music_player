const r = require("raylib");
const windowWidth = 600;
const windowHeight = 600;

function setup() {
    r.InitWindow(windowWidth, windowHeight, "Snake Game");
    r.SetTargetFPS(6);
}

function running() {
    return !r.WindowShouldClose();
}

function draw() {}

function update() {}

function teardown() {
    r.CloseWindow();
}

module.exports = {
    setup,
    running,
    draw,
    teardown,
    update,
};
