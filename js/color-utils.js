/**
 * 색상 변환 유틸리티
 * HEX ↔ RGB ↔ OKLCH 변환 기능 제공
 */

const ColorUtils = {
  /**
   * HEX 색상을 RGB로 변환 (투명도 지원)
   * @param {string} hex - HEX 색상 (#RRGGBB, #RGB, #RRGGBBAA)
   * @returns {{r: number, g: number, b: number, alpha?: number}} RGB 값 (0-255)
   */
  hexToRgb(hex) {
    // # 제거
    hex = hex.replace(/^#/, '');

    let alpha;

    // 8자리 HEX (RRGGBBAA)
    if (hex.length === 8) {
      alpha = parseInt(hex.substring(6, 8), 16) / 255;
      hex = hex.substring(0, 6);
    }

    // 4자리 HEX (RGBA) -> 8자리로 확장
    if (hex.length === 4) {
      alpha = parseInt(hex[3] + hex[3], 16) / 255;
      hex = hex.substring(0, 3);
    }

    // 3자리 HEX를 6자리로 확장
    if (hex.length === 3) {
      hex = hex.split('').map(char => char + char).join('');
    }

    const num = parseInt(hex, 16);
    const result = {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };

    if (alpha !== undefined) {
      result.alpha = alpha;
    }

    return result;
  },

  /**
   * RGB를 HEX 색상으로 변환 (투명도 지원)
   * @param {number} r - Red (0-255)
   * @param {number} g - Green (0-255)
   * @param {number} b - Blue (0-255)
   * @param {number} [alpha] - Alpha (0-1, 선택적)
   * @returns {string} HEX 색상 (#RRGGBB 또는 #RRGGBBAA)
   */
  rgbToHex(r, g, b, alpha) {
    const toHex = (n) => {
      const hex = Math.round(n).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    let hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    if (alpha !== undefined && alpha < 1) {
      hex += toHex(alpha * 255);
    }
    return hex;
  },

  /**
   * Linear RGB로 변환 (gamma correction 적용)
   * @param {number} c - RGB 값 (0-255)
   * @returns {number} Linear RGB 값 (0-1)
   */
  toLinear(c) {
    c = c / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  },

  /**
   * Linear RGB에서 sRGB로 변환
   * @param {number} c - Linear RGB 값 (0-1)
   * @returns {number} sRGB 값 (0-255)
   */
  fromLinear(c) {
    c = c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
    return Math.max(0, Math.min(255, c * 255));
  },

  /**
   * RGB를 XYZ 색공간으로 변환
   * @param {number} r - Red (0-255)
   * @param {number} g - Green (0-255)
   * @param {number} b - Blue (0-255)
   * @returns {{x: number, y: number, z: number}} XYZ 값
   */
  rgbToXyz(r, g, b) {
    // Linear RGB로 변환
    const rL = this.toLinear(r);
    const gL = this.toLinear(g);
    const bL = this.toLinear(b);

    // XYZ 변환 행렬 (sRGB D65)
    const x = rL * 0.4124564 + gL * 0.3575761 + bL * 0.1804375;
    const y = rL * 0.2126729 + gL * 0.7151522 + bL * 0.0721750;
    const z = rL * 0.0193339 + gL * 0.1191920 + bL * 0.9503041;

    return { x, y, z };
  },

  /**
   * XYZ를 RGB 색공간으로 변환
   * @param {number} x - X 값
   * @param {number} y - Y 값
   * @param {number} z - Z 값
   * @returns {{r: number, g: number, b: number}} RGB 값 (0-255)
   */
  xyzToRgb(x, y, z) {
    // RGB 변환 행렬 (sRGB D65)
    let r = x * 3.2404542 + y * -1.5371385 + z * -0.4985314;
    let g = x * -0.9692660 + y * 1.8760108 + z * 0.0415560;
    let b = x * 0.0556434 + y * -0.2040259 + z * 1.0572252;

    // Linear RGB에서 sRGB로 변환
    return {
      r: this.fromLinear(r),
      g: this.fromLinear(g),
      b: this.fromLinear(b)
    };
  },

  /**
   * XYZ를 OKLAB 색공간으로 변환
   * @param {number} x - X 값
   * @param {number} y - Y 값
   * @param {number} z - Z 값
   * @returns {{l: number, a: number, b: number}} OKLAB 값
   */
  xyzToOklab(x, y, z) {
    // XYZ to LMS
    const l = 0.8189330101 * x + 0.3618667424 * y - 0.1288597137 * z;
    const m = 0.0329845436 * x + 0.9293118715 * y + 0.0361456387 * z;
    const s = 0.0482003018 * x + 0.2643662691 * y + 0.6338517070 * z;

    // LMS to OKLAB
    const lCube = Math.cbrt(l);
    const mCube = Math.cbrt(m);
    const sCube = Math.cbrt(s);

    return {
      l: 0.2104542553 * lCube + 0.7936177850 * mCube - 0.0040720468 * sCube,
      a: 1.9779984951 * lCube - 2.4285922050 * mCube + 0.4505937099 * sCube,
      b: 0.0259040371 * lCube + 0.7827717662 * mCube - 0.8086757660 * sCube
    };
  },

  /**
   * OKLAB을 XYZ 색공간으로 변환
   * @param {number} l - L 값
   * @param {number} a - a 값
   * @param {number} b - b 값
   * @returns {{x: number, y: number, z: number}} XYZ 값
   */
  oklabToXyz(l, a, b) {
    // OKLAB to LMS
    const lCube = l + 0.3963377774 * a + 0.2158037573 * b;
    const mCube = l - 0.1055613458 * a - 0.0638541728 * b;
    const sCube = l - 0.0894841775 * a - 1.2914855480 * b;

    const lLms = lCube * lCube * lCube;
    const mLms = mCube * mCube * mCube;
    const sLms = sCube * sCube * sCube;

    // LMS to XYZ
    return {
      x: 1.2270138511 * lLms - 0.5577999807 * mLms + 0.2812561490 * sLms,
      y: -0.0405801784 * lLms + 1.1122568696 * mLms - 0.0716766787 * sLms,
      z: -0.0763812845 * lLms - 0.4214819784 * mLms + 1.5861632204 * sLms
    };
  },

  /**
   * OKLAB을 OKLCH로 변환
   * @param {number} l - L 값
   * @param {number} a - a 값
   * @param {number} b - b 값
   * @returns {{l: number, c: number, h: number}} OKLCH 값
   */
  oklabToOklch(l, a, b) {
    const c = Math.sqrt(a * a + b * b);
    let h = Math.atan2(b, a) * (180 / Math.PI);
    if (h < 0) h += 360;

    return { l, c, h };
  },

  /**
   * OKLCH를 OKLAB으로 변환
   * @param {number} l - L 값 (0-1)
   * @param {number} c - Chroma 값 (0-0.4)
   * @param {number} h - Hue 값 (0-360)
   * @returns {{l: number, a: number, b: number}} OKLAB 값
   */
  oklchToOklab(l, c, h) {
    const hRad = h * (Math.PI / 180);
    return {
      l,
      a: c * Math.cos(hRad),
      b: c * Math.sin(hRad)
    };
  },

  /**
   * HEX 색상을 OKLCH로 변환
   * @param {string} hex - HEX 색상
   * @returns {{l: number, c: number, h: number}} OKLCH 값
   */
  hexToOklch(hex) {
    const { r, g, b } = this.hexToRgb(hex);
    const xyz = this.rgbToXyz(r, g, b);
    const oklab = this.xyzToOklab(xyz.x, xyz.y, xyz.z);
    return this.oklabToOklch(oklab.l, oklab.a, oklab.b);
  },

  /**
   * OKLCH를 HEX 색상으로 변환
   * @param {number} l - L 값 (0-1)
   * @param {number} c - Chroma 값 (0-0.4)
   * @param {number} h - Hue 값 (0-360)
   * @returns {string} HEX 색상
   */
  oklchToHex(l, c, h) {
    const oklab = this.oklchToOklab(l, c, h);
    const xyz = this.oklabToXyz(oklab.l, oklab.a, oklab.b);
    const rgb = this.xyzToRgb(xyz.x, xyz.y, xyz.z);
    return this.rgbToHex(rgb.r, rgb.g, rgb.b);
  },

  /**
   * OKLCH 문자열 파싱 (투명도 지원)
   * @param {string} oklchStr - OKLCH 문자열 (예: "oklch(0.69 0.12 230)" 또는 "oklch(1 0 0 / 10%)")
   * @returns {{l: number, c: number, h: number, alpha?: number}|null} OKLCH 값 또는 null
   */
  parseOklch(oklchStr) {
    // 투명도 포함 형식: oklch(L C H / alpha%) 또는 oklch(L C H / alpha)
    const matchWithAlpha = oklchStr.match(/oklch\(\s*([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s*\/\s*([0-9.]+)%?\s*\)/);
    if (matchWithAlpha) {
      const alpha = matchWithAlpha[4];
      return {
        l: parseFloat(matchWithAlpha[1]),
        c: parseFloat(matchWithAlpha[2]),
        h: parseFloat(matchWithAlpha[3]),
        alpha: alpha.includes('%') ? parseFloat(alpha) / 100 : parseFloat(alpha)
      };
    }

    // 투명도 없는 형식: oklch(L C H)
    const match = oklchStr.match(/oklch\(\s*([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s*\)/);
    if (match) {
      return {
        l: parseFloat(match[1]),
        c: parseFloat(match[2]),
        h: parseFloat(match[3])
      };
    }
    return null;
  },

  /**
   * OKLCH 값을 문자열로 변환 (투명도 지원)
   * @param {number} l - L 값
   * @param {number} c - Chroma 값
   * @param {number} h - Hue 값
   * @param {number} [alpha] - 투명도 (0-1, 선택적)
   * @returns {string} OKLCH 문자열
   */
  oklchToString(l, c, h, alpha) {
    if (alpha !== undefined && alpha < 1) {
      // 투명도가 있고 1보다 작으면 포함
      const alphaPercent = Math.round(alpha * 100);
      return `oklch(${l.toFixed(2)} ${c.toFixed(3)} ${h.toFixed(0)} / ${alphaPercent}%)`;
    }
    return `oklch(${l.toFixed(2)} ${c.toFixed(3)} ${h.toFixed(0)})`;
  },

  /**
   * 색상 입력값 파싱 (HEX 또는 OKLCH)
   * @param {string} input - 색상 문자열
   * @returns {{type: string, value: string, oklch: object}|null}
   */
  parseColorInput(input) {
    input = input.trim();

    // HEX 형식
    if (input.startsWith('#')) {
      const oklch = this.hexToOklch(input);
      return {
        type: 'hex',
        value: input,
        oklch
      };
    }

    // OKLCH 형식
    if (input.startsWith('oklch(')) {
      const oklch = this.parseOklch(input);
      if (oklch) {
        return {
          type: 'oklch',
          value: input,
          oklch
        };
      }
    }

    return null;
  },

  /**
   * 대비색 계산 (흰색 또는 검정)
   * @param {number} l - Lightness 값 (0-1)
   * @returns {string} HEX 색상
   */
  getContrastColor(l) {
    return l > 0.5 ? '#000000' : '#ffffff';
  }
};
