const r = require("raylib");

const screen = {
    width: 1080,
    height: 800,
    fps: 60,
    title: "Music_Player",
};

const color = {
    bg: { r: 17, g: 19, b: 24, a: 255 },
    amber: { r: 245, g: 158, b: 11, a: 180 },
    offWhite: { r: 244, g: 244, b: 245, a: 255 },
};

const songs = [
    {
        name: "Yeshanagula",
        artist: "Anirudh Ravichandran",
        source: "songs/track0.mp3",
    },
    {
        name: "Kakka malayile",
        artist: "M jayachandran",
        source: "songs/track1.mp3",
    },
    {
        name: "Ishq Hai",
        artist: "Anurag Saikai",
        source: "songs/track10.mp3",
    },
    {
        name: "Illuminati",
        artist: "Sushin shyam",
        source: "songs/track11.mp3",
    },
    {
        name: "Ghar more pardesia",
        artist: "pritam",
        source: "songs/track12.mp3",
    },
    {
        name: "Rathinamo",
        artist: "Saurav",
        source: "songs/track13.mp3",
    },
    {
        name: "Rockankuthu",
        artist: "Anirudh Ravichandran",
        source: "songs/track2.mp3",
    },
    {
        name: "Konte chooputho",
        artist: "Bellu raj , deepa",
        source: "songs/track3.mp3",
    },

    {
        name: "Nuvvunte chaley",
        artist: "Anirudh Ravichandran",
        source: "songs/track4.mp3",
    },
    {
        name: "Hey akhil",
        artist: "Anup rubens",
        source: "songs/track5.mp3",
    },
    {
        name: "Gaali vaaluga",
        artist: "Anirudh Ravichandran",
        source: "songs/track6.mp3",
    },
    {
        name: "Daavudi",
        artist: "Anirudh Ravichandran",
        source: "songs/track7.mp3",
    },
    {
        name: "Yentha sakkaga vunnave",
        artist: "Devi sree prasadh",
        source: "songs/track8.mp3",
    },
    {
        name: "Aaya sher",
        artist: "Anirudh Ravichandran",
        source: "songs/track9.mp3",
    },
];

const musicStates = {
    currentMusic: null,
    currentIndex: 0,
    isPaused: false,
    volume: 1,
    selectedIndex: 0,
    playlistStartIndex: 0,
};

const inputs = {
    volume_up: r.KEY_EQUAL,
    volume_down: r.KEY_MINUS,
    next_track: r.KEY_RIGHT,
    previous_track: r.KEY_LEFT,
    pausePlay: r.KEY_SPACE,
    selectMusic: r.KEY_ENTER,
    previous_selection: r.KEY_UP,
    next_selection: r.KEY_DOWN,
};

const volumeBar = {
    x: 70,
    y: 250,
    width: 20,
    height: 300,
    color: r.WHITE,
};

const progressBar = {
    x: 190,
    y: 600,
    width: 700,
    height: 20,
    color: r.WHITE,
};

const circle = {
    x: screen.width / 2,
    y: 650,
    radius: 20,
    color: r.WHITE,
};

const icon = {
    x: 535,
    y: 635,
    size: 30,
    color: color.amber,
};

const leftTrack = {
    symbol: "<<",
    x: 465,
    y: 627,
    size: 50,
    color: color.amber,
};

const rightTrack = {
    symbol: ">>",
    x: 578,
    y: 627,
    size: 50,
    color: color.amber,
};

module.exports = {
    screen,
    color,
    songs,
    musicStates,
    inputs,
    volumeBar,
    progressBar,
    circle,
    rightTrack,
    leftTrack,
    icon,
};
