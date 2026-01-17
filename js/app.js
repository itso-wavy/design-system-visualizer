/**
 * 메인 애플리케이션 로직
 */

class DesignSystemApp {
  constructor() {
    this.variables = PaletteGenerator.getDefaultPalette();
    this.init();
  }

  /**
   * 애플리케이션 초기화
   */
  init() {
    // 프리뷰 컴포넌트 렌더링
    this.renderPreview();

    // Advanced Customization 폼 생성
    this.renderVariableInputs();

    // 이벤트 리스너 등록
    this.attachEventListeners();

    // 초기 CSS 변수 적용
    this.applyVariables();
  }

  /**
   * 프리뷰 컴포넌트 렌더링
   */
  renderPreview() {
    const previewContent = document.getElementById('previewContent');
    if (previewContent) {
      previewContent.innerHTML = ComponentsRenderer.renderAll();
    }
  }

  /**
   * 변수 입력 필드 생성
   */
  renderVariableInputs() {
    const groups = PaletteGenerator.getVariableGroups();

    // Foundation
    this.renderVariableGroup('foundationVars', groups.foundation);

    // Container
    this.renderVariableGroup('containerVars', groups.container);

    // Interactive
    this.renderVariableGroup('interactiveVars', groups.interactive);

    // Form
    this.renderVariableGroup('formVars', groups.form);

    // Supporting
    this.renderVariableGroup('supportingVars', groups.supporting);

    // Sidebar
    this.renderVariableGroup('sidebarVars', groups.sidebar);

    // Chart
    this.renderVariableGroup('chartVars', groups.chart);
  }

  /**
   * 변수 그룹 렌더링
   * @param {string} containerId - 컨테이너 ID
   * @param {Array} variables - 변수 이름 배열
   */
  renderVariableGroup(containerId, variables) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = variables.map(varName => {
      const value = this.variables[varName] || '';
      const isRadius = varName === 'radius';

      if (isRadius) {
        return ''; // radius는 별도 처리
      }

      return `
        <div class="variable-item">
          <label for="var-${varName}">--${varName}</label>
          <div class="color-input-wrapper">
            <input
              type="text"
              id="var-${varName}"
              class="color-text-input"
              data-var="${varName}"
              value="${value}"
            >
            <input
              type="color"
              id="picker-${varName}"
              class="color-picker"
              data-var="${varName}"
              value="${this.getColorPickerValue(value)}"
            >
          </div>
        </div>
      `;
    }).join('');

