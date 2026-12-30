// Shader do LiquidDrag (React Bits), adaptado para fotos com object-cover.
const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform sampler2D imageA, imageB;
uniform vec3 cropA, cropB;
uniform vec3 effects;
uniform float progress, velocity, pointerY;

float bell(float x) { return exp(-x * x); }

vec3 layer(sampler2D tex, vec2 p, float split, vec3 base) {
  vec2 dx = dFdx(p), dy = dFdy(p);
  vec4 c = textureGrad(tex, p, dx, dy);
  if (split < 0.00005) return c.rgb + base * (1.0 - c.a);
  vec4 r = textureGrad(tex, p - vec2(split, 0.0), dx, dy);
  vec4 b = textureGrad(tex, p + vec2(split, 0.0), dx, dy);
  return vec3(r.r, c.g, b.b) + base * (1.0 - vec3(r.a, c.a, b.a));
}

vec3 slide(vec2 p, float offset, sampler2D image, vec3 crop, float split) {
  p.x += offset * 0.18;
  vec2 anchor = vec2(0.5, crop.z);
  return layer(image, (p - anchor) * crop.xy + anchor, split * crop.x, vec3(0.0));
}

void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  float speed = clamp(velocity, -3.0, 3.0);
  float y = uv.y - pointerY;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.017;
  float edge = 1.125 - 1.25 * progress + amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = uv.x - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);
  vec2 p = uv;
  p.x += (x * 1.22 * lens - 0.004 * sin(x * 48.0) * band + 0.012 * speed * band) * amount * effects.x;
  p.y += (y * 0.023 * lens + 0.013 * sin(uv.y * 7.5 + x * 21.0) * band) * amount * effects.x;
  float split = (0.006 * lens + 0.0018 * band) * effects.y * amount;
  float mixEdge = smoothstep(-0.014, 0.014, d);
  vec3 color;
  if (mixEdge < 1.0) color = slide(p, progress, imageA, cropA, split);
  if (mixEdge > 0.0) {
    vec3 other = slide(p, progress - 1.0, imageB, cropB, split);
    color = mixEdge == 1.0 ? other : mix(color, other, mixEdge);
  }
  float ridge = x + 0.023 * cos(uv.y * 6.28) + 0.008 + 0.008 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.19 * bell(ridge * 63.0) + 0.095 * bell(ridge * 34.0);
  gleam += mix(0.23, 0.035, glint) * bell((ridge + 0.083) * 90.0);
  gleam += mix(0.052, 0.223, glint) * bell((ridge - 0.134) * 92.0);
  gleam += 0.075 * bell((ridge - 0.207) * 52.0) + 0.061 * bell((ridge + 0.174) * 44.0);
  color += amount * effects.z * (gleam * (1.0 - color * 0.62) + 0.13 * band * (0.53 - color));
  fragColor = vec4(color, 1.0);
}`;

const makeProgram = (gl: WebGL2RenderingContext) => {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  return program;
};

export const createLiquidRenderer = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
  });
  if (!gl) return null;
  const program = makeProgram(gl);
  if (!program) return null;

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const progress = uniform("progress");
  const velocity = uniform("velocity");
  const pointerY = uniform("pointerY");
  const crops = [uniform("cropA"), uniform("cropB")];
  gl.uniform1i(uniform("imageA"), 0);
  gl.uniform1i(uniform("imageB"), 1);
  gl.uniform3f(uniform("effects"), 0.82, 0.55, 0.62);
  const textures = new Map<HTMLImageElement, WebGLTexture>();

  const bind = (image: HTMLImageElement, unit: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    let texture = textures.get(image);
    if (texture) {
      gl.bindTexture(gl.TEXTURE_2D, texture);
    } else {
      texture = gl.createTexture();
      if (!texture) return false;
      textures.set(image, texture);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image,
      );
    }
    const ratio =
      canvas.width / canvas.height / (image.naturalWidth / image.naturalHeight);
    const anchorY = Number(image.dataset.positionY ?? 50) / 100;
    gl.uniform3f(
      crops[unit],
      Math.min(1, ratio),
      Math.min(1, 1 / ratio),
      anchorY,
    );
    return true;
  };

  const draw = (
    from: HTMLImageElement,
    to: HTMLImageElement,
    value: number,
    speed: number,
    y: number,
  ) => {
    if (!from.naturalWidth || !to.naturalWidth || gl.isContextLost())
      return false;
    const scale = Math.min(window.devicePixelRatio, 1.5);
    const width = Math.round(canvas.clientWidth * scale);
    const height = Math.round(canvas.clientHeight * scale);
    if (!width || !height) return false;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    if (!bind(from, 0) || !bind(to, 1)) return false;
    gl.uniform1f(progress, value);
    gl.uniform1f(velocity, speed);
    gl.uniform1f(pointerY, y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  };

  const dispose = () => {
    textures.forEach((texture) => gl.deleteTexture(texture));
    gl.deleteProgram(program);
  };
  return { draw, dispose };
};
