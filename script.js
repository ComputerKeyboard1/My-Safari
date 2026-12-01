
// Variables
var currentSound;
var discoveredAnimals = [];
var musicOn = false;

var animals = ["lion", "elephant", "giraffe", "zebra",
               "leopard", "rhino", "hyena", "hippo"];

var animalTracks = {
    lion: "images/tracks/lion-track.png",
    elephant: "images/tracks/elephant-track.png",
    giraffe: "images/tracks/giraffe-track.png",
    zebra: "images/tracks/zebra-track.png",
    leopard: "images/tracks/leopard-track.png",
    rhino: "images/tracks/rhino-track.jpg",
    hyena: "images/tracks/hyena-track.png",
    hippo: "images/tracks/hippo-track.png"
};

// Background music
var backgroundMusic = new Audio("sounds/background.mp3");
backgroundMusic.volume = 0.2;
backgroundMusic.loop = true;
window.addEventListener("load", function() {
    backgroundMusic.play().then(function() {
        musicOn = true;
        document.getElementById("musicButton").innerHTML =
            "Mute Background Sound";
    }).catch(function() {
        musicOn = false;
    });
});

document.getElementById("musicButton").addEventListener("click", function() {
    if (musicOn === false) {
        backgroundMusic.play();
        musicOn = true;
        this.innerHTML = "Mute Background Sound";
    } else {
        backgroundMusic.pause();
        musicOn = false;
        this.innerHTML = "Play Background Sound";
    }
});

// Animal sounds
function playSound(animal) {
    if (currentSound) {
        currentSound.pause();
    }

    // New material: Audio creates an audio object.
    // play() and pause() control the sound.
    currentSound = new Audio("sounds/" + animal + ".mp3");
    currentSound.play();

    document.getElementById("status").innerHTML =
        "Now playing: " + animal;

    updateJourney(animal);
}

// Mouse events
for (let animal of animals) {
    document.getElementById(animal).addEventListener("click", function() {
        playSound(animal);
    });
}

// Keyboard events
document.addEventListener("keydown", function(event) {
    switch (event.code) {
        case "KeyL":
            playSound("lion");
            break;

        case "KeyE":
            playSound("elephant");
            break;

        case "KeyG":
            playSound("giraffe");
            break;

        case "KeyZ":
            playSound("zebra");
            break;

        case "KeyP":
            playSound("leopard");
            break;

        case "KeyR":
            playSound("rhino");
            break;

        case "KeyH":
            playSound("hyena");
            break;

        case "KeyI":
            playSound("hippo");
            break;
    }
});

// Safari progress
function updateJourney(animal) {
    if (!discoveredAnimals.includes(animal)) {
        discoveredAnimals.push(animal);

        document.getElementById("tracksRow").innerHTML +=
            '<div class="track-pair">' +
            '<img src="' + animalTracks[animal] + '" alt="Animal track">' +
            '</div>';
    }

    var count = discoveredAnimals.length;
    var percent = count / animals.length * 100;

    document.getElementById("progress-fill").style.width =
        percent + "%";

    document.getElementById("progress").innerHTML =
        count + "/8";

    if (count === animals.length) {
        document.getElementById("progress").innerHTML =
            "Safari complete!";
    }
}
