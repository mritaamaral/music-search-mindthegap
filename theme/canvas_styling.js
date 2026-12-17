// Expose only what external scripts (circle.js & canvas_theme.js) require
let isMusicPlaying = false;

// Neatly bundled state variables
const CanvasState = {
  circles: [],
  bgCircleCount: 8,
  scrollY: 0,
  loadedGifs: [],
  activeGif: null,
  activeTheme: null,
  songs: ["1", "8", "9"],
  playingSong: []
};

// 1. FIXED: Uses the success callback to ensure only fully loaded images (no Promises!) enter the array
function loadGifs() {
  const gifPaths = [
    'theme/gifs/purpley.gif',
    'theme/gifs/capybara.gif',
    'theme/gifs/cat.gif',
  ];

  gifPaths.forEach((path, index) => {
    // loadImage(path, successCallback)
    loadImage(path, (resolvedImage) => {
      CanvasState.loadedGifs[index] = resolvedImage;
      
      // Default to the first resolved GIF on launch
      if (index === 0 && !CanvasState.activeGif) {
        CanvasState.activeGif = resolvedImage;
      }
    });
  });
}

function setupCanvas() {
  noStroke();
  loadGifs();

  let themeKeys = Object.keys(THEMES);
  let randomKey = random(themeKeys);
  CanvasState.activeTheme = THEMES[randomKey];

  document.body.classList.add('themed');
  for (let i = 0; i < CanvasState.bgCircleCount; i++) {
    let x = random(width);
    let y = random(height);
    let r = random(450, 500);
    CanvasState.circles[i] = new Circle(x, y, r);
  }
}

function playSong() {
  stopAudio();

  let randomIndex = floor(random(0, CanvasState.songs.length));
  let songNumber = CanvasState.songs[randomIndex];
  
  // Safely swap to the loaded image at that index
  if (CanvasState.loadedGifs[randomIndex]) {
    CanvasState.activeGif = CanvasState.loadedGifs[randomIndex];
  }

  try {
    let som = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-" + songNumber + ".mp3");

    som.onended = function() {
      stopAudio();
    };

    som.onerror = function() {
      console.warn("Network glitch loading song " + songNumber + ". Retrying another track...");
      isMusicPlaying = false;
      playSong();
    };

    som.play()
      .then(() => {
        isMusicPlaying = true;
        CanvasState.playingSong.push(som);
      })
      .catch((err) => {
        console.warn("Playback blocked or failed:", err.message);
        isMusicPlaying = false;
      });
  } catch (error) {
    console.error("Audio object creation failed:", error.message);
    isMusicPlaying = false;
  }
}

function stopAudio() {
  if (CanvasState.playingSong.length > 0) {
    CanvasState.playingSong.pop().pause();
  }
  isMusicPlaying = false;
}

function mouseWheel(event) {
  CanvasState.scrollY += event.delta;
  CanvasState.scrollY = constrain(CanvasState.scrollY, 0, 400);
}

function animateCanvas() {
  translate(0, -CanvasState.scrollY);
  background(CanvasState.activeTheme.background);

  for (let i = 0; i < CanvasState.bgCircleCount; i++) {
    CanvasState.circles[i].update();
    CanvasState.circles[i].display();
  }

  dance();
}

// 2. FIXED: Tight guard clause checks that activeGif is a true p5.Image, not an unresolved Promise
function dance() {
  const gif = CanvasState.activeGif;

  if (
    !isMusicPlaying || 
    !gif || 
    gif instanceof Promise || 
    gif.width === 0
  ) {
    return; 
  }

  let x = width / 1.2;
  let y = height / 1.2 + CanvasState.scrollY;

  push();
  imageMode(CENTER);
  image(gif, x, y, 250, 250);
  pop();
}