    // 변수 입력 필드에 이벤트 리스너 추가
    this.attachVariableListeners(container);
  }

  /**
   * 컬러 피커용 HEX 값 변환
   * @param {string} value - 색상 값
   * @returns {string} HEX 색상
   */
  getColorPickerValue(value) {
    if (value.startsWith('#')) {
      return value;
    }
    if (value.startsWith('oklch(')) {
      const oklch = ColorUtils.parseOklch(value);
      if (oklch) {
        return ColorUtils.oklchToHex(oklch.l, oklch.c, oklch.h);
      }
    }
    return '#000000';
  }

  /**
   * 이벤트 리스너 등록
   */
  attachEventListeners() {
    // Brand Color 입력
    const brandColorInput = document.getElementById('brandColor');
    const brandColorPicker = document.getElementById('brandColorPicker');

    if (brandColorInput) {
      brandColorInput.addEventListener('input', (e) => {
        const value = e.target.value.trim();
        const parsed = ColorUtils.parseColorInput(value);
        if (parsed && brandColorPicker) {
          const hex = parsed.type === 'hex' ? value : ColorUtils.oklchToHex(parsed.oklch.l, parsed.oklch.c, parsed.oklch.h);
          brandColorPicker.value = hex;
        }
      });
    }

    if (brandColorPicker) {
      brandColorPicker.addEventListener('input', (e) => {
        if (brandColorInput) {
          brandColorInput.value = e.target.value;
        }
      });
    }

    // Generate Palette 버튼
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
      generateBtn.addEventListener('click', () => {
        this.generatePalette();
      });
    }

    // Export 버튼
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        CSSExporter.exportCSS(this.variables);
      });
    }

    // Reset 버튼
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.reset();
      });
    }

    // Radius 입력
    const radiusInput = document.getElementById('radius');
    if (radiusInput) {
      radiusInput.addEventListener('input', (e) => {
        this.updateVariable('radius', e.target.value);
      });
    }
  }

  /**
   * 변수 입력 필드에 이벤트 리스너 추가
   * @param {HTMLElement} container - 컨테이너 요소
   */
  attachVariableListeners(container) {
    // 텍스트 입력
    const textInputs = container.querySelectorAll('.color-text-input');
    textInputs.forEach(input => {
      input.addEventListener('input', (e) => {
        const varName = e.target.dataset.var;
        const value = e.target.value.trim();
        this.updateVariable(varName, value);

        // 컬러 피커 동기화
        const picker = document.getElementById(`picker-${varName}`);
        if (picker) {
          picker.value = this.getColorPickerValue(value);
        }
      });
    });

    // 컬러 피커
    const colorPickers = container.querySelectorAll('.color-picker');
    colorPickers.forEach(picker => {
      picker.addEventListener('input', (e) => {
        const varName = e.target.dataset.var;
        const value = e.target.value;
        this.updateVariable(varName, value);

        // 텍스트 입력 동기화
        const textInput = document.getElementById(`var-${varName}`);
        if (textInput) {
          textInput.value = value;
        }
      });
    });
  }

  /**
   * 팔레트 생성
   */
  generatePalette() {
    const brandColorInput = document.getElementById('brandColor');
    if (!brandColorInput) return;

    const brandColor = brandColorInput.value.trim();
    const newPalette = PaletteGenerator.generatePalette(brandColor);

    // 변수 업데이트
    this.variables = { ...this.variables, ...newPalette };

    // UI 업데이트
    this.updateAllInputFields();

    // CSS 변수 적용
    this.applyVariables();
  }

  /**
   * 모든 입력 필드 업데이트
   */
  updateAllInputFields() {
    Object.keys(this.variables).forEach(varName => {
      if (varName === 'radius') {
        const radiusInput = document.getElementById('radius');
        if (radiusInput) {
          radiusInput.value = this.variables[varName];
        }
        return;
      }

      const textInput = document.getElementById(`var-${varName}`);
      const picker = document.getElementById(`picker-${varName}`);

      if (textInput) {
        textInput.value = this.variables[varName];
      }

      if (picker) {
        picker.value = this.getColorPickerValue(this.variables[varName]);
      }
    });
  }

  /**
   * 변수 업데이트
   * @param {string} varName - 변수 이름
   * @param {string} value - 변수 값
   */
  updateVariable(varName, value) {
    this.variables[varName] = value;
    this.applySingleVariable(varName, value);
  }

  /**
   * 모든 CSS 변수 적용
   */
  applyVariables() {
    Object.keys(this.variables).forEach(varName => {
      this.applySingleVariable(varName, this.variables[varName]);
    });
  }

  /**
   * 단일 CSS 변수 적용
   * @param {string} varName - 변수 이름
   * @param {string} value - 변수 값
   */
  applySingleVariable(varName, value) {
    document.documentElement.style.setProperty(`--${varName}`, value);
  }

  /**
   * 기본값으로 리셋
   */
  reset() {
    this.variables = PaletteGenerator.getDefaultPalette();
    this.updateAllInputFields();
    this.applyVariables();

    // Brand Color도 리셋
    const brandColorInput = document.getElementById('brandColor');
    const brandColorPicker = document.getElementById('brandColorPicker');
    if (brandColorInput) brandColorInput.value = '#3b82f6';
    if (brandColorPicker) brandColorPicker.value = '#3b82f6';
  }
}

// 페이지 로드 시 앱 초기화
document.addEventListener('DOMContentLoaded', () => {
  window.app = new DesignSystemApp();
});
