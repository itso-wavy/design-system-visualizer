/**
 * 브랜드 컬러 기반 팔레트 자동 생성
 */

const PaletteGenerator = {
  /**
   * 브랜드 컬러에서 전체 팔레트 생성
   * @param {string} brandColor - HEX 또는 OKLCH 색상
   * @returns {Object} 생성된 변수 맵
   */
  generatePalette(brandColor) {
    const parsed = ColorUtils.parseColorInput(brandColor);
    if (!parsed) {
      console.error('Invalid color input:', brandColor);
      return this.getDefaultPalette();
    }

    const { oklch } = parsed;
    const inputFormat = parsed.type; // 'hex' or 'oklch'
    const inputValue = parsed.value;

    // 각 변수 생성
    const palette = {};

    // Primary - 브랜드 컬러 그대로
    palette.primary = inputValue;
    palette['primary-foreground'] = ColorUtils.getContrastColor(oklch.l);

    // Secondary - 채도를 낮춤
    const secondaryOklch = {
      l: Math.min(0.97, oklch.l + 0.2),
      c: Math.max(0.001, oklch.c - 0.08),
      h: oklch.h
    };
    palette.secondary = this.formatColor(secondaryOklch, inputFormat);
    palette['secondary-foreground'] = ColorUtils.getContrastColor(secondaryOklch.l);

    // Accent - 명도를 약간 낮춤
    const accentOklch = {
      l: Math.min(0.97, oklch.l + 0.2),
      c: Math.max(0.001, oklch.c - 0.08),
      h: oklch.h
    };
    palette.accent = this.formatColor(accentOklch, inputFormat);
    palette['accent-foreground'] = ColorUtils.getContrastColor(accentOklch.l);

    // Destructive - 빨강 계열로 변경
    const destructiveOklch = {
      l: 0.577,
      c: 0.245,
      h: 27 // 빨강-주황 계열
    };
    palette.destructive = this.formatColor(destructiveOklch, inputFormat);
    palette['destructive-foreground'] = '#fef2f2';

    // Muted - 높은 명도, 낮은 채도
    const mutedOklch = {
      l: 0.97,
      c: 0.001,
      h: oklch.h
    };
    palette.muted = this.formatColor(mutedOklch, inputFormat);
    palette['muted-foreground'] = inputFormat === 'hex' ? '#71717a' : 'oklch(0.553 0.013 58)';

    // Background & Foreground
    palette.background = inputFormat === 'hex' ? '#ffffff' : 'oklch(1 0 0)';
    palette.foreground = inputFormat === 'hex' ? '#0a0a0a' : 'oklch(0.147 0.004 49.25)';

    // Border
    const borderOklch = {
      l: 0.923,
      c: 0.003,
      h: oklch.h
    };
    palette.border = this.formatColor(borderOklch, inputFormat);

    // Card
    palette.card = palette.background;
    palette['card-foreground'] = palette.foreground;

    // Popover
    palette.popover = palette.background;
    palette['popover-foreground'] = palette.foreground;

    // Input & Ring
    palette.input = palette.border;
    palette.ring = inputValue;

    // Sidebar
    const sidebarOklch = {
      l: 0.985,
      c: 0.001,
      h: oklch.h
    };
    palette.sidebar = this.formatColor(sidebarOklch, inputFormat);
    palette['sidebar-foreground'] = palette.foreground;
    palette['sidebar-primary'] = inputValue;
    palette['sidebar-primary-foreground'] = palette['primary-foreground'];
    palette['sidebar-accent'] = palette.accent;
    palette['sidebar-accent-foreground'] = palette['accent-foreground'];
    palette['sidebar-border'] = palette.border;
    palette['sidebar-ring'] = palette.ring;

    // Chart - 브랜드 컬러 기반 변형
    palette['chart-1'] = inputValue;
    palette['chart-2'] = this.formatColor({ l: oklch.l - 0.1, c: oklch.c, h: (oklch.h + 30) % 360 }, inputFormat);
    palette['chart-3'] = this.formatColor({ l: oklch.l - 0.2, c: oklch.c, h: (oklch.h + 60) % 360 }, inputFormat);
    palette['chart-4'] = this.formatColor({ l: oklch.l - 0.3, c: oklch.c, h: (oklch.h + 90) % 360 }, inputFormat);
    palette['chart-5'] = this.formatColor({ l: oklch.l - 0.4, c: oklch.c, h: (oklch.h + 120) % 360 }, inputFormat);

    // Radius는 변경하지 않음
    palette.radius = '0.875rem';

    return palette;
  },

  /**
   * OKLCH 값을 지정된 형식으로 변환 (투명도 지원)
   * @param {{l: number, c: number, h: number, alpha?: number}} oklch - OKLCH 값
   * @param {string} format - 'hex' 또는 'oklch'
   * @returns {string} 변환된 색상
   */
  formatColor(oklch, format) {
    // 값 범위 제한
    const l = Math.max(0, Math.min(1, oklch.l));
    const c = Math.max(0, Math.min(0.4, oklch.c));
    const h = oklch.h % 360;
    const alpha = oklch.alpha;

    if (format === 'hex') {
      const hex = ColorUtils.oklchToHex(l, c, h);
      // HEX에 투명도 추가
      if (alpha !== undefined && alpha < 1) {
        const alphaHex = Math.round(alpha * 255).toString(16).padStart(2, '0');
        return hex + alphaHex;
      }
      return hex;
    } else {
      return ColorUtils.oklchToString(l, c, h, alpha);
    }
  },

  /**
   * 기본 팔레트 반환 (shadcn/ui 기본값)
   * @returns {Object} 기본 변수 맵
   */
  getDefaultPalette() {
    return {
      // Foundation
      background: 'oklch(1 0 0)',
      foreground: 'oklch(0.147 0.004 49.25)',
      border: 'oklch(0.923 0.003 48.717)',

      // Container
      card: 'lab(100% 0.01 -0.01)',
      'card-foreground': 'oklch(0.147 0.004 49.25)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.147 0.004 49.25)',

      // Interactive
      primary: 'oklch(0.77 0.16 70)',
      'primary-foreground': 'oklch(0.99 0.02 95)',
      secondary: 'oklch(0.967 0.001 286.375)',
      'secondary-foreground': 'oklch(0.21 0.006 285.885)',
      accent: 'oklch(0.97 0.001 106.424)',
      'accent-foreground': 'oklch(0.216 0.006 56.043)',
      destructive: 'oklch(0.577 0.245 27.325)',
      'destructive-foreground': 'oklch(0.985 0.001 106.423)',

      // Form
      input: 'oklch(0.923 0.003 48.717)',
      ring: 'oklch(0.709 0.01 56.259)',

      // Supporting
      muted: 'oklch(0.97 0.001 106.424)',
      'muted-foreground': 'oklch(0.553 0.013 58.071)',

      // Sidebar
      sidebar: 'oklch(0.985 0.001 106.423)',
      'sidebar-foreground': 'oklch(0.147 0.004 49.25)',
      'sidebar-primary': 'oklch(0.67 0.16 58)',
      'sidebar-primary-foreground': 'oklch(0.99 0.02 95)',
      'sidebar-accent': 'oklch(0.97 0.001 106.424)',
      'sidebar-accent-foreground': 'oklch(0.216 0.006 56.043)',
      'sidebar-border': 'oklch(0.923 0.003 48.717)',
      'sidebar-ring': 'oklch(0.709 0.01 56.259)',

      // Chart
      'chart-1': 'oklch(0.88 0.15 92)',
      'chart-2': 'oklch(0.77 0.16 70)',
      'chart-3': 'oklch(0.67 0.16 58)',
      'chart-4': 'oklch(0.56 0.15 49)',
      'chart-5': 'oklch(0.47 0.12 46)',

      // Radius
      radius: '0.875rem'
    };
  },

  /**
   * 변수 그룹 정의
   * @returns {Object} 그룹별 변수 목록
   */
  getVariableGroups() {
    return {
      foundation: ['background', 'foreground', 'border'],
      container: ['card', 'card-foreground', 'popover', 'popover-foreground'],
      interactive: [
        'primary',
        'primary-foreground',
        'secondary',
        'secondary-foreground',
        'accent',
        'accent-foreground',
        'destructive',
        'destructive-foreground'
      ],
      form: ['input', 'ring'],
      supporting: ['muted', 'muted-foreground'],
      sidebar: [
        'sidebar',
        'sidebar-foreground',
        'sidebar-primary',
        'sidebar-primary-foreground',
        'sidebar-accent',
        'sidebar-accent-foreground',
        'sidebar-border',
        'sidebar-ring'
      ],
      chart: ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5']
    };
  }
};
