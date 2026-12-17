// isMusicPlaying is declared in canvas_styling

const THEMES = {
  salmonWarm: {
    background: "salmon",
    getBlobColor: () => {
      if (isMusicPlaying) {
        let baseHue = 15 + sin(frameCount * 0.05) * 25; 
        let sat = random(75, 100); 
        return color(`hsl(${baseHue}, ${sat}%, 70%)`);
      } else {
        // Chill Mode: Original calm fallback
        return color(`hsl(15, 85%, 80%)`);
      }
    }
  },

  mintFresh: {
    background: "honeydew",
    getBlobColor: () => {
      if (isMusicPlaying) {
        let baseHue = 130 + cos(frameCount * 0.05) * 30; 
        let sat = random(80, 100);
        return color(`hsl(${baseHue}, ${sat}%, 70%)`);
      } else {
        return color(`hsl(120, 85%, 80%)`);
      }
    }
  },

  cyberLavender: {
    background: "#E8E5FF",
    getBlobColor: () => {
      if (isMusicPlaying) {
        let baseHue = 290 + sin(frameCount * 0.08) * 30; 
        let light = random(60, 80);
        return color(`hsl(${baseHue}, 95%, ${light}%)`);
      } else {
        return color(`hsl(280, 90%, 75%)`);
      }
    }
  },

  sunsetGlow: {
    background: "#FFF2E6",
    getBlobColor: () => {
      if (isMusicPlaying) {
        let baseHue = 30 + sin(frameCount * 0.04) * 20; 
        let sat = random(85, 100);
        return color(`hsl(${baseHue}, ${sat}%, 65%)`);
      } else {
        return color(`hsl(25, 95%, 70%)`);
      }
    }
  },

  oceanBreeze: {
    background: "#E0F7FA",
    getBlobColor: () => {
      if (isMusicPlaying) {
        let baseHue = 200 + cos(frameCount * 0.05) * 30; 
        let light = random(55, 75);
        return color(`hsl(${baseHue}, 90%, ${light}%)`);
      } else {
        return color(`hsl(195, 85%, 65%)`);
      }
    }
  },

  cottonCandy: {
    background: "#ddcce5",
    getBlobColor: () => {
      if (isMusicPlaying) {
        let baseHue = cos(frameCount * 0.03) * .2; 
        let light = random(80, 150);
        return color(`hsl(${baseHue}, 80%, ${light}%)`);
      } else {
        return color(`hsl(100, 55%, 65%)`);
      }
    }
  },
};
