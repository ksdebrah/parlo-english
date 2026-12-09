// Soft moving colour behind the "This week" card on Home (Paper Shaders mesh gradient).
// Off when the phone asks for reduced motion or has no WebGL2: the card then keeps its plain blue.
import { ShaderMount, meshGradientFragmentShader, getShaderColorFromString, ShaderFitOptions, defaultObjectSizing } from "./vendor/paper-shaders.js";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const hasGL = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch (e) { return false; } })();

// Parlo blues with a touch of purple; light enough that white text still reads.
const COLORS = ["#3D5AFE", "#2639C9", "#5B7CFF", "#6A3BD6"].map(getShaderColorFromString);

function uniforms() {
  return {
    u_colors: COLORS, u_colorsCount: COLORS.length,
    u_distortion: 0.8, u_swirl: 0.15, u_grainMixer: 0, u_grainOverlay: 0,
    u_fit: ShaderFitOptions.cover, u_scale: 1, u_rotation: 0, u_offsetX: 0, u_offsetY: 0,
    u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0,
  };
}

function mount(card) {
  if (card.paperShaderMount || reduce.matches || !hasGL) return;
  const layer = document.createElement("div");
  layer.className = "hero-shader";
  layer.setAttribute("aria-hidden", "true");
  card.prepend(layer);
  try {
    new ShaderMount(layer, meshGradientFragmentShader, uniforms(), undefined, 0.35);
    card.paperShaderMount = true;
    card.classList.add("has-shader");
  } catch (e) { layer.remove(); }
}

function scan() { document.querySelectorAll(".hero").forEach(mount); }

// Home is redrawn by app.js, so watch for new "This week" cards.
new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
scan();
