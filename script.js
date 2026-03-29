let highestZ = 1;

class Paper {
  holdingPaper = false;
  mouseTouchX = 0;
  mouseTouchY = 0;
  mouseX = 0;
  mouseY = 0;
  prevMouseX = 0;
  prevMouseY = 0;
  velX = 0;
  velY = 0;
  rotation = Math.random() * 30 - 15;
  currentPaperX = 0;
  currentPaperY = 0;
  rotating = false;

  init(paper) {

    // 🔥 Mouse move
    document.addEventListener("mousemove", (e) => {
      if (!this.rotating) {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
        this.velX = this.mouseX - this.prevMouseX;
        this.velY = this.mouseY - this.prevMouseY;
      }

      const dirX = e.clientX - this.mouseTouchX;
      const dirY = e.clientY - this.mouseTouchY;
      const dirLength = Math.sqrt(dirX * dirX + dirY * dirY) || 1;

      const angle = Math.atan2(dirY, dirX);
      let degrees = (360 + Math.round((180 * angle) / Math.PI)) % 360;

      if (this.rotating) {
        this.rotation = degrees;
      }

      if (this.holdingPaper) {
        if (!this.rotating) {
          this.currentPaperX += this.velX;
          this.currentPaperY += this.velY;
        }

        this.prevMouseX = this.mouseX;
        this.prevMouseY = this.mouseY;

        paper.style.transform = `
          translate(${this.currentPaperX}px, ${this.currentPaperY}px)
          rotate(${this.rotation}deg)
        `;
      }
    });

    // 🔥 Mouse down
    paper.addEventListener("mousedown", (e) => {
      if (this.holdingPaper) return;

      this.holdingPaper = true;
      paper.style.zIndex = highestZ++;

      this.mouseTouchX = e.clientX;
      this.mouseTouchY = e.clientY;

      this.prevMouseX = e.clientX;
      this.prevMouseY = e.clientY;

      if (e.button === 2) {
        this.rotating = true;
      }

      // 🔥 Start audio on interaction
      const audio = document.querySelector("audio");
      if (audio) {
        audio.play().catch(() => {});
      }
    });

    // 🔥 Mouse up
    window.addEventListener("mouseup", () => {
      this.holdingPaper = false;
      this.rotating = false;
    });

    // ==========================
    // 📱 MOBILE TOUCH SUPPORT
    // ==========================

    paper.addEventListener("touchstart", (e) => {
      const touch = e.touches[0];

      this.holdingPaper = true;
      paper.style.zIndex = highestZ++;

      this.mouseTouchX = touch.clientX;
      this.mouseTouchY = touch.clientY;

      this.prevMouseX = touch.clientX;
      this.prevMouseY = touch.clientY;

      // 🔥 Start audio on touch
      const audio = document.querySelector("audio");
      if (audio) {
        audio.play().catch(() => {});
      }
    });

    document.addEventListener("touchmove", (e) => {
      if (!this.holdingPaper) return;

      const touch = e.touches[0];

      this.mouseX = touch.clientX;
      this.mouseY = touch.clientY;

      this.velX = this.mouseX - this.prevMouseX;
      this.velY = this.mouseY - this.prevMouseY;

      this.currentPaperX += this.velX;
      this.currentPaperY += this.velY;

      this.prevMouseX = this.mouseX;
      this.prevMouseY = this.mouseY;

      paper.style.transform = `
        translate(${this.currentPaperX}px, ${this.currentPaperY}px)
        rotate(${this.rotation}deg)
      `;
    });

    window.addEventListener("touchend", () => {
      this.holdingPaper = false;
    });
  }
}

// 🔥 Init all papers
const papers = document.querySelectorAll(".paper");

papers.forEach((paper) => {
  const p = new Paper();
  p.init(paper);
});