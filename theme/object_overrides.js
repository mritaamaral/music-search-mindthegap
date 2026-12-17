const originalP5Fill = p5.prototype.fill;
const originalP5Stroke = p5.prototype.stroke;
const originalP5Text = p5.prototype.text;
const originalP5Rect = p5.prototype.rect;

// 1. Intercept fill() and clear p5's cache so it NEVER skips Frame 2+
p5.prototype.fill = function(...args) {
  if (this._renderer) {
    this._renderer._cachedFillStyle = null;
  }
  this._hasCustomFill = true;
  return originalP5Fill.apply(this, args);
};

// 2. Intercept stroke() the same way so custom borders also work per-card
p5.prototype.stroke = function(...args) {
  if (this._renderer) {
    this._renderer._cachedStrokeStyle = null;
  }
  this._hasCustomStroke = true;
  return originalP5Stroke.apply(this, args);
};

// 3. Force crisp typography hierarchy layout and remove text-shadow bleeds
p5.prototype.text = function(...args) {
  this.push();
  if (this._renderer) this._renderer._cachedFillStyle = null;
  
  // Safeguard: If no explicit fill was declared right before text, use the theme standard color
  if (!this._hasCustomFill) {
    originalP5Fill.call(this, '#4d3965'); 
  }
  
  this.noStroke();
  this.drawingContext.shadowBlur = 0; // Ensures canvas text stays completely sharp
  originalP5Text.apply(this, args);
  this.pop();
};

// 4. Smart rect() that keeps custom fill/stroke and auto-resets for the next card!
p5.prototype.rect = function(...args) {
  this.push();
  if (this._renderer) {
    this._renderer._cachedFillStyle = null;
    this._renderer._cachedStrokeStyle = null;
  }

  // Only apply default translucent glass if fill() wasn't called before this rect()
  if (!this._hasCustomFill) {
    originalP5Fill.call(this, 'rgba(255, 255, 255, 0.25)');
  }

  // Only apply default glass border if stroke() wasn't called before this rect()
  if (!this._hasCustomStroke) {
    originalP5Stroke.call(this, 'rgba(255, 255, 255, 0.45)');
    this.strokeWeight(1);
  }

  // Execute standard rectangle rendering
  originalP5Rect.apply(this, args);
  this.pop();

  // IMPORTANT RESET: Wipe indicators clean so the next loop element doesn't bleed styles over
  this._hasCustomFill = false;
  this._hasCustomStroke = false;
};